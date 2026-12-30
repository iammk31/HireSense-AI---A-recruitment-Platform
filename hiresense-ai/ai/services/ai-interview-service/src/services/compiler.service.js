import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { execFile, spawn } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const MAX_OUTPUT_BYTES = 64 * 1024;
const COMPILE_TIMEOUT_MS = 20000;
const RUN_TIMEOUT_MS = 5000;

export const SUPPORTED_LANGUAGES = Object.freeze([
  {
    id: 'javascript',
    name: 'JavaScript (Node.js)',
    extension: 'js',
    fileName: 'main.js',
    defaultCode: `const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n\nfunction solve(raw) {\n  // Write your solution here\n  return raw;\n}\n\nconsole.log(solve(input));\n`,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    extension: 'ts',
    fileName: 'main.ts',
    defaultCode: `import * as fs from 'fs';\nconst input: string = fs.readFileSync(0, 'utf8').trim();\n\nfunction solve(raw: string): string {\n  // Write your solution here\n  return raw;\n}\n\nconsole.log(solve(input));\n`,
  },
  {
    id: 'python',
    name: 'Python 3',
    extension: 'py',
    fileName: 'main.py',
    defaultCode: `import sys\n\ndef solve():\n    data = sys.stdin.read().strip()\n    # Write your solution here\n    print(data)\n\nif __name__ == "__main__":\n    solve()\n`,
  },
  {
    id: 'cpp',
    name: 'C++ (G++ 17)',
    extension: 'cpp',
    fileName: 'main.cpp',
    defaultCode: `#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string line;\n    if (getline(cin, line)) {\n        cout << line << "\\n";\n    }\n    return 0;\n}\n`,
  },
  {
    id: 'c',
    name: 'C (GCC)',
    extension: 'c',
    fileName: 'main.c',
    defaultCode: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char buf[4096];\n    if (fgets(buf, sizeof(buf), stdin)) {\n        printf("%s", buf);\n    }\n    return 0;\n}\n`,
  },
  {
    id: 'java',
    name: 'Java (OpenJDK 17)',
    extension: 'java',
    fileName: 'Main.java',
    defaultCode: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        StringBuilder sb = new StringBuilder();\n        while (sc.hasNextLine()) {\n            if (sb.length() > 0) sb.append("\\n");\n            sb.append(sc.nextLine());\n        }\n        System.out.println(sb.toString());\n    }\n}\n`,
  },
  {
    id: 'go',
    name: 'Go',
    extension: 'go',
    fileName: 'main.go',
    defaultCode: `package main\n\nimport (\n\t"fmt"\n\t"io"\n\t"os"\n\t"strings"\n)\n\nfunc main() {\n\tb, _ := io.ReadAll(os.Stdin)\n\tfmt.Println(strings.TrimSpace(string(b)))\n}\n`,
  },
  {
    id: 'rust',
    name: 'Rust (rustc)',
    extension: 'rs',
    fileName: 'main.rs',
    defaultCode: `use std::io::{self, Read};\n\nfn main() {\n    let mut input = String::new();\n    io::stdin().read_to_string(&mut input).unwrap();\n    println!("{}", input.trim());\n}\n`,
  },
  {
    id: 'php',
    name: 'PHP',
    extension: 'php',
    fileName: 'main.php',
    defaultCode: `<?php\n$input = trim(stream_get_contents(STDIN));\necho $input . "\\n";\n`,
  },
  {
    id: 'ruby',
    name: 'Ruby',
    extension: 'rb',
    fileName: 'main.rb',
    defaultCode: `input = STDIN.read.strip\nputs input\n`,
  },
  {
    id: 'bash',
    name: 'Bash',
    extension: 'sh',
    fileName: 'main.sh',
    defaultCode: `#!/usr/bin/env bash\nread -r line\necho "$line"\n`,
  },
  {
    id: 'sql',
    name: 'SQL (SQLite 3)',
    extension: 'sql',
    fileName: 'main.sql',
    defaultCode: `-- Write standard SQLite queries\nSELECT 'Hello HireSense' AS result;\n`,
  },
]);

const LANGUAGE_MAP = new Map(SUPPORTED_LANGUAGES.map((l) => [l.id, l]));

export function getLanguageMeta(languageId) {
  return LANGUAGE_MAP.get(languageId) || null;
}

export function detectCodeLanguage(sourceCode, fallbackLanguage = 'javascript') {
  const code = String(sourceCode || '').trim();
  if (!code) return fallbackLanguage;

  if (/^\s*<\?php/i.test(code)) return 'php';
  if (/^\s*#!/m.test(code) && /\b(bash|sh)\b/.test(code.split('\n')[0] || '')) return 'bash';
  if (
    /#\s*include\s*<(iostream|bits\/stdc\+\+\.h|vector|string|algorithm|map|unordered_map|set|queue|stack|cmath|cstring|cstdio|cstdlib)>/i.test(
      code
    ) ||
    /\busing\s+namespace\s+std\b/.test(code) ||
    /\b(std::|cout\s*<<|cin\s*>>)/.test(code)
  ) {
    return 'cpp';
  }
  if (/#\s*include\s*<(stdio\.h|stdlib\.h|string\.h|math\.h)>/i.test(code) && /\b(printf|scanf)\s*\(/.test(code)) {
    return 'c';
  }
  if (/\bpublic\s+static\s+void\s+main\s*\(/.test(code) || /\bSystem\.out\.print/.test(code)) {
    return 'java';
  }
  if (/\bpackage\s+main\b/.test(code) && /\bfunc\s+main\s*\(/.test(code)) {
    return 'go';
  }
  if (/\bfn\s+main\s*\(/.test(code) && /\bprintln!\s*\(/.test(code)) {
    return 'rust';
  }
  if (/^\s*(SELECT|WITH|CREATE\s+TABLE|INSERT\s+INTO)\b/im.test(code) && !/\b(const|let|var|function|def|#include)\b/.test(code)) {
    return 'sql';
  }
  if (
    /\bdef\s+[a-zA-Z_]\w*\s*\([^)]*\)\s*:/.test(code) ||
    (/\bimport\s+sys\b/.test(code) && /\bsys\.stdin\b/.test(code))
  ) {
    return 'python';
  }
  return fallbackLanguage;
}

export function buildStarterCodeMap(customMap = {}) {
  const map = {};
  for (const lang of SUPPORTED_LANGUAGES) {
    map[lang.id] = customMap[lang.id] || lang.defaultCode;
  }
  return map;
}

function runProcessWithStdin(cmd, args, { cwd, stdin = '', timeoutMs = RUN_TIMEOUT_MS }) {
  return new Promise((resolve) => {
    const start = Date.now();
    const child = spawn(cmd, args, { cwd, stdio: ['pipe', 'pipe', 'pipe'] });

    let stdout = '';
    let stderr = '';
    let timedOut = false;
    let settled = false;

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill('SIGKILL');
    }, timeoutMs);

    child.stdout.on('data', (chunk) => {
      if (stdout.length < MAX_OUTPUT_BYTES) {
        stdout += chunk.toString('utf8');
      }
    });

    child.stderr.on('data', (chunk) => {
      if (stderr.length < MAX_OUTPUT_BYTES) {
        stderr += chunk.toString('utf8');
      }
    });

    child.on('error', (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({
        stdout: stdout.slice(0, MAX_OUTPUT_BYTES),
        stderr: err.message,
        exitCode: 1,
        timedOut: false,
        executionTimeMs: Date.now() - start,
      });
    });

    child.on('close', (code) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({
        stdout: stdout.slice(0, MAX_OUTPUT_BYTES),
        stderr: (timedOut ? `Execution timed out after ${timeoutMs}ms\n` : '') + stderr.slice(0, MAX_OUTPUT_BYTES),
        exitCode: code ?? 1,
        timedOut,
        executionTimeMs: Date.now() - start,
      });
    });

    try {
      if (stdin) {
        child.stdin.write(stdin);
      }
      child.stdin.end();
    } catch {
      // ignore EPIPE
    }
  });
}

async function resolveTypescriptCompiler() {
  const candidates = [
    path.resolve(process.cwd(), 'node_modules'),
    path.resolve(process.cwd(), '../../../node_modules'),
  ];
  for (const nmDir of candidates) {
    const tscBin = path.join(nmDir, 'typescript', 'bin', 'tsc');
    try {
      await fs.access(tscBin);
      return { cmd: 'node', prefixArgs: [tscBin], typeRoot: path.join(nmDir, '@types') };
    } catch {
      // try next
    }
  }
  return { cmd: 'tsc', prefixArgs: [], typeRoot: null };
}

async function resolvePythonBinary() {
  try {
    await execFileAsync('python3', ['--version'], { timeout: 2000 });
    return 'python3';
  } catch {
    return 'python';
  }
}

async function prepareExecutionPlan(requestedLanguage, sourceCode, workDir) {
  let language = requestedLanguage;
  if (language === 'javascript') {
    const detected = detectCodeLanguage(sourceCode, language);
    if (detected && LANGUAGE_MAP.has(detected)) {
      language = detected;
    }
  }

  const langMeta = LANGUAGE_MAP.get(language);
  if (!langMeta) {
    throw new Error(`Unsupported compiler language: ${language}`);
  }

  let fileName = langMeta.fileName;
  let mainClassName = 'Main';
  if (language === 'java') {
    const publicClassMatch = String(sourceCode || '').match(/public\s+class\s+([A-Za-z_][A-Za-z0-9_]*)/);
    if (publicClassMatch) {
      mainClassName = publicClassMatch[1];
      fileName = `${mainClassName}.java`;
    } else {
      const anyClassMatch = String(sourceCode || '').match(/\bclass\s+([A-Za-z_][A-Za-z0-9_]*)/);
      if (anyClassMatch) mainClassName = anyClassMatch[1];
    }
  }

  const srcPath = path.join(workDir, fileName);
  await fs.writeFile(srcPath, sourceCode, 'utf8');

  if (language === 'javascript') {
    return { effectiveLanguage: language, compileError: null, runCmd: 'node', runArgs: [srcPath] };
  }

  if (language === 'typescript') {
    const tsc = await resolveTypescriptCompiler();
    const outJs = path.join(workDir, 'main.cjs');
    const pkgPath = path.join(workDir, 'package.json');
    await fs.writeFile(pkgPath, '{"type":"commonjs"}', 'utf8');
    const tscArgs = [
      ...tsc.prefixArgs,
      srcPath,
      '--target',
      'ES2022',
      '--module',
      'commonjs',
      '--esModuleInterop',
      '--skipLibCheck',
      ...(tsc.typeRoot ? ['--typeRoots', tsc.typeRoot, '--types', 'node'] : []),
      '--outDir',
      workDir,
    ];
    const res = await runProcessWithStdin(tsc.cmd, tscArgs, { cwd: workDir, timeoutMs: COMPILE_TIMEOUT_MS });
    const compiledJs = path.join(workDir, 'main.js');
    try {
      await fs.access(compiledJs);
      await fs.rename(compiledJs, outJs);
    } catch {
      return { effectiveLanguage: language, compileError: res.stderr || res.stdout || 'TypeScript compilation failed', runCmd: null, runArgs: [] };
    }
    if (res.exitCode !== 0 && (res.stderr || res.stdout)) {
      return { effectiveLanguage: language, compileError: res.stderr || res.stdout, runCmd: null, runArgs: [] };
    }
    return { effectiveLanguage: language, compileError: null, runCmd: 'node', runArgs: [outJs] };
  }

  if (language === 'python') {
    const py = await resolvePythonBinary();
    return { effectiveLanguage: language, compileError: null, runCmd: py, runArgs: [srcPath] };
  }

  if (language === 'c') {
    const outBin = path.join(workDir, process.platform === 'win32' ? 'main.exe' : 'main');
    const res = await runProcessWithStdin('gcc', [srcPath, '-O2', '-lm', '-o', outBin], {
      cwd: workDir,
      timeoutMs: COMPILE_TIMEOUT_MS,
    });
    if (res.exitCode !== 0) {
      return { effectiveLanguage: language, compileError: res.stderr || res.stdout || 'GCC compilation failed', runCmd: null, runArgs: [] };
    }
    return { effectiveLanguage: language, compileError: null, runCmd: outBin, runArgs: [] };
  }

  if (language === 'cpp') {
    const outBin = path.join(workDir, process.platform === 'win32' ? 'main.exe' : 'main');
    const res = await runProcessWithStdin('g++', ['-std=c++17', '-O2', srcPath, '-o', outBin], {
      cwd: workDir,
      timeoutMs: COMPILE_TIMEOUT_MS,
    });
    if (res.exitCode !== 0) {
      return { effectiveLanguage: language, compileError: res.stderr || res.stdout || 'G++ compilation failed', runCmd: null, runArgs: [] };
    }
    return { effectiveLanguage: language, compileError: null, runCmd: outBin, runArgs: [] };
  }

  if (language === 'java') {
    const res = await runProcessWithStdin('javac', [srcPath], {
      cwd: workDir,
      timeoutMs: COMPILE_TIMEOUT_MS,
    });
    if (res.exitCode !== 0) {
      return { effectiveLanguage: language, compileError: res.stderr || res.stdout || 'Java compilation failed', runCmd: null, runArgs: [] };
    }
    return { effectiveLanguage: language, compileError: null, runCmd: 'java', runArgs: ['-cp', workDir, mainClassName] };
  }

  if (language === 'go') {
    const outBin = path.join(workDir, process.platform === 'win32' ? 'main.exe' : 'main');
    const res = await runProcessWithStdin('go', ['build', '-o', outBin, srcPath], {
      cwd: workDir,
      timeoutMs: COMPILE_TIMEOUT_MS,
    });
    if (res.exitCode !== 0) {
      return { effectiveLanguage: language, compileError: res.stderr || res.stdout || 'Go compilation failed', runCmd: null, runArgs: [] };
    }
    return { effectiveLanguage: language, compileError: null, runCmd: outBin, runArgs: [] };
  }

  if (language === 'rust') {
    const outBin = path.join(workDir, process.platform === 'win32' ? 'main.exe' : 'main');
    const res = await runProcessWithStdin('rustc', [srcPath, '-O', '-o', outBin], {
      cwd: workDir,
      timeoutMs: COMPILE_TIMEOUT_MS,
    });
    if (res.exitCode !== 0) {
      return { effectiveLanguage: language, compileError: res.stderr || res.stdout || 'Rust compilation failed', runCmd: null, runArgs: [] };
    }
    return { effectiveLanguage: language, compileError: null, runCmd: outBin, runArgs: [] };
  }

  if (language === 'php') {
    return { effectiveLanguage: language, compileError: null, runCmd: 'php', runArgs: [srcPath] };
  }

  if (language === 'ruby') {
    return { effectiveLanguage: language, compileError: null, runCmd: 'ruby', runArgs: [srcPath] };
  }

  if (language === 'bash') {
    return { effectiveLanguage: language, compileError: null, runCmd: 'bash', runArgs: [srcPath] };
  }

  if (language === 'sql') {
    return { effectiveLanguage: language, compileError: null, runCmd: 'sqlite3', runArgs: [':memory:', `.read ${srcPath.replace(/\\/g, '/')}`] };
  }

  throw new Error(`Unsupported compiler language: ${language}`);
}

export async function executeCode({ language, sourceCode, stdin = '', timeoutMs = RUN_TIMEOUT_MS }) {
  const workDir = await fs.mkdtemp(path.join(os.tmpdir(), 'hiresense-code-'));
  try {
    const plan = await prepareExecutionPlan(language, sourceCode, workDir);
    const activeLang = plan.effectiveLanguage || language;
    if (plan.compileError) {
      return {
        ok: false,
        language: activeLang,
        stdout: '',
        stderr: '',
        compileError: plan.compileError,
        exitCode: 1,
        timedOut: false,
        executionTimeMs: 0,
      };
    }

    const result = await runProcessWithStdin(plan.runCmd, plan.runArgs, {
      cwd: workDir,
      stdin,
      timeoutMs,
    });

    return {
      ok: result.exitCode === 0 && !result.timedOut,
      language: activeLang,
      stdout: result.stdout,
      stderr: result.stderr,
      compileError: null,
      exitCode: result.exitCode,
      timedOut: result.timedOut,
      executionTimeMs: result.executionTimeMs,
    };
  } finally {
    await fs.rm(workDir, { recursive: true, force: true }).catch(() => {});
  }
}

function normalizeOutput(str) {
  return String(str || '')
    .replace(/\r\n/g, '\n')
    .trim();
}

export async function runTestCases({ language, sourceCode, testCases = [] }) {
  const workDir = await fs.mkdtemp(path.join(os.tmpdir(), 'hiresense-tests-'));
  try {
    const plan = await prepareExecutionPlan(language, sourceCode, workDir);
    if (plan.compileError) {
      return {
        compileError: plan.compileError,
        passedCount: 0,
        totalCount: testCases.length,
        results: testCases.map((tc, idx) => ({
          index: idx + 1,
          input: tc.isHidden ? '[Hidden]' : tc.input,
          expectedOutput: tc.isHidden ? '[Hidden]' : tc.expectedOutput,
          actualOutput: '',
          stderr: plan.compileError,
          passed: false,
          isHidden: Boolean(tc.isHidden),
          executionTimeMs: 0,
        })),
      };
    }

    const results = [];
    let passedCount = 0;

    for (let idx = 0; idx < testCases.length; idx++) {
      const tc = testCases[idx];
      const runRes = await runProcessWithStdin(plan.runCmd, plan.runArgs, {
        cwd: workDir,
        stdin: tc.input || '',
        timeoutMs: RUN_TIMEOUT_MS,
      });

      const actual = normalizeOutput(runRes.stdout);
      const expected = normalizeOutput(tc.expectedOutput);
      const passed = runRes.exitCode === 0 && !runRes.timedOut && actual === expected;
      if (passed) passedCount++;

      results.push({
        index: idx + 1,
        input: tc.isHidden ? '[Hidden]' : tc.input,
        expectedOutput: tc.isHidden ? '[Hidden]' : tc.expectedOutput,
        actualOutput: tc.isHidden ? (passed ? '[Passed]' : '[Failed]') : runRes.stdout.trim(),
        stderr: runRes.stderr.trim(),
        passed,
        isHidden: Boolean(tc.isHidden),
        executionTimeMs: runRes.executionTimeMs,
      });
    }

    return {
      compileError: null,
      passedCount,
      totalCount: testCases.length,
      results,
    };
  } finally {
    await fs.rm(workDir, { recursive: true, force: true }).catch(() => {});
  }
}
