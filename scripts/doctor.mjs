import { execFileSync } from "node:child_process";

const checks = [
  ["node", ["--version"], /^v(2[2-9]|[3-9][0-9])\./, "Node.js 22 or newer"],
  ["ffmpeg", ["-version"], /^ffmpeg version/i, "FFmpeg"],
  ["ffprobe", ["-version"], /^ffprobe version/i, "ffprobe"]
];

let failed = false;
for (const [command, args, pattern, label] of checks) {
  try {
    const output = execFileSync(command, args, {encoding: "utf8", stdio: ["ignore", "pipe", "pipe"]});
    const firstLine = output.split(/\r?\n/)[0];
    const ok = pattern.test(firstLine);
    console.log(`${ok ? "✓" : "✗"} ${label}: ${firstLine}`);
    if (!ok) failed = true;
  } catch {
    console.log(`✗ ${label}: not found on PATH`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log("\nAll required command-line checks passed.");

