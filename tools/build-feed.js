// Regenerate feed.xml from data/data.js:  node tools/build-feed.js
const fs=require('fs'),path=require('path');
global.window={};require(path.join(__dirname,'../data/data.js'));
const {E,QS}=window.PITAKA;
const SITE='https://xiaosuhu.github.io/AI-pitaka/';
const x=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const date=e=>e.added||e.d;
const items=E.slice().sort((a,b)=>date(a)<date(b)?1:-1).map(e=>{const [y,m='01',d='01']=e.d.split('-');
 return `  <item>
    <title>${x(e.t)}</title>
    <link>${SITE}#${e.id}</link>
    <guid isPermaLink="false">ai-pitaka-${e.id}</guid>
    <category>${x(QS[e.q].title)}</category>
    <pubDate>${new Date(Date.UTC(+y,+m-1,+d)).toUTCString()}</pubDate>
    <description>${x(e.who.join(', ')+': '+e.c+(e.ok?'':' [Unverified]'))}</description>
  </item>`}).join('\n');
fs.writeFileSync(path.join(__dirname,'../feed.xml'),`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>AI Pitaka</title>
  <link>${SITE}</link>
  <description>Sourced viewpoints on how AI is changing scientific research.</description>
  <language>en</language>
${items}
</channel>
</rss>
`);
console.log('feed.xml:',E.length,'items');
