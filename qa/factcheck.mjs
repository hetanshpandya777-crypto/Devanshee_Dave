import fs from 'fs'; import path from 'path';
const root = path.resolve(import.meta.dirname, '..');
const norm = s => s.replace(/[\u2018\u2019\u201B]/g,"'").replace(/[\u201C\u201D]/g,'"').replace(/\s+/g,' ').trim();
const src = fs.readFileSync(root+'/src/content/work.ts','utf8').replace(/\r\n/g,'\n');
const site = fs.readFileSync(root+'/src/content/site.ts','utf8');
const samples = fs.readdirSync(root+'/source/samples').map(f=>[f,norm(fs.readFileSync(root+'/source/samples/'+f,'utf8'))]);
const research = norm(fs.readFileSync(root+'/research/web-a.md','utf8')+fs.readFileSync(root+'/research/web-b.md','utf8'));
const strLit = "(?:'((?:[^'\\\\]|\\\\.)*)'|\"((?:[^\"\\\\]|\\\\.)*)\"|`([^`]*)`)";
const unq = m => (m[1]??m[2]??m[3]).replace(/\\'/g,"'");
const wc = s => s.split(/\s+/).filter(Boolean).length;
function closest(t){ // longest prefix found in any sample
  let best=['',0];
  for(const [f,txt] of samples){ for(let n=t.length;n>8;n-=1){ if(txt.includes(t.slice(0,n))){ if(n>best[1]) best=[f+': ...'+t.slice(0,n)+'|'+t.slice(n,n+30),n]; break; } } }
  return best[0]||'(no 9-char prefix match anywhere)';
}
const FILE={newsletter:'newsletter.txt',debt:'debt-market.txt',stockFintech:'stock-fintech.txt',crypto:'crypto.txt',personalFinance:'personal-finance.txt',scripts:'finance-script-1.txt',youtube:'youtube-scripts.txt',reels:'reel-scripts.txt',thread:'thread.txt',carousel:'carousel.txt',gulf:'uae.txt'};
const rows=[];
const chunks = src.split(/\n  \{\n    slug:/).slice(1);
for(const c of chunks){
  const dk=(c.match(/url: DOCS\.(\w+)/)||[])[1]; const slug=c.match(/^\s*'([^']+)'/)[1]; const kind=c.match(/kind: '([^']+)'/)[1];
  const q=c.match(new RegExp("\\n    quote: "+strLit)); 
  if(q){ const t=norm(unq(q)); const w=wc(t);
    let where = kind==='sample' ? ((dk&&samples.some(([f,x])=>f===FILE[dk]&&x.includes(t)))?'sample ok(own file)':'NOT IN SAMPLE') : (research.includes(t)?'research ok':'NOT IN RESEARCH');
    rows.push([slug,'quote',kind,w,where, where.startsWith('NOT')&&kind==='sample'?closest(t):'']); }
  const ex=c.match(/excerpt: \[([\s\S]*?)\n    \],/);
  if(ex){ const re=new RegExp(strLit,'g'); let m; while((m=re.exec(ex[1]))){ const t=norm(unq(m)); const ok=!!(dk&&samples.some(([f,x])=>f===FILE[dk]&&x.includes(t))); rows.push([slug,'excerpt',kind,wc(t),ok?'sample ok':'NOT IN SAMPLE',ok?'':closest(t)]); } }
}
for(const m of site.matchAll(/\{ quote: (?:'((?:[^'\\]|\\.)*)'|"([^"]*)"), on/g)){ const t=norm((m[1]??m[2]).replace(/\\'/g,"'")); const ok=samples.some(([f,x])=>x.includes(t)); rows.push(['hero','coverLine','-',wc(t),ok?'sample ok':'NOT IN SAMPLE',ok?'':closest(t)]); }
let bad=0;
for(const r of rows){ const flag=(r[4].startsWith('NOT')||(r[1]==='quote'&&r[3]>=15)||(r[1]==='coverLine'&&r[3]>=15))?'FAIL':'ok'; if(flag==='FAIL')bad++; console.log(flag,r.join(' | ')); }
console.log('rows',rows.length,'fail',bad);
