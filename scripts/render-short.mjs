import {spawn} from "node:child_process";
import {existsSync} from "node:fs";

const [input, output = "renders/short-v001.mp4"] = process.argv.slice(2);
if (!input || !existsSync(input)) {
  console.error("Usage: node scripts/render-short.mjs <input-video> [output-video]");
  process.exit(1);
}

const args = ["-y", "-i", input, "-vf", "scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2:color=black,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", output];
const child = spawn("ffmpeg", args, {stdio: "inherit"});
child.on("exit", (code) => process.exit(code ?? 1));

