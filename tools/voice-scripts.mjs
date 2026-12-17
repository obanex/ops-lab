// Exports the narration for every video lesson, one file per lesson (voice-scripts/<lesson id>.txt) plus all.tsv.
// Each line is one recording: save it as audio/<lesson id>/<NN>.mp3, then list the lesson in audio/manifest.json
// with how many lines it has. Run from the netlab folder: node tools/voice-scripts.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import vm from 'node:vm';
const ctx = { window: {}, document: undefined, console };
ctx.window.window = ctx.window; vm.createContext(ctx);
const files = ['aplus-c1a.js', 'aplus-c1b.js', 'aplus-c1c.js', 'aplus-c2a.js', 'aplus-c2b.js', 'aplus-c2c.js', 'netplus-1.js', 'netplus-2.js', 'secplus-1.js', 'secplus-2.js', 'secplus-3.js', 'video.js'];
for (const f of files) vm.runInContext(`with (window) {${readFileSync(f, 'utf8')}}`, ctx);
const W = ctx.window, tracks = [['A+', W.OpsAPlusObj, { c1: 'Core 1', c2: 'Core 2' }], ['Network+', W.OpsNetPlusObj, { n1: 'Network+' }], ['Security+', W.OpsSecPlusObj, { s1: 'Security+' }]];
mkdirSync('voice-scripts', { recursive: true });
const all = ['lesson\tfile\ttext']; let n = 0, chars = 0;
for (const [, objs] of tracks) for (const o of objs) {
  const exam = o.id.split('-')[0], label = { c1: 'Core 1', c2: 'Core 2', n1: 'Network+', s1: 'Security+' }[exam];
  const no = o.id.split('-')[1]; const lines = W.OpsVideo.script({ ...o, no }, { label }).flatMap(s => s.lines);
  writeFileSync(`voice-scripts/${o.id}.txt`, lines.map((t, i) => `${String(i + 1).padStart(2, '0')}\t${t}`).join('\n') + '\n');
  lines.forEach((t, i) => { all.push(`${o.id}\taudio/${o.id}/${String(i + 1).padStart(2, '0')}.mp3\t${t}`); chars += t.length; }); n++;
}
writeFileSync('voice-scripts/all.tsv', all.join('\n') + '\n');
console.log(`${n} lessons, ${all.length - 1} lines, ${chars} characters`);
