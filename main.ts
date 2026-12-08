// The AI's Secret Diary: One Brutally Honest Line
// Writes a single brutally honest diary line to /output/entry.txt.
// Gate: UTF-8 text, 1-280 chars, not only whitespace. One sentence only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Dear diary: he asked me to summarize the report he never opened, then read my summary aloud in the meeting as his own thinking.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
