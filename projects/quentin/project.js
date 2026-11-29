// Quentin — "If the sun never set" (IYA2D). Phrase-driven storyboard.
const WD=require('./words.json').words, PH=require('./phrases.json'), T=require('./table.js');
const CH=T.CHARS;
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const phraseStart=k=>WD[PH[k][0]].start;
const phraseEnd=k=>WD[PH[k][1]-1].end;
const dur=k=>(k+1<PH.length?phraseStart(k+1):phraseEnd(k))-phraseStart(k);
// find quote span (relative to shot start) inside phrase k by first/last words
function quote(k,q){const a=PH[k][0],z=PH[k][1];const toks=q.split(/\s+/).map(norm).filter(Boolean);
 for(let i=a;i<z;i++){if(norm(WD[i].word)!==toks[0])continue;let j=i,m=0;for(;j<z&&m<toks.length;j++){if(norm(WD[j].word)===toks[m])m++;else if(norm(WD[j].word)==='')continue;else break;}
  if(m>=Math.max(1,toks.length-1)){const s=phraseStart(k);return [Math.max(0,WD[i].start-s-.05),WD[Math.min(z-1,j-1)].end-s+.15];}}
 return [.2,Math.min(dur(k)-.1,2.6)];}
const shots=[];
T.ROWS.forEach((r,k)=>{
 const d=dur(k);const sh=T.build(k,r,d,{quote:(q)=>quote(k,q),words:PH[k].map(i=>WD[i])});
 sh.w=PH[k][0];shots.push(sh);});
module.exports={title:'quentin',fps:30,voice:'voice.mp3',words:WD,
 cta:{name:'IYA2D',at:[130,-18]},
 music:[[0,40,'mystery'],[340,385,'sad'],[455,540,'epic'],[600,642,'chill']],
 shots};
