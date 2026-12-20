import {readFile, writeFile} from "node:fs/promises";

const source = "/Users/neeraj/.codex/visualizations/2026/10/19/01a15529-ed39-7523-ad13-0dda7aa53787/production-rag-remotion/public/captions/captions.json";
const target = new URL("./production-rag-day8.en.srt", import.meta.url);
const words = JSON.parse(await readFile(source, "utf8"));
words.push({
  text: "Follow for Day nine.",
  startMs: 82170,
  endMs: 83380,
});

const cues = [];
let active = [];

const flush = () => {
  if (active.length > 0) {
    cues.push(active);
    active = [];
  }
};

for (const word of words) {
  const previous = active.at(-1);
  const gap = previous ? word.startMs - previous.endMs : 0;
  const duration = active.length > 0 ? word.endMs - active[0].startMs : 0;

  if (active.length > 0 && (gap > 650 || active.length >= 7 || duration > 3300)) {
    flush();
  }

  active.push(word);

  if (/[.!?]$/.test(word.text) && active.length >= 3) {
    flush();
  }
}
flush();

const timestamp = (milliseconds) => {
  const hours = Math.floor(milliseconds / 3600000);
  const minutes = Math.floor((milliseconds % 3600000) / 60000);
  const seconds = Math.floor((milliseconds % 60000) / 1000);
  const millis = Math.round(milliseconds % 1000);
  return [hours, minutes, seconds]
    .map((part) => String(part).padStart(2, "0"))
    .join(":") + `,${String(millis).padStart(3, "0")}`;
};

const output = cues.map((cue, index) => {
  const first = cue[0];
  const last = cue.at(-1);
  const text = cue.map((word) => word.text).join(" ");
  return `${index + 1}\n${timestamp(first.startMs)} --> ${timestamp(last.endMs)}\n${text}`;
}).join("\n\n") + "\n";

await writeFile(target, output, "utf8");
console.log(`Wrote ${cues.length} cues to ${target.pathname}`);
