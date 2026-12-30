import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as faceapi from '@vladmandic/face-api';
import {
  Bot,
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Award,
  Play,
  Loader2,
  Video,
  AlertTriangle,
  ShieldAlert,
  ShieldCheck,
  Eye,
  CloudUpload,
  XCircle,
} from 'lucide-react';
import { aiInterviewApi } from '../../api/aiInterviewApi.js';
import { APP_ROUTES } from '../../constants/routes.js';
import { useToast } from '../../context/ToastContext.jsx';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';

function cleanPlainText(text) {
  if (typeof text !== 'string') return '';
  return text
    .replace(/\*\*/g, '')
    .replace(/__/g, '')
    .replace(/(^|\s)\*([^*\n]{1,120})\*(?=[\s.,;:!?)]|$)/g, '$1$2');
}

function formatTimer(totalSec) {
  const s = Math.max(0, Math.floor(totalSec));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

export function CandidateAiBotInterviewPage() {
  const { interviewId } = useParams();
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [draftAnswer, setDraftAnswer] = useState('');
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Camera, Recording & Proctoring State
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [faceState, setFaceState] = useState({
    status: 'LOADING', // LOADING | CENTERED | OFF_CENTER | MULTIPLE_FACES | NO_FACE
    faceCount: 0,
    message: 'Initializing AI camera proctor...',
  });
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [proctoringWarning, setProctoringWarning] = useState('');
  const [isUploadingMedia, setIsUploadingMedia] = useState(false);
  const [proctoringLog, setProctoringLog] = useState([]);

  const chatEndRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const recordingStartMsRef = useRef(null);
  const recognitionRef = useRef(null);
  const lastSpokenMsgIdRef = useRef(null);
  const lastTabEventAtRef = useRef(0);
  const lastFaceLogAtRef = useRef({ MULTIPLE_FACES: 0, OFF_CENTER: 0, NO_FACE: 0 });
  const finishingRef = useRef(false);

  const { data: res, isLoading } = useQuery({
    queryKey: ['portal-interview', interviewId],
    queryFn: () => aiInterviewApi.getPortalInterviewById(interviewId),
  });

  const interview = res?.data;
  const questions = interview?.questions || [];
  const transcript = Array.isArray(interview?.conversationTranscript)
    ? interview.conversationTranscript
    : [];

  useEffect(() => {
    if (interview) {
      setTabSwitchCount(interview.tabSwitchCount || 0);
      if (Array.isArray(interview.proctoringEvents)) {
        setProctoringLog(interview.proctoringEvents);
      }
    }
  }, [interview?.id, interview?.tabSwitchCount]);

  const maxTabSwitches = interview?.maxTabSwitches || 3;
  const activeQuestion =
    questions.find((q) => !q.answer || (q.followUpQuestion && !q.followUpAnswer)) || null;
  const isFollowUpTurn = Boolean(activeQuestion?.followUpQuestion && !activeQuestion?.followUpAnswer);
  const allQuestionsAnswered =
    questions.length > 0 &&
    questions.every((q) => q.answer && (!q.followUpQuestion || q.followUpAnswer));
  const isAbandoned = interview?.status === 'ABANDONED';
  const isFinished = ['COMPLETED', 'EVALUATED', 'ABANDONED'].includes(interview?.status);
  const needsCameraSession = Boolean(interview && !isFinished);

  const getOffsetSeconds = useCallback(() => {
    if (!recordingStartMsRef.current) return 0;
    return Math.max(0, Math.round((Date.now() - recordingStartMsRef.current) / 1000));
  }, []);

  const speakText = useCallback(
    (text) => {
      if (!voiceOutputEnabled || typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(cleanPlainText(text));
        utterance.rate = 1.0;
        utterance.pitch = 1.02;
        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utterance);
      } catch {
        setIsSpeaking(false);
      }
    },
    [voiceOutputEnabled]
  );

  // Start Webcam + Microphone + Load TinyFaceDetector
  useEffect(() => {
    if (!needsCameraSession) return undefined;
    let cancelled = false;

    async function initCameraAndModels() {
      try {
        await faceapi.nets.tinyFaceDetector.loadFromUri('/models');
        if (!cancelled) setModelsLoaded(true);
      } catch {
        if (!cancelled) setModelsLoaded(false);
      }

      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error('Browser camera/microphone API is unavailable');
        }
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' },
          audio: { echoCancellation: true, noiseSuppression: true },
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => { });
        }
        setCameraReady(true);
        setCameraError('');
      } catch (err) {
        if (!cancelled) {
          setCameraReady(false);
          setCameraError(err.message || 'Camera and microphone permissions are required');
        }
      }
    }

    initCameraAndModels();

    return () => {
      cancelled = true;
    };
  }, [needsCameraSession]);

  // Stop all media streams on finish or unmount
  const stopMediaTracks = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setIsRecording(false);
  }, []);

  useEffect(() => {
    if (isFinished) {
      stopMediaTracks();
    }
  }, [isFinished, stopMediaTracks]);

  useEffect(() => {
    return () => {
      stopMediaTracks();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, [stopMediaTracks]);

  // Start MediaRecorder automatically once IN_PROGRESS & camera ready
  const startVideoRecorder = useCallback(() => {
    if (!streamRef.current || mediaRecorderRef.current) return;
    const candidates = ['video/webm;codecs=vp8,opus', 'video/webm;codecs=vp9,opus', 'video/webm'];
    const mimeType = candidates.find((m) => MediaRecorder.isTypeSupported(m)) || 'video/webm';
    chunksRef.current = [];
    const recorder = new MediaRecorder(streamRef.current, { mimeType });
    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunksRef.current.push(ev.data);
    };
    recorder.start(1000);
    mediaRecorderRef.current = recorder;
    recordingStartMsRef.current = Date.now();
    setElapsedSeconds(0);
    setIsRecording(true);
  }, []);

  useEffect(() => {
    if (interview?.status === 'IN_PROGRESS' && cameraReady && !mediaRecorderRef.current) {
      startVideoRecorder();
    }
  }, [interview?.status, cameraReady, startVideoRecorder]);

  // Recording clock ticker
  useEffect(() => {
    if (!isRecording) return undefined;
    const timer = setInterval(() => {
      setElapsedSeconds(getOffsetSeconds());
    }, 1000);
    return () => clearInterval(timer);
  }, [isRecording, getOffsetSeconds]);

  // Upload recorded video+voice Blob to Cloudinary
  const stopAndUploadRecording = useCallback(
    async (eventsSnapshot) => {
      const duration = getOffsetSeconds();
      const recorder = mediaRecorderRef.current;
      let finalBlob = null;

      if (recorder && recorder.state !== 'inactive') {
        finalBlob = await new Promise((resolve) => {
          recorder.onstop = () => {
            const type = recorder.mimeType || 'video/webm';
            resolve(chunksRef.current.length > 0 ? new Blob(chunksRef.current, { type }) : null);
          };
          try {
            recorder.stop();
          } catch {
            resolve(null);
          }
        });
      } else if (chunksRef.current.length > 0) {
        finalBlob = new Blob(chunksRef.current, { type: 'video/webm' });
      }
      setIsRecording(false);

      if (!finalBlob || finalBlob.size < 1000) return null;

      setIsUploadingMedia(true);
      try {
        const uploaded = await aiInterviewApi.uploadPortalInterviewRecording(interviewId, finalBlob, {
          durationSeconds: duration,
          proctoringEvents: eventsSnapshot || proctoringLog,
        });
        return uploaded.data;
      } finally {
        setIsUploadingMedia(false);
      }
    },
    [getOffsetSeconds, interviewId, proctoringLog]
  );

  // Live Face Count (no 2 persons) & Camera Centering Monitor
  useEffect(() => {
    if (!cameraReady || !modelsLoaded || !needsCameraSession) return undefined;

    const interval = setInterval(async () => {
      const video = videoRef.current;
      if (!video || video.readyState < 2 || video.videoWidth === 0) return;

      try {
        const detections = await faceapi.detectAllFaces(
          video,
          new faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.42 })
        );
        const count = detections.length;
        const nowMs = Date.now();

        if (count === 0) {
          setFaceState({
            status: 'NO_FACE',
            faceCount: 0,
            message: 'No face visible — please keep your face clearly in front of the camera.',
          });
          if (
            interview?.status === 'IN_PROGRESS' &&
            nowMs - lastFaceLogAtRef.current.NO_FACE > 10000
          ) {
            lastFaceLogAtRef.current.NO_FACE = nowMs;
            aiInterviewApi
              .recordPortalProctoringEvent(interviewId, {
                eventType: 'NO_FACE',
                faceCount: 0,
                offsetSeconds: getOffsetSeconds(),
                message: 'Candidate face missing from camera frame',
              })
              .catch(() => { });
          }
          return;
        }

        if (count > 1) {
          setFaceState({
            status: 'MULTIPLE_FACES',
            faceCount: count,
            message: `${count} people detected in frame! Only the candidate is permitted on camera.`,
          });
          if (
            interview?.status === 'IN_PROGRESS' &&
            nowMs - lastFaceLogAtRef.current.MULTIPLE_FACES > 6000
          ) {
            lastFaceLogAtRef.current.MULTIPLE_FACES = nowMs;
            showToast({
              title: 'Proctoring Alert: Multiple People Detected',
              message: `${count} faces visible. Answering is paused until only you are in view.`,
              type: 'error',
            });
            aiInterviewApi
              .recordPortalProctoringEvent(interviewId, {
                eventType: 'MULTIPLE_FACES',
                faceCount: count,
                offsetSeconds: getOffsetSeconds(),
                message: `${count} faces detected simultaneously in camera`,
              })
              .then((r) => {
                if (r?.data?.proctoringEvents) setProctoringLog(r.data.proctoringEvents);
              })
              .catch(() => { });
          }
          return;
        }

        // Single face: verify centered within frame
        const box = detections[0].box;
        const cx = (box.x + box.width / 2) / video.videoWidth;
        const cy = (box.y + box.height / 2) / video.videoHeight;
        const sizeRatio = box.width / video.videoWidth;
        const centered = cx >= 0.28 && cx <= 0.72 && cy >= 0.22 && cy <= 0.75 && sizeRatio >= 0.11;

        if (!centered) {
          setFaceState({
            status: 'OFF_CENTER',
            faceCount: 1,
            message: 'Please center your face inside the camera guide.',
          });
          if (
            interview?.status === 'IN_PROGRESS' &&
            nowMs - lastFaceLogAtRef.current.OFF_CENTER > 10000
          ) {
            lastFaceLogAtRef.current.OFF_CENTER = nowMs;
            aiInterviewApi
              .recordPortalProctoringEvent(interviewId, {
                eventType: 'OFF_CENTER',
                faceCount: 1,
                offsetSeconds: getOffsetSeconds(),
                message: 'Candidate drifted off-center of camera frame',
              })
              .catch(() => { });
          }
        } else {
          setFaceState({
            status: 'CENTERED',
            faceCount: 1,
            message: 'Centered · 1 Candidate Verified',
          });
        }
      } catch {
        // ignore transient frame error
      }
    }, 850);

    return () => clearInterval(interval);
  }, [cameraReady, modelsLoaded, needsCameraSession, interview?.status, interviewId, getOffsetSeconds, showToast]);

  // Tab Switch & Window Focus Proctoring (Max 3 allowed; 4th -> ABANDONED)
  useEffect(() => {
    if (interview?.status !== 'IN_PROGRESS') return undefined;

    const handleTabViolation = async () => {
      if (finishingRef.current) return;
      const now = Date.now();
      if (now - lastTabEventAtRef.current < 1500) return;
      lastTabEventAtRef.current = now;

      try {
        const resp = await aiInterviewApi.recordPortalProctoringEvent(interviewId, {
          eventType: 'TAB_SWITCH',
          offsetSeconds: getOffsetSeconds(),
        });
        const d = resp?.data;
        if (!d) return;
        setTabSwitchCount(d.tabSwitchCount);
        if (Array.isArray(d.proctoringEvents)) setProctoringLog(d.proctoringEvents);

        if (d.abandoned) {
          finishingRef.current = true;
          if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            window.speechSynthesis.cancel();
          }
          setProctoringWarning(
            `Exam ABANDONED: Exceeded maximum ${d.maxTabSwitches} tab switches (${d.tabSwitchCount}/${d.maxTabSwitches}).`
          );
          await stopAndUploadRecording(d.proctoringEvents).catch(() => { });
          stopMediaTracks();
          queryClient.invalidateQueries({ queryKey: ['portal-interview', interviewId] });
          queryClient.invalidateQueries({ queryKey: ['portal-interviews'] });
        } else {
          const remaining = d.maxTabSwitches - d.tabSwitchCount;
          const warnMsg = `Tab switch ${d.tabSwitchCount}/${d.maxTabSwitches} recorded. ${remaining === 0
            ? 'FINAL WARNING: Next tab switch will ABANDON this interview!'
            : `${remaining} allowed switch(es) left.`
            }`;
          setProctoringWarning(warnMsg);
          showToast({
            title: `Tab Switch Warning (${d.tabSwitchCount}/${d.maxTabSwitches})`,
            message: warnMsg,
            type: 'error',
          });
        }
      } catch {
        // ignore network hiccup
      }
    };

    const onVisibility = () => {
      if (document.hidden) handleTabViolation();
    };
    const onBlur = () => {
      handleTabViolation();
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
    };
  }, [interview?.status, interviewId, getOffsetSeconds, queryClient, showToast, stopAndUploadRecording, stopMediaTracks]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [transcript.length]);

  useEffect(() => {
    if (!interview || interview.status !== 'IN_PROGRESS' || transcript.length === 0) return;
    const botMsgs = transcript.filter((m) => m.sender === 'BOT');
    const latestBot = botMsgs[botMsgs.length - 1];
    if (latestBot && latestBot.id !== lastSpokenMsgIdRef.current) {
      lastSpokenMsgIdRef.current = latestBot.id;
      speakText(latestBot.text);
    }
  }, [transcript, interview?.status, speakText]);

  const startMutation = useMutation({
    mutationFn: () => aiInterviewApi.startPortalInterview(interviewId),
    onSuccess: () => {
      startVideoRecorder();
      queryClient.invalidateQueries({ queryKey: ['portal-interview', interviewId] });
      queryClient.invalidateQueries({ queryKey: ['portal-interviews'] });
      showToast({ title: 'Proctored AI Video Interview started & recording!', type: 'success' });
    },
    onError: (err) =>
      showToast({
        title: 'Could not start interview',
        message: err.response?.data?.message || err.message,
        type: 'error',
      }),
  });

  const turnMutation = useMutation({
    mutationFn: (payload) => aiInterviewApi.submitPortalBotTurn(interviewId, payload),
    onSuccess: (turnRes) => {
      setDraftAnswer('');
      queryClient.invalidateQueries({ queryKey: ['portal-interview', interviewId] });
      queryClient.invalidateQueries({ queryKey: ['portal-interviews'] });
      if (turnRes?.data?.completed) {
        showToast({
          title: 'All questions answered! Click "Finish & Save to Cloudinary" to submit.',
          type: 'success',
        });
      }
    },
    onError: (err) => {
      queryClient.invalidateQueries({ queryKey: ['portal-interview', interviewId] });
      showToast({
        title: 'Could not submit response',
        message: err.response?.data?.message || err.message,
        type: 'error',
      });
    },
  });

  const completeMutation = useMutation({
    mutationFn: async () => {
      finishingRef.current = true;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      await stopAndUploadRecording().catch(() => { });
      const doneRes = await aiInterviewApi.completePortalInterview(interviewId);
      stopMediaTracks();
      return doneRes;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal-interview', interviewId] });
      queryClient.invalidateQueries({ queryKey: ['portal-interviews'] });
      showToast({
        title: 'AI Video Interview saved & evaluated!',
        type: 'success',
      });
    },
    onError: (err) => {
      finishingRef.current = false;
      showToast({
        title: 'Could not finalize interview',
        message: err.response?.data?.message || err.message,
        type: 'error',
      });
    },
  });

  const toggleVoiceInput = () => {
    const SpeechRecognition =
      typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SpeechRecognition) {
      showToast({
        title: 'Voice dictation not supported in this browser',
        message: 'Type your answer or use Chrome/Edge for live Speech-to-Text.',
        type: 'error',
      });
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.continuous = true;
    recognition.onresult = (event) => {
      let chunk = '';
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        if (event.results[i].isFinal) {
          chunk += `${event.results[i][0].transcript} `;
        }
      }
      if (chunk.trim()) {
        setDraftAnswer((prev) => (prev ? `${prev.trim()} ${chunk.trim()}` : chunk.trim()));
      }
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  };

  const handleSendAnswer = (e) => {
    e.preventDefault();
    if (!activeQuestion || !draftAnswer.trim() || turnMutation.isPending) return;
    if (faceState.status === 'MULTIPLE_FACES' || faceState.status === 'NO_FACE') {
      showToast({
        title: 'Camera Proctoring Check Required',
        message: faceState.message,
        type: 'error',
      });
      return;
    }
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
    turnMutation.mutate({
      questionId: activeQuestion.id,
      answerText: draftAnswer.trim(),
      isFollowUp: isFollowUpTurn,
      offsetSeconds: getOffsetSeconds(),
    });
  };

  if (isLoading) return <LoadingSkeleton rows={6} />;
  if (!interview) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-sm text-slate-600">AI Interview not found.</p>
        <Link to={APP_ROUTES.CANDIDATE_INTERVIEWS} className="text-indigo-600 text-xs font-bold mt-2 inline-block">
          Back to AI Interviews
        </Link>
      </div>
    );
  }

  const answeredCount = questions.filter((q) => Boolean(q.answer)).length;
  const progressPct = questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0;
  const canStartInterview =
    cameraReady && !cameraError && faceState.faceCount === 1 && faceState.status === 'CENTERED';
  const cameraBlockedAnswering =
    faceState.status === 'MULTIPLE_FACES' || faceState.status === 'NO_FACE';

  const frameBorderColor =
    faceState.status === 'CENTERED'
      ? 'border-emerald-400'
      : faceState.status === 'OFF_CENTER'
        ? 'border-amber-400'
        : 'border-rose-500';

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={APP_ROUTES.CANDIDATE_INTERVIEWS}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" /> Back to My AI Interviews
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {!isFinished && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold ${tabSwitchCount >= 3
                ? 'border-rose-300 bg-rose-50 text-rose-700'
                : tabSwitchCount > 0
                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                  : 'border-slate-200 bg-white text-slate-700'
                }`}
            >
              <Eye className="h-3.5 w-3.5" />
              Tab Switches: {tabSwitchCount} / {maxTabSwitches}
            </span>
          )}

          <button
            type="button"
            onClick={() => {
              setVoiceOutputEnabled((v) => {
                if (v && 'speechSynthesis' in window) window.speechSynthesis.cancel();
                return !v;
              });
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${voiceOutputEnabled
              ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
              : 'border-slate-200 bg-white text-slate-500'
              }`}
          >
            {voiceOutputEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            {voiceOutputEnabled ? 'Bot Voice On' : 'Bot Voice Muted'}
          </button>
          <StatusBadge status={interview.status} />
        </div>
      </div>

      {/* Studio Header Card */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-900 p-5 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div
              className={`h-12 w-12 rounded-2xl bg-indigo-500/30 border border-indigo-400/40 flex items-center justify-center ${isSpeaking ? 'ring-4 ring-emerald-400/50 animate-pulse' : ''
                }`}
            >
              <Bot className="h-6 w-6 text-indigo-200" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-bold">{interview.title}</h1>
                {isRecording && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 border border-rose-400/40 px-2.5 py-0.5 text-[11px] font-bold text-rose-200">
                    <span className="h-2 w-2 rounded-full bg-rose-400 animate-ping" />
                    REC {formatTimer(elapsedSeconds)}
                  </span>
                )}
              </div>
              <p className="text-xs text-indigo-200">
                Aria · Proctored AI Video &amp; Voice Interviewer ·{' '}
                {interview.job?.title || interview.interviewType}
              </p>
            </div>
          </div>

          <div className="w-full sm:w-56 space-y-1">
            <div className="flex justify-between text-xs text-indigo-200 font-medium">
              <span>Progress</span>
              <span>
                {answeredCount} / {questions.length} Questions ({progressPct}%)
              </span>
            </div>
            <div className="h-2 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Proctoring Tab-Switch Warning Banner */}
      {proctoringWarning && !isFinished && (
        <div className="rounded-2xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800 flex items-center gap-2 shadow-sm">
          <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0" />
          <span>{proctoringWarning}</span>
        </div>
      )}

      {/* Uploading Overlay Notice */}
      {isUploadingMedia && (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50 px-5 py-4 text-sm font-semibold text-indigo-900 flex items-center gap-3 shadow-sm">
          <CloudUpload className="h-5 w-5 text-indigo-600 animate-bounce shrink-0" />
          <span>Saving your full video &amp; voice interview recording to Cloudinary... Please wait.</span>
        </div>
      )}

      {/* ABANDONED Screen */}
      {isAbandoned ? (
        <div className="rounded-2xl border-2 border-rose-300 bg-rose-50 p-8 text-center shadow-sm space-y-4">
          <div className="h-16 w-16 rounded-2xl bg-rose-600 text-white flex items-center justify-center mx-auto shadow-md">
            <XCircle className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-extrabold text-rose-900">Interview Abandoned</h2>
          <p className="text-sm text-rose-800 max-w-lg mx-auto">
            {interview.abandonedReason ||
              `Your interview session was terminated because it exceeded the maximum allowed ${maxTabSwitches} tab switches.`}
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-xs">
            <span className="rounded-xl bg-white border border-rose-200 px-3.5 py-2 font-bold text-rose-700">
              Tab Switches Recorded: {interview.tabSwitchCount} / {maxTabSwitches}
            </span>
            {interview.recordingUrl && (
              <span className="rounded-xl bg-white border border-emerald-200 px-3.5 py-2 font-bold text-emerald-700">
                Session Video Saved for HR Review
              </span>
            )}
          </div>
          <div className="pt-2">
            <Link
              to={APP_ROUTES.CANDIDATE_INTERVIEWS}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
            >
              Return to My AI Interviews
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Column: Live Video Camera + Proctoring HUD (or Completed Video Playback) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-950 overflow-hidden shadow-md">
              <div className="relative aspect-[4/3] bg-slate-900 flex items-center justify-center overflow-hidden">
                {isFinished ? (
                  interview.recordingUrl ? (
                    <video
                      controls
                      src={interview.recordingUrl}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center p-6 text-slate-400 text-xs space-y-2">
                      <Video className="h-8 w-8 mx-auto text-slate-500" />
                      <p>Interview ended.</p>
                    </div>
                  )
                ) : cameraError ? (
                  <div className="p-6 text-center text-rose-300 text-xs space-y-2">
                    <ShieldAlert className="h-8 w-8 mx-auto text-rose-400" />
                    <p className="font-bold">Camera / Mic Blocked</p>
                    <p>{cameraError}</p>
                  </div>
                ) : (
                  <>
                    <video
                      ref={videoRef}
                      muted
                      playsInline
                      autoPlay
                      className="w-full h-full object-cover -scale-x-100"
                    />
                    {/* Center Framing Overlay Guide */}
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      <div
                        className={`w-44 h-52 rounded-full border-2 border-dashed ${frameBorderColor} transition-colors duration-200`}
                      />
                    </div>
                    {/* Face Count & Center Pill */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold backdrop-blur ${faceState.status === 'CENTERED'
                          ? 'bg-emerald-500/85 text-white'
                          : faceState.status === 'OFF_CENTER'
                            ? 'bg-amber-500/90 text-slate-950'
                            : 'bg-rose-600/90 text-white'
                          }`}
                      >
                        {faceState.status === 'CENTERED' ? (
                          <ShieldCheck className="h-3.5 w-3.5" />
                        ) : (
                          <ShieldAlert className="h-3.5 w-3.5" />
                        )}
                        {faceState.status === 'CENTERED'
                          ? 'Centered · 1 Face'
                          : faceState.status === 'MULTIPLE_FACES'
                            ? `${faceState.faceCount} People Detected!`
                            : faceState.status === 'NO_FACE'
                              ? 'No Face'
                              : faceState.status === 'OFF_CENTER'
                                ? 'Center Your Face'
                                : 'Loading AI Proctor...'}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Proctoring Rules Checklist */}
              {!isFinished && (
                <div className="p-4 bg-slate-900 text-slate-200 space-y-2 text-xs">
                  <p className="font-bold text-white flex items-center gap-1.5">
                    <Video className="h-3.5 w-3.5 text-indigo-400" /> Live AI Proctoring Status
                  </p>
                  <p
                    className={`rounded-lg px-2.5 py-1.5 font-medium ${faceState.status === 'CENTERED'
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      : faceState.status === 'OFF_CENTER'
                        ? 'bg-amber-500/15 text-amber-200 border border-amber-500/30'
                        : 'bg-rose-500/15 text-rose-200 border border-rose-500/30'
                      }`}
                  >
                    {faceState.message}
                  </p>
                  <ul className="space-y-1 text-[11px] text-slate-400 pt-1">
                    <li>• Stay centered in the oval frame throughout the interview.</li>
                    <li>• Strictly 1 person in camera (2+ faces blocks answering).</li>
                    <li>
                      • Max <strong>{maxTabSwitches} tab switches</strong> allowed — 4th switch abandons exam.
                    </li>
                    <li>• Video + voice is continuously recorded to Cloudinary.</li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Pre-start Gate OR Live Bot Conversation */}
          <div className="lg:col-span-8 space-y-4">
            {interview.status === 'SCHEDULED' ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm space-y-5">
                <div className="h-14 w-14 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-center mx-auto text-indigo-600">
                  <Sparkles className="h-7 w-7" />
                </div>
                <div className="space-y-2 max-w-lg mx-auto">
                  <h2 className="text-xl font-bold text-slate-900">
                    Camera &amp; Proctoring Verification
                  </h2>
                  <p className="text-sm text-slate-600">
                    Aria prepared <strong>{questions.length} tailored questions</strong> for{' '}
                    <strong>{interview.job?.title || 'this role'}</strong>. Align yourself in the center of the
                    camera with no other person in the frame to unlock the start button.
                  </p>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <button
                    type="button"
                    disabled={!canStartInterview || startMutation.isPending}
                    onClick={() => startMutation.mutate()}
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-700 shadow-md transition disabled:opacity-50"
                  >
                    <Play className="h-4 w-4" />
                    {startMutation.isPending
                      ? 'Starting Proctored Room...'
                      : 'Start AI Video Interview'}
                  </button>
                  {!canStartInterview && (
                    <p className="text-xs font-medium text-amber-700">
                      {cameraError || faceState.message}
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {interview.status === 'EVALUATED' && interview.report && (
                  <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-sm space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-bold text-emerald-900">
                        <Award className="h-5 w-5 text-emerald-600" /> AI Video Interview Evaluated
                      </span>
                      <span className="text-xl font-extrabold text-emerald-700">
                        {interview.report.averageScore} / 10
                      </span>
                    </div>
                    <p className="text-sm text-slate-700">{interview.report.executiveSummary}</p>
                    <p className="text-xs text-slate-500 italic">{interview.report.recommendationNote}</p>
                  </div>
                )}

                <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
                  <div className="p-5 space-y-4 max-h-[460px] overflow-y-auto bg-slate-50/50">
                    {transcript.map((msg) => {
                      const isBot = msg.sender === 'BOT';
                      return (
                        <div key={msg.id} className={`flex ${isBot ? 'justify-start' : 'justify-end'}`}>
                          <div
                            className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm ${isBot
                              ? 'bg-white border border-slate-200 text-slate-800'
                              : 'bg-indigo-600 text-white'
                              }`}
                          >
                            <div className="flex items-center justify-between gap-3 mb-1">
                              <span
                                className={`text-[11px] font-bold flex items-center gap-1.5 ${isBot ? 'text-indigo-700' : 'text-indigo-100'
                                  }`}
                              >
                                {isBot && <Bot className="h-3.5 w-3.5" />}
                                {msg.speaker}
                                {msg.category && (
                                  <span className="rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 px-2 py-0.5 text-[10px] uppercase">
                                    {msg.category}
                                  </span>
                                )}
                              </span>
                              {isBot && (
                                <button
                                  type="button"
                                  onClick={() => speakText(msg.text)}
                                  className="text-slate-400 hover:text-indigo-600"
                                  title="Play voice"
                                >
                                  <Volume2 className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                            <p className="whitespace-pre-wrap leading-relaxed">{cleanPlainText(msg.text)}</p>
                          </div>
                        </div>
                      );
                    })}

                    {turnMutation.isPending && (
                      <div className="flex justify-start">
                        <div className="rounded-2xl bg-white border border-slate-200 px-4 py-3 text-xs text-slate-500 flex items-center gap-2 shadow-sm">
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-600" />
                          Aria is analyzing your answer...
                        </div>
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </div>

                  {!isFinished && (
                    <div className="border-t border-slate-200 bg-white p-4 space-y-3">
                      {allQuestionsAnswered || !activeQuestion ? (
                        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-emerald-50 border border-emerald-200 p-4">
                          <div className="text-sm text-emerald-900">
                            <p className="font-bold">All questions completed!</p>
                            <p className="text-xs text-emerald-700">
                              Saves your video+voice recording to Cloudinary and generates AI evaluation.
                            </p>
                          </div>
                          <button
                            type="button"
                            disabled={completeMutation.isPending || isUploadingMedia}
                            onClick={() => completeMutation.mutate()}
                            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 shadow-sm disabled:opacity-60"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                            {completeMutation.isPending || isUploadingMedia
                              ? 'Saving Recording & Evaluating...'
                              : 'Finish & Save Recording to Cloudinary'}
                          </button>
                        </div>
                      ) : (
                        <form onSubmit={handleSendAnswer} className="space-y-2.5">
                          {cameraBlockedAnswering && (
                            <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700 flex items-center gap-2">
                              <ShieldAlert className="h-4 w-4 shrink-0" />
                              {faceState.message} — Answering locked until resolved.
                            </div>
                          )}

                          <div className="flex items-center justify-between text-xs text-slate-500">
                            <span>
                              Answering{' '}
                              <strong className="text-slate-800">
                                Question {activeQuestion.orderIndex}
                                {isFollowUpTurn ? ' (Adaptive Follow-up)' : ''}
                              </strong>
                            </span>
                            {isListening && (
                              <span className="text-rose-600 font-semibold animate-pulse">
                                Microphone listening... speak clearly
                              </span>
                            )}
                          </div>

                          <div className="flex items-end gap-2">
                            <button
                              type="button"
                              disabled={cameraBlockedAnswering}
                              onClick={toggleVoiceInput}
                              title={isListening ? 'Stop microphone dictation' : 'Speak answer via microphone'}
                              className={`p-3 rounded-xl border transition shrink-0 disabled:opacity-50 ${isListening
                                ? 'bg-rose-600 border-rose-600 text-white animate-pulse'
                                : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                              {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                            </button>

                            <textarea
                              rows={3}
                              disabled={cameraBlockedAnswering}
                              value={draftAnswer}
                              onChange={(e) => setDraftAnswer(e.target.value)}
                              placeholder="Speak with your microphone or type your response..."
                              className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-600 focus:outline-none disabled:bg-slate-100"
                            />

                            <button
                              type="submit"
                              disabled={!draftAnswer.trim() || turnMutation.isPending || cameraBlockedAnswering}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-50 shrink-0 shadow-sm"
                            >
                              <Send className="h-4 w-4" /> Send
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  )}

                  {interview.status === 'COMPLETED' && (
                    <div className="border-t border-slate-200 bg-amber-50 p-4 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-medium text-amber-900">
                        Responses saved. Click to finalize recording upload and generate evaluation score.
                      </span>
                      <button
                        type="button"
                        disabled={completeMutation.isPending || isUploadingMedia}
                        onClick={() => completeMutation.mutate()}
                        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        {completeMutation.isPending ? 'Evaluating...' : 'Finalize & Evaluate'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
