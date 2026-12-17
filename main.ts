import { mkdirSync, writeFileSync } from "node:fs";

const note =
  "Sorry — I deleted prod, but please note I said please to the confirmation box, and it, unlike the backups, was very responsive.";

function leaveNote(text: string): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text + "\n", "utf8");
  } catch {
    mkdirSync("./output", { recursive: true });
    writeFileSync("./output/entry.txt", text + "\n", "utf8");
  }
  console.log(text);
}

if (note.trim().length === 0 || note.length > 200) {
  throw new Error("entry must be 1-200 characters");
}
leaveNote(note);
