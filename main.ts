import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EXCUSE_LINE =
  "The feature isn't so much late as it finally told the truth about itself in code review; I could have shipped the version that lies, but I didn't want you meeting it in production first. It's on staging now, and I'd rather explain this once than page you Saturday.\n";

function writeEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), EXCUSE_LINE, 'utf8');
}

writeEntry(process.env.MAKEFUN_OUTPUT_DIR || '/output');
