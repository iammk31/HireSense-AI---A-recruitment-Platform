import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { io } from 'socket.io-client';
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  MonitorUp,
  PhoneOff,
  CircleDot,
  Square,
  MessageSquare,
  Users,
  Copy,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { aiInterviewApi } from '../api/aiInterviewApi.js';
import { tokenStorage } from '../api/axiosClient.js';
import { SOCKET_BASE_URL } from '../constants/apiConfig.js';
import { APP_ROUTES } from '../constants/routes.js';
import { isCandidateRole } from '../constants/roles.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

const ICE_SERVERS = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
  ],
};

function RemoteVideoTile({ peer }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current && peer.stream) {
      videoRef.current.srcObject = peer.stream;
      videoRef.current.play().catch(() => {});
    }
  }, [peer.stream]);

  return (
    <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 aspect-video flex items-center justify-center">
      {peer.stream ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="text-center text-slate-400 text-xs">Connecting video...</div>
      )}
      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between">
        <span className="rounded-lg bg-slate-950/75 backdrop-blur px-2.5 py-1 text-xs font-semibold text-white truncate">
          {peer.displayName || peer.email} ({peer.role})
        </span>
        {peer.media?.micOn === false && (
          <span className="rounded-full bg-rose-600/90 p-1 text-white">
            <MicOff className="h-3 w-3" />
          </span>
        )}
      </div>
    </div>
  );
}

export function InterviewRoomPage() {
  const { roomCode } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [roomInfo, setRoomInfo] = useState(null);
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(true);

  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [localStream, setLocalStream] = useState(null);
  const [screenStream, setScreenStream] = useState(null);
  const [screenSharing, setScreenSharing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingNotice, setRecordingNotice] = useState('');
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [savingRecording, setSavingRecording] = useState(false);

  const [peers, setPeers] = useState([]); // [{ socketId, email, displayName, role, media, stream }]
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');

  const localVideoRef = useRef(null);
  const localStreamRef = useRef(null);
  const socketRef = useRef(null);
  const peerConnectionsRef = useRef(new Map());
  const remoteStreamsRef = useRef(new Map());

  // Composite recording refs (Video + Mixed Voice across all participants)
  const recorderRef = useRef(null);
  const recordedChunksRef = useRef([]);
  const recordTimerRef = useRef(null);
  const recordDurationRef = useRef(0);
  const compositeLoopRef = useRef(null);
  const audioCtxRef = useRef(null);
  const audioDestRef = useRef(null);
  const connectedAudioIdsRef = useRef(new Set());

  const attachAudioToMixer = (id, stream) => {
    if (!audioCtxRef.current || !audioDestRef.current || !stream) return;
    if (connectedAudioIdsRef.current.has(id)) return;
    const audioTracks = stream.getAudioTracks();
    if (audioTracks.length === 0) return;
    try {
      const src = audioCtxRef.current.createMediaStreamSource(new MediaStream(audioTracks));
      src.connect(audioDestRef.current);
      connectedAudioIdsRef.current.add(id);
    } catch {
      // ignore audio routing errors
    }
  };

  const stopAndUploadRecording = async () => {
    const recorder = recorderRef.current;
    if (!recorder || recorder.state === 'inactive') return;

    const duration = recordDurationRef.current;
    setSavingRecording(true);
    setIsRecording(false);
    clearInterval(recordTimerRef.current);
    cancelAnimationFrame(compositeLoopRef.current);
    socketRef.current?.emit('video:recording-status', { recording: false });

    await new Promise((resolve) => {
      recorder.onstop = async () => {
        try {
          const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
          if (blob.size > 0) {
            await aiInterviewApi.uploadVideoRecording(roomCode, blob, duration);
            showToast({
              title: 'Interview recording saved',
              message: 'Video & voice recording is now available in the HR portal.',
              type: 'success',
            });
          }
        } catch (err) {
          showToast({
            title: 'Could not upload recording',
            message: err.response?.data?.message || err.message,
            type: 'error',
          });
        } finally {
          recordedChunksRef.current = [];
          setSavingRecording(false);
          resolve();
        }
      };
      recorder.stop();
    });
  };

  const startCompositeRecording = () => {
    if (isRecording) return;
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1280;
      canvas.height = 720;
      const ctx = canvas.getContext('2d');

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const audioCtx = new AudioCtx();
      const dest = audioCtx.createMediaStreamDestination();
      audioCtxRef.current = audioCtx;
      audioDestRef.current = dest;
      connectedAudioIdsRef.current = new Set();

      if (localStreamRef.current) {
        attachAudioToMixer('local', localStreamRef.current);
      }
      for (const [sid, stream] of remoteStreamsRef.current.entries()) {
        attachAudioToMixer(sid, stream);
      }

      const drawFrame = () => {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const videoElements = [];
        if (localVideoRef.current && localVideoRef.current.readyState >= 2) {
          videoElements.push({ el: localVideoRef.current, label: `${user?.firstName || 'You'} (You)` });
        }
        const remoteVideos = document.querySelectorAll('video[data-remote-peer="true"]');
        remoteVideos.forEach((el) => {
          if (el.readyState >= 2) {
            videoElements.push({ el, label: el.dataset.peerLabel || 'Participant' });
          }
        });

        const count = Math.max(1, videoElements.length);
        const cols = count <= 1 ? 1 : count <= 4 ? 2 : count <= 9 ? 3 : 4;
        const rows = Math.ceil(count / cols);
        const cellW = canvas.width / cols;
        const cellH = canvas.height / rows;

        if (videoElements.length === 0) {
          ctx.fillStyle = '#94a3b8';
          ctx.font = 'bold 28px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('HireSense AI Audio Interview Recording', canvas.width / 2, canvas.height / 2);
        } else {
          videoElements.forEach((item, idx) => {
            const c = idx % cols;
            const r = Math.floor(idx / cols);
            const x = c * cellW;
            const y = r * cellH;
            ctx.drawImage(item.el, x + 4, y + 4, cellW - 8, cellH - 8);
            ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
            ctx.fillRect(x + 12, y + cellH - 36, 220, 24);
            ctx.fillStyle = '#ffffff';
            ctx.font = '14px sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText(item.label.slice(0, 26), x + 20, y + cellH - 19);
          });
        }

        compositeLoopRef.current = requestAnimationFrame(drawFrame);
      };
      drawFrame();

      const canvasStream = canvas.captureStream(20);
      const combinedTracks = [
        ...canvasStream.getVideoTracks(),
        ...dest.stream.getAudioTracks(),
      ];
      const combinedStream = new MediaStream(combinedTracks);

      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp8,opus')
        ? 'video/webm;codecs=vp8,opus'
        : 'video/webm';
      const recorder = new MediaRecorder(combinedStream, { mimeType });
      recordedChunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recordedChunksRef.current.push(e.data);
      };
      recorder.start(1000);
      recorderRef.current = recorder;

      recordDurationRef.current = 0;
      setRecordingSeconds(0);
      setIsRecording(true);
      recordTimerRef.current = setInterval(() => {
        recordDurationRef.current += 1;
        setRecordingSeconds((s) => s + 1);
      }, 1000);

      socketRef.current?.emit('video:recording-status', { recording: true });
      showToast({ title: 'Recording started (Video + Voice)', type: 'info' });
    } catch (err) {
      showToast({ title: 'Unable to start recording', message: err.message, type: 'error' });
    }
  };

  useEffect(() => {
    let cancelled = false;

    async function initRoom() {
      try {
        const res = await aiInterviewApi.joinVideoRoom(roomCode);
        if (cancelled) return;
        setRoomInfo(res.data.room);

        // Acquire camera + mic (gracefully fall back to audio-only or empty stream if hardware unavailable)
        let stream = new MediaStream();
        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        } catch {
          try {
            stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            setCamOn(false);
          } catch {
            setMicOn(false);
            setCamOn(false);
          }
        }
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        localStreamRef.current = stream;
        setLocalStream(stream);
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
          localVideoRef.current.play().catch(() => {});
        }

        const socket = io(SOCKET_BASE_URL, {
          auth: { token: tokenStorage.getAccessToken() },
          transports: ['websocket', 'polling'],
        });
        socketRef.current = socket;

        const createPeerConnection = (targetSocketId, meta) => {
          if (peerConnectionsRef.current.has(targetSocketId)) {
            return peerConnectionsRef.current.get(targetSocketId);
          }
          const pc = new RTCPeerConnection(ICE_SERVERS);
          peerConnectionsRef.current.set(targetSocketId, pc);

          if (localStreamRef.current) {
            localStreamRef.current.getTracks().forEach((track) => {
              pc.addTrack(track, localStreamRef.current);
            });
          }

          pc.onicecandidate = (event) => {
            if (event.candidate) {
              socket.emit('video:ice-candidate', {
                targetSocketId,
                candidate: event.candidate,
              });
            }
          };

          pc.ontrack = (event) => {
            const [remoteStream] = event.streams;
            if (!remoteStream) return;
            remoteStreamsRef.current.set(targetSocketId, remoteStream);
            attachAudioToMixer(targetSocketId, remoteStream);
            setPeers((prev) =>
              prev.map((p) => (p.socketId === targetSocketId ? { ...p, stream: remoteStream } : p))
            );
          };

          setPeers((prev) => {
            if (prev.some((p) => p.socketId === targetSocketId)) return prev;
            return [
              ...prev,
              {
                socketId: targetSocketId,
                email: meta?.email,
                displayName: meta?.displayName,
                role: meta?.role,
                media: meta?.media || { micOn: true, camOn: true },
                stream: remoteStreamsRef.current.get(targetSocketId) || null,
              },
            ];
          });

          return pc;
        };

        socket.on('connect', () => {
          const displayName = `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || user?.email;
          socket.emit('video:join', { roomCode, displayName }, async (ack) => {
            if (!ack?.ok) {
              setAuthError(ack?.error || 'Could not join video interview room');
              return;
            }
            for (const peer of ack.peers || []) {
              const pc = createPeerConnection(peer.socketId, peer);
              const offer = await pc.createOffer();
              await pc.setLocalDescription(offer);
              socket.emit('video:offer', { targetSocketId: peer.socketId, offer });
            }
          });
        });

        socket.on('video:peer-joined', (peer) => {
          createPeerConnection(peer.socketId, peer);
        });

        socket.on('video:offer', async ({ fromSocketId, offer, email, displayName, role }) => {
          const pc = createPeerConnection(fromSocketId, { email, displayName, role });
          await pc.setRemoteDescription(new RTCSessionDescription(offer));
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          socket.emit('video:answer', { targetSocketId: fromSocketId, answer });
        });

        socket.on('video:answer', async ({ fromSocketId, answer }) => {
          const pc = peerConnectionsRef.current.get(fromSocketId);
          if (pc) {
            await pc.setRemoteDescription(new RTCSessionDescription(answer));
          }
        });

        socket.on('video:ice-candidate', async ({ fromSocketId, candidate }) => {
          const pc = peerConnectionsRef.current.get(fromSocketId);
          if (pc && candidate) {
            await pc.addIceCandidate(new RTCIceCandidate(candidate)).catch(() => {});
          }
        });

        socket.on('video:media-state', ({ socketId, media }) => {
          setPeers((prev) => prev.map((p) => (p.socketId === socketId ? { ...p, media } : p)));
        });

        socket.on('video:peer-left', ({ socketId }) => {
          const pc = peerConnectionsRef.current.get(socketId);
          if (pc) pc.close();
          peerConnectionsRef.current.delete(socketId);
          remoteStreamsRef.current.delete(socketId);
          setPeers((prev) => prev.filter((p) => p.socketId !== socketId));
        });

        socket.on('video:chat', (msg) => {
          setChatMessages((prev) => [...prev, msg]);
        });

        socket.on('video:recording-status', ({ recording, by }) => {
          setRecordingNotice(recording ? `Recording active (${by})` : '');
        });

        setLoading(false);
      } catch (err) {
        if (!cancelled) {
          setAuthError(err.response?.data?.message || 'Access denied for this interview link');
          setLoading(false);
        }
      }
    }

    initRoom();

    return () => {
      cancelled = true;
      clearInterval(recordTimerRef.current);
      cancelAnimationFrame(compositeLoopRef.current);
      socketRef.current?.emit('video:leave');
      socketRef.current?.disconnect();
      peerConnectionsRef.current.forEach((pc) => pc.close());
      peerConnectionsRef.current.clear();
      localStreamRef.current?.getTracks().forEach((t) => t.stop());
      audioCtxRef.current?.close().catch(() => {});
    };
  }, [roomCode, user]);

  // Always bind active local/screen stream once the <video> element mounts or toggles
  useEffect(() => {
    if (loading) return;
    const videoEl = localVideoRef.current;
    const activeStream = screenSharing && screenStream ? screenStream : localStream;
    if (videoEl && activeStream) {
      if (videoEl.srcObject !== activeStream) {
        videoEl.srcObject = activeStream;
      }
      videoEl.play().catch(() => {});
    }
  }, [loading, localStream, screenStream, screenSharing, camOn]);

  const toggleMic = async () => {
    const tracks = localStreamRef.current?.getAudioTracks() || [];
    if (tracks.length === 0 && !micOn) {
      try {
        const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const audioTrack = audioStream.getAudioTracks()[0];
        if (audioTrack) {
          if (!localStreamRef.current) localStreamRef.current = new MediaStream();
          localStreamRef.current.addTrack(audioTrack);
          setLocalStream(new MediaStream(localStreamRef.current.getTracks()));
          peerConnectionsRef.current.forEach((pc) => pc.addTrack(audioTrack, localStreamRef.current));
          setMicOn(true);
          socketRef.current?.emit('video:media-state', { micOn: true, camOn, screenSharing });
        }
      } catch {
        showToast({ title: 'Microphone permission denied or unavailable', type: 'error' });
      }
      return;
    }
    const next = !micOn;
    tracks.forEach((t) => {
      t.enabled = next;
    });
    setMicOn(next);
    socketRef.current?.emit('video:media-state', { micOn: next, camOn, screenSharing });
  };

  const toggleCam = async () => {
    const tracks = localStreamRef.current?.getVideoTracks() || [];
    if (tracks.length === 0 && !camOn) {
      try {
        const vidStream = await navigator.mediaDevices.getUserMedia({ video: true });
        const vidTrack = vidStream.getVideoTracks()[0];
        if (vidTrack) {
          if (!localStreamRef.current) localStreamRef.current = new MediaStream();
          localStreamRef.current.addTrack(vidTrack);
          const updated = new MediaStream(localStreamRef.current.getTracks());
          localStreamRef.current = updated;
          setLocalStream(updated);
          peerConnectionsRef.current.forEach((pc) => {
            const sender = pc.getSenders().find((s) => s.track?.kind === 'video');
            if (sender) sender.replaceTrack(vidTrack);
            else pc.addTrack(vidTrack, updated);
          });
          setCamOn(true);
          socketRef.current?.emit('video:media-state', { micOn, camOn: true, screenSharing });
        }
      } catch {
        showToast({ title: 'Camera permission denied or unavailable', type: 'error' });
      }
      return;
    }
    const next = !camOn;
    tracks.forEach((t) => {
      t.enabled = next;
    });
    setCamOn(next);
    socketRef.current?.emit('video:media-state', { micOn, camOn: next, screenSharing });
  };

  const toggleScreenShare = async () => {
    try {
      if (!screenSharing) {
        const displayStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
        const screenTrack = displayStream.getVideoTracks()[0];
        if (!screenTrack) return;

        peerConnectionsRef.current.forEach((pc) => {
          const sender = pc.getSenders().find((s) => s.track?.kind === 'video');
          if (sender) sender.replaceTrack(screenTrack);
        });
        setScreenStream(displayStream);
        setScreenSharing(true);
        socketRef.current?.emit('video:media-state', { micOn, camOn, screenSharing: true });

        screenTrack.onended = () => {
          const camTrack = localStreamRef.current?.getVideoTracks()[0];
          if (camTrack) {
            peerConnectionsRef.current.forEach((pc) => {
              const sender = pc.getSenders().find((s) => s.track?.kind === 'video');
              if (sender) sender.replaceTrack(camTrack);
            });
          }
          setScreenStream(null);
          setScreenSharing(false);
          socketRef.current?.emit('video:media-state', { micOn, camOn, screenSharing: false });
        };
      }
    } catch {
      // user cancelled screen share
    }
  };

  const handleLeave = async () => {
    if (isRecording) {
      await stopAndUploadRecording();
    }
    navigate(isCandidateRole(user?.role) ? APP_ROUTES.CANDIDATE_JOBS : APP_ROUTES.VIDEO_INTERVIEWS);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <p className="text-sm text-slate-300">Verifying interview access & initializing video room...</p>
      </div>
    );
  }

  if (authError) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full rounded-3xl bg-white p-8 text-center shadow-2xl space-y-4">
          <div className="h-14 w-14 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Cannot Join Interview Room</h1>
          <p className="text-sm text-slate-600">{authError}</p>
          <p className="text-xs text-slate-400">Signed in as: {user?.email}</p>
          <button
            type="button"
            onClick={() => navigate(isCandidateRole(user?.role) ? APP_ROUTES.CANDIDATE_JOBS : APP_ROUTES.VIDEO_INTERVIEWS)}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Back to Portal
          </button>
        </div>
      </div>
    );
  }

  const totalCount = 1 + peers.length;
  const formatRec = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      {/* Top Bar */}
      <header className="h-16 px-4 sm:px-6 border-b border-slate-800 bg-slate-900/90 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-sm sm:text-base font-bold truncate">{roomInfo?.title || 'Live Interview Room'}</h1>
          <p className="text-[11px] text-slate-400">
            Room: {roomCode} · Signed in as {user?.email}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {(isRecording || recordingNotice) && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600/20 border border-rose-500/40 px-3 py-1 text-xs font-bold text-rose-300 animate-pulse">
              <CircleDot className="h-3.5 w-3.5 text-rose-500" />
              {isRecording ? `REC ${formatRec(recordingSeconds)}` : recordingNotice}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-200">
            <Users className="h-3.5 w-3.5 text-indigo-400" />
            {totalCount} / {roomInfo?.maxParticipants || 10}
          </span>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              showToast({ title: 'Room link copied', type: 'success' });
            }}
            className="hidden sm:inline-flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold hover:bg-slate-700"
          >
            <Copy className="h-3.5 w-3.5" /> Copy Link
          </button>
        </div>
      </header>

      {/* Main Stage + Optional Chat */}
      <div className="flex-1 flex min-h-0">
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
          <div
            className={`grid gap-4 max-w-6xl mx-auto ${
              totalCount === 1
                ? 'grid-cols-1 max-w-3xl'
                : totalCount <= 4
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {/* Local Tile */}
            <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-indigo-500/50 aspect-video flex items-center justify-center">
              <video
                ref={localVideoRef}
                autoPlay
                muted
                playsInline
                className={`w-full h-full object-cover ${!camOn && !screenSharing ? 'hidden' : ''}`}
              />
              {!camOn && !screenSharing && (
                <div className="h-16 w-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-xl font-bold">
                  {(user?.firstName?.[0] || user?.email?.[0] || 'U').toUpperCase()}
                </div>
              )}
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between">
                <span className="rounded-lg bg-slate-950/75 backdrop-blur px-2.5 py-1 text-xs font-semibold text-white">
                  {user?.firstName || user?.email} (You · {user?.role})
                </span>
                {!micOn && (
                  <span className="rounded-full bg-rose-600/90 p-1 text-white">
                    <MicOff className="h-3 w-3" />
                  </span>
                )}
              </div>
            </div>

            {/* Remote Peer Tiles */}
            {peers.map((peer) => (
              <div key={peer.socketId} className="contents">
                <RemoteVideoTile peer={peer} />
                {peer.stream && (
                  <video
                    data-remote-peer="true"
                    data-peer-label={peer.displayName || peer.email}
                    ref={(el) => {
                      if (el && el.srcObject !== peer.stream) el.srcObject = peer.stream;
                    }}
                    muted
                    autoPlay
                    playsInline
                    className="hidden"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {chatOpen && (
          <aside className="w-80 border-l border-slate-800 bg-slate-900 flex flex-col shrink-0">
            <div className="p-4 border-b border-slate-800 font-bold text-sm">In-Call Chat</div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
              {chatMessages.map((m) => (
                <div key={m.id} className="rounded-xl bg-slate-800 p-2.5 text-xs space-y-1">
                  <p className="font-semibold text-indigo-300">
                    {m.senderName} <span className="text-[10px] text-slate-400">({m.role})</span>
                  </p>
                  <p className="text-slate-100">{m.message}</p>
                </div>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!chatInput.trim()) return;
                socketRef.current?.emit('video:chat', { message: chatInput });
                setChatInput('');
              }}
              className="p-3 border-t border-slate-800 flex gap-2"
            >
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type message..."
                className="flex-1 rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-xs text-white focus:outline-none"
              />
              <button type="submit" className="rounded-xl bg-indigo-600 px-3 py-2 text-white hover:bg-indigo-700">
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </aside>
        )}
      </div>

      {/* Bottom Controls Dock */}
      <footer className="h-20 border-t border-slate-800 bg-slate-900/95 px-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={toggleMic}
          className={`p-3.5 rounded-2xl transition ${micOn ? 'bg-slate-800 hover:bg-slate-700' : 'bg-rose-600 hover:bg-rose-700'}`}
          title={micOn ? 'Mute Mic' : 'Unmute Mic'}
        >
          {micOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
        </button>

        <button
          type="button"
          onClick={toggleCam}
          className={`p-3.5 rounded-2xl transition ${camOn ? 'bg-slate-800 hover:bg-slate-700' : 'bg-rose-600 hover:bg-rose-700'}`}
          title={camOn ? 'Turn Off Camera' : 'Turn On Camera'}
        >
          {camOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
        </button>

        <button
          type="button"
          onClick={toggleScreenShare}
          className={`p-3.5 rounded-2xl transition ${screenSharing ? 'bg-indigo-600' : 'bg-slate-800 hover:bg-slate-700'}`}
          title="Share Screen"
        >
          <MonitorUp className="h-5 w-5" />
        </button>

        <button
          type="button"
          disabled={savingRecording}
          onClick={isRecording ? stopAndUploadRecording : startCompositeRecording}
          className={`inline-flex items-center gap-2 px-4 py-3 rounded-2xl text-xs font-bold transition ${
            isRecording
              ? 'bg-rose-600 hover:bg-rose-700 text-white'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }`}
        >
          {isRecording ? <Square className="h-4 w-4" /> : <CircleDot className="h-4 w-4" />}
          {savingRecording ? 'Saving Recording...' : isRecording ? 'Stop & Save Recording' : 'Record Video + Voice'}
        </button>

        <button
          type="button"
          onClick={() => setChatOpen((v) => !v)}
          className={`p-3.5 rounded-2xl transition ${chatOpen ? 'bg-indigo-600' : 'bg-slate-800 hover:bg-slate-700'}`}
          title="Toggle Chat"
        >
          <MessageSquare className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={handleLeave}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-xs font-bold text-white"
        >
          <PhoneOff className="h-4 w-4" /> Leave Call
        </button>
      </footer>
    </div>
  );
}
