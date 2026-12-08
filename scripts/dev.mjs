import { spawn } from 'node:child_process';
import process from 'node:process';

const isWin = process.platform === 'win32';
const children = [];

function startProcess(label, cmd, args) {
  const child = spawn(cmd, args, {
    stdio: 'inherit',
    shell: isWin,
    env: { ...process.env },
  });
  children.push(child);
  child.on('exit', (code) => {
    if (code && code !== 0) {
      console.error(`[${label}] berhenti dengan kode ${code}`);
    }
  });
  return child;
}

startProcess('server', 'node', ['server/index.mjs']);
startProcess('client', isWin ? 'npx.cmd' : 'npx', ['vite']);

function shutdown() {
  for (const child of children) {
    if (!child.killed) {
      child.kill();
    }
  }
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
