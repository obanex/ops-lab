// Generates video-lesson narration in your cloned voice through a VoiceStudio backend (its OpenAI-compatible
// /v1/audio/speech endpoint), then compresses each line to AAC (.m4a) with macOS afconvert and updates audio/manifest.json.
// Run from the netlab folder after `node tools/voice-scripts.mjs`:
//   VS_URL=http://gpu-box:3900 VS_KEY=... VS_VOICE="<your voice name>" node tools/voice-generate.mjs [lesson id ...]
// With no lesson ids it does every lesson. Finished lines are skipped, so you can stop and rerun at any time.
import { readFileSync, writeFileSync, existsSync, mkdirSync, unlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const { VS_URL, VS_KEY, VS_VOICE, VS_MODEL = 'tts-1' } = process.env;
if (!VS_URL || !VS_VOICE) { console.error('Set VS_URL and VS_VOICE (and VS_KEY if the backend has an API key).'); process.exit(1); }
const only = new Set(process.argv.slice(2));
const rows = readFileSync('voice-scripts/all.tsv', 'utf8').trim().split('\n').slice(1).map(l => l.split('\t')).filter(([id]) => !only.size || only.has(id));
const manifest = existsSync('audio/manifest.json') ? JSON.parse(readFileSync('audio/manifest.json', 'utf8')) : {};
manifest._ext = 'm4a';
const byLesson = {}; for (const r of rows) (byLesson[r[0]] ||= []).push(r);
let made = 0, failed = 0;
for (const [id, lines] of Object.entries(byLesson)) {
  mkdirSync(`audio/${id}`, { recursive: true });
  for (const [, file, text] of lines) {
    const out = file.replace(/\.mp3$/, '.m4a'), wav = out.replace(/\.m4a$/, '.wav');
    if (existsSync(out)) continue;
    try {
      const res = await fetch(`${VS_URL.replace(/\/$/, '')}/v1/audio/speech`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(VS_KEY ? { Authorization: `Bearer ${VS_KEY}` } : {}) }, body: JSON.stringify({ model: VS_MODEL, voice: VS_VOICE, input: text, response_format: 'wav' }) });
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
      writeFileSync(wav, Buffer.from(await res.arrayBuffer()));
      execFileSync('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '64000', wav, out]); unlinkSync(wav);
      made++; process.stdout.write(`\r${id} ${out.split('/').pop()}  (${made} made)   `);
    } catch (e) { failed++; console.error(`\n${out}: ${e.message}`); if (failed > 5 && !made) process.exit(1); }
  }
  if (lines.every(([, f]) => existsSync(f.replace(/\.mp3$/, '.m4a')))) manifest[id] = lines.length;
  writeFileSync('audio/manifest.json', JSON.stringify(manifest, null, 1) + '\n');
}
console.log(`\nDone: ${made} lines made, ${failed} failed. Lessons voiced: ${Object.keys(manifest).filter(k => k !== '_ext').length}.`);
