const CHARS={
 d:{id:'dad',char:{age:36,fig:'boy',shape:'oval',hair:'messy',hairCol:'#3a2418',outfit:'hoodie',top:'#d9822b',pants:'#3a4660',shoe:'#e8e4da',acc:'stubble'}},
 l:{id:'luna',char:{age:6,fig:'girl',shape:'round',hair:'pony',hairCol:'#7a4a24',outfit:'dress',top:'#f2a0c0',pants:'#f2a0c0',shoe:'#fff',acc:'freckles'}},
 t:{id:'theo',char:{age:46,fig:'slim',shape:'oval',hair:'messy',hairCol:'#d6d6d6',outfit:'coat',top:'#2f5a7a',pants:'#33384a',shoe:'#2a2a2a',acc:'glasses+beard'}},
 n:{id:'nb',char:{age:52,fig:'chubby',shape:'wide',hair:'balding',hairCol:'#8a8a8a',outfit:'sweater',top:'#7a9a6a',pants:'#4a4a52',shoe:'#3a2a20',acc:'mustache'}},
 m:{id:'nb2',char:{age:30,fig:'girl',shape:'egg',hair:'bob',hairCol:'#2a1a14',outfit:'cardigan',top:'#c85a6a',pants:'#3a3a4a',shoe:'#2a2a2a'}},
 s:{id:'sci',char:{age:58,fig:'slim',shape:'chin',hair:'beret',hairCol:'#222',outfit:'labcoat',top:'#f2f0ea',pants:'#44444c',shoe:'#2a2a2a',acc:'glasses+mustache'}},
 p:{id:'chef',char:'шеф_луи'},
 f:{id:'prof',char:'профессор'},
 k:{id:'kid',char:{age:9,fig:'boy',shape:'round',hair:'messy',hairCol:'#2a1a14',outfit:'tee',top:'#4a8ad0',pants:'#3a4660',shoe:'#fff'}},
 j:{id:'kid2',char:{age:8,fig:'girl',shape:'round',hair:'braids',hairCol:'#3a2418',outfit:'hoodie',top:'#6ac08a',pants:'#3a4660',shoe:'#fff'}},
 e:{id:'doc',char:{age:45,fig:'girl',shape:'oval',hair:'bun2',hairCol:'#5a3a2a',outfit:'labcoat',top:'#f2f0ea',pants:'#44444c',shoe:'#2a2a2a'}},
};
const R=(set,plan,who,mood,g,x={})=>({set,plan,who,mood,g,...x});
const ROWS=[];const P=(...a)=>ROWS.push(R(...a));
const Q=(who,txt)=>({q:[who,txt]});
// 0-28 hook & the stop
P('parkSunset','W','dl','wow','point',{title:'THE SUN NEVER SETS',fx:[[0.3,'godRays']]});
P('road','W','d','wow','idle',{mv:'walk'});
P('rooftopNight','C','d','wow','think',{th:['d','ONE SINGLE NIGHT']});
P('x','I','',null,null,{insert:{type:'note',lines:['6:40 PM','THE LAST SUNSET']}});
P('parkSunset','M','dl','joy','idle',{fg:1});
P('parkSunset','C','l','joy','idle',{tag:['l','LUNA · 6']});
P('parkSunset','X','l','laugh','idle',{zz:2.4});
P('parkSunset','W','dl','joy','idle',{fx:[[.2,'godRays']]});
P('parkSunset','M','dl','joy','idle',{pose:{l:'sit'},...Q('l','Dad,')});
P('parkSunset','C','l','wow','talk',{...Q('l','Where does the sun sleep?')});
P('parkSunset','M','dl','smug','think',{th:['d','The earth spins. The sun just feels like it moves.']});
P('parkSunset','W','dl','shock','handsFace',{tag:['d','NOT MOVING'],fx:[[1.5,'exclaim',{target:'dad'}]]});
P('parkSunset','M','d','worry','phone',{});
P('x','I','',null,null,{insert:{type:'phone',mode:'chat',title:'CLOCK',msgs:[[.2,'6:40','them'],[1.0,'7:00','them'],[1.9,'8:00','them'],[2.8,'SAME SKY','me']]}});
P('parkSunset','C','dl','sad','idle',{pose:{d:'sit'},mood2:{l:'sleepy'},fx:[[.6,'zzz',{target:'luna'}]]});
P('suburbs','W','nm','shock','point',{});
P('streetDay','W','dnm','shock','idle',{crowd:{x:[-6,6],z:[6,12],n:22,blurFar:8}});
P('x','I','',null,null,{insert:{type:'tv',title:'EARTH IS SLOWING DOWN',ticker:'BREAKING: NOBODY KNOWS WHY',channel:'NEWS 6',live:true}});
P('moon','W','',null,null,{fx:[[.3,'slowmo']]});
P('scienceLab','M','fe','angry','point',{});
P('x','I','',null,null,{insert:{type:'timeline',from:'1 DAY',marks:[[.5,'24 HOURS','#3a8af0']],span:[0,.5],spanLabel:'EARTH SPINS ONCE'}});
P('x','I','',null,null,{insert:{type:'counter',from:24,to:60,label:'HOURS IN A DAY',dur:2.8}});
P('moon','C','',null,null,{fx:[[.6,'freeze']]});
P('desert','W','','','',{tag2:['BURNING SIDE',[-3,1.6,10]],fx:[[0,'fire']]});
P('scienceLab','M','f','smug','point',{tag:['f','TIDALLY LOCKED']});
P('spaceStation','W','',null,null,{title:'RED DWARF WORLDS'});
P('x','I','',null,null,{insert:{type:'map',dots:50,label:'ONE SIDE BURNING · ONE SIDE FROZEN'}});
P('mountains','W','',null,null,{fx:[[.2,'godRays']],tag2:['RING OF TWILIGHT',[0,2.6,12]]});
P('parkSunset','M','dl','wow','cheer',{title:'THE SUN NEVER SETS'});
// 29-46 chaos & body clock
P('beach','M','dl','joy','cheer',{fx:[[.5,'sparkles',{target:'dad'}]]});
P('x','I','',null,null,{insert:{type:'counter',from:24,to:168,label:'HOURS IN ONE DAY',dur:3.5}});
P('office','M','n','worry','shrug',{tag:['n','WHEN DO WE OPEN?'],fx:[[.8,'question',{target:'nb'}]]});
P('classroom','M','jk','worry','shrug',{fx:[[.8,'question']]});
P('restaurant','M','p','joy','cheer',{});
P('restaurant','W','pn','joy','point',{neon:['p','WHENEVER','#ffd24a']});
P('bedroom','M','d','tired','idle',{pose:{d:'sit'},fx:[[.6,'dizzy',{target:'dad'}]]});
P('bedroom','C','d','worry','think',{th:['d','WHAT TIME IS IT?']});
P('scienceLab','C','f','smug','point',{tag:['f','TINY BRAIN CLOCK']});
P('kitchen','M','d','tired','coffee',{fx:[[1.5,'dizzy',{target:'dad'}]]});
P('basement','W','s','calm','idle',{title:'1962'});
P('basement','M','s','smug','book',{tag:['s','FRANCE · A CAVE']});
P('basement','C','s','joy','idle',{});
P('x','I','',null,null,{insert:{type:'counter',from:0,to:63,label:'DAYS UNDERGROUND',dur:2.4}});
P('x','I','',null,null,{insert:{type:'timeline',from:'HE THOUGHT',marks:[[.34,'34 DAYS','#3a8af0'],[.63,'63 DAYS','#e5262d']],span:[.34,.63],spanLabel:'29 LOST'}});
P('basement','C','s','shock','handsFace',{fx:[[.5,'exclaim',{target:'sci'}]]});
P('basement','M','s','sleepy','idle',{pose:{s:'sit'},fx:[[.8,'zzz',{target:'sci'}]]});
P('bedroom','C','d','worry','phone',{fx:[[.8,'question',{target:'dad'}]]});
// 47-62 north & breakdown
P('snowStreet','W','','','',{tag2:['ANTARCTICA',[0,2.4,10]],fx:[[0,'snowfall']]});
P('scienceLab','M','e','tired','idle',{});
P('bedroom','M','m','tired','idle',{pose:{m:'sit'}});
P('harbor','W','nm','joy','cheer',{tag:['n','NORTHERN NORWAY']});
P('harbor','M','n','smug','point',{});
P('x','I','',null,null,{insert:{type:'note',lines:['NO CLOCKS','NO HOURS'],cross:false}});
P('bedroom','C','d','sad','idle',{fx:[[.6,'gloom',{target:'dad'}]]});
P('livingRoom','M','d','tired','idle',{pose:{d:'floor'},fx:[[1.0,'dizzy',{target:'dad'}]]});
P('livingRoom','M','d','shock','idle',{reacts:[[1.0,'jump']],fx:[[1.0,'exclaim',{target:'dad'}]]});
P('hospitalRoom','M','e','calm','point',{});
P('x','I','',null,null,{insert:{type:'note',lines:['MEAL','WALK','SONG']}});
P('bedroom','M','dl','joy','idle',{});
P('bedroom','M','dl','joy','book',{pose:{l:'sit'}});
P('bedroom','C','d','wink','talk',{tag:['d','BWOOOOM!']});
P('bedroom','C','l','angry','talk',{...Q('l',"that isn't what the sun does.")});
P('bedroom','M','dl','smug','point',{});
// 63-78 world changes
P('moon','W','',null,null,{});
P('farm','W','','','',{});
P('x','I','',null,null,{insert:{type:'timeline',from:'WEEK 1',marks:[[.25,'WEEK 4'],[.55,'WEEK 9'],[.95,'MONTH 3','#e5262d']],span:[0,.95],spanLabel:'THE SUN CREEPS'}});
P('desert','W','','','',{fx:[[.4,'shake']]});
P('desert','M','n','tired','wipe',{fx:[[.5,'sweat',{target:'nb'}]]});
P('harbor','W','','','',{fx:[[0,'rain'],[1.3,'lightning']]});
P('snowStreet','W','','','',{fx:[[0,'snowfall']]});
P('snowStreet','M','n','fear','crossed',{reacts:[[.3,'tremble']]});
P('snowStreet','X','','','',{fx:[[0,'snowfall']],tag2:['AIR → SNOW',[0,2,8]]});
P('mountains','W','','','',{fx:[[.3,'speedLines']]});
P('x','I','',null,null,{insert:{type:'map',dots:30,label:'ONE NARROW BAND'}});
P('road','W','','','',{tag2:['FURNACE',[-4,3,8]]});
P('parkSunset','W','','','',{title:'THE TERMINATOR',fx:[[.2,'godRays']]});
P('parkSunset','X','','','',{});
P('road','W','nm','worry','idle',{crowd:{x:[-6,6],z:[6,12],n:30,blurFar:8},fx:[[.3,'dustRun']]});
P('road','W','','','',{crowd:{x:[-8,8],z:[5.5,14],n:46,blurFar:9}});
// 79-98 migration, Theo, camp
P('x','I','',null,null,{insert:{type:'map',dots:90,label:'BILLIONS MOVING TOWARD THE LINE'}});
P('bedroom','M','dl','calm','idle',{});
P('road','M','dl','joy','talk',{mv:'walk'});
P('x','I','',null,null,{insert:{type:'phone',mode:'call',title:'THEO',caller:'THEO'}});
P('scienceLab','M','t','joy','cheer',{fx:[[.8,'bulb',{target:'theo'}]]});
P('rooftopNight','M','kj','joy','point',{pose:{k:'lie',j:'lie'},fx:[[1.2,'sparkles']]});
P('garage','M','t','smug','point',{tag:['t','GERTRUDE']});
P('livingRoom','M','d','sad','phone',{});
P('x','I','',null,null,{insert:{type:'phone',mode:'call',title:'THEO',caller:'THEO — OBSERVATORY'}});
P('mountains','C','d','laugh','talk',{reacts:[[.6,'laughShake']]});
P('snowStreet','C','t','worry','idle',{});
P('mountains','M','t','smug','point',{});
P('x','I','',null,null,{insert:{type:'note',lines:['REMEMBER','GERTRUDE']}});
P('x','I','',null,null,{insert:{type:'phone',mode:'chat',title:'COMMENTS',msgs:[[.3,'Stay in the light!','them'],[1.4,'Dark side. Obviously.','them'],[2.4,'Both?','them'],[3.4,'Drop it below','me']]}});
P('x','I','',null,null,{insert:{type:'tv',title:'DROP YOUR ANSWER BELOW',ticker:'BEST COMMENT IS PINNED NEXT WEEK',channel:'COMMENTS',live:false}});
P('farm','W','nm','tired','idle',{crowd:{x:[-6,6],z:[7,13],n:34,blurFar:9}});
P('suburbs','W','','','',{crowd:{x:[-7,7],z:[6,13],n:40,blurFar:9}});
P('forest','M','nm','angry','punch',{fx:[[.8,'impactStar']]});
P('parkSunset','W','','','',{fx:[[.2,'godRays']]});
P('parkSunset','X','','','',{});
// 99-121 the star question
P('farm','M','d','joy','fists',{});
P('farm','M','dl','joy','idle',{pose:{l:'floor'}});
P('parkSunset','W','dl','calm','idle',{});
P('parkSunset','W','dl','calm','idle',{mv:'walk'});
P('parkSunset','C','l','worry','idle',{});
P('road','M','dl','calm','idle',{mv:'walk'});
P('parkSunset','C','l','sad','idle',{...Q('l',"Dad, what's a star?")});
P('parkSunset','M','dl','shock','handsFace',{...Q('d','What do you mean?')});
P('schoolYard','M','kjl','worry','talk',{});
P('parkSunset','C','l','sad','shrug',{...Q('l','Have I ever seen one?')});
P('parkSunset','C','d','sad','idle',{fx:[[.5,'gloom',{target:'dad'}]]});
P('road','W','','','',{});
P('rooftopNight','W','','','',{title:'THEY ALWAYS WERE',fx:[[.3,'sparkles']]});
P('parkSunset','W','','','',{fx:[[.3,'flash']]});
P('rooftopNight','M','dl','sad','idle',{});
P('playground','W','kj','sad','idle',{crowd:{x:[-5,5],z:[6,10],n:14,blurFar:8}});
P('classroom','M','jk','calm','book',{});
P('parkSunset','C','d','worry','think',{th:['d','THEO']});
P('bedroom','M','d','worry','idle',{});
P('bedroom','M','dl','joy','cheer',{});
P('suburbs','M','dn','calm','point',{});
P('road','W','dl','worry','idle',{mv:'walkaway'});
P('road','W','dl','calm','idle',{mv:'walk'});
// 122-148 the trek and the stars
P('road','W','dl','calm','idle',{mv:'walk'});
P('parkSunset','M','dl','calm','idle',{mv:'walk'});
P('road','W','dl','calm','idle',{mv:'walk',tag2:['A LONG THIN GHOST',[2,0,6]]});
P('forest','M','dl','worry','idle',{mv:'walk'});
P('snowStreet','M','dl','tired','idle',{mv:'walk',fx:[[0,'snowfall']]});
P('suburbs','W','','','',{tag2:['ABANDONED',[0,2.4,8]]});
P('diningEvening','X','','','',{});
P('snowStreet','C','l','worry','idle',{...Q('l','Is it going to get dark?')});
P('snowStreet','M','dl','calm','idle',{...Q('d',"I'll be right here.")});
P('mountains','W','dl','tired','idle',{mv:'walk',title:'DAY 9'});
P('mountains','C','dl','worry','idle',{fx:[[0,'snowfall']]});
P('mountains','C','d','wow','idle',{facing:[[0,-1]]});
P('parkSunset','W','','','',{fx:[[.3,'godRays']]});
P('parkSunset','M','','','',{fx:[[.3,'godRays']]});
P('mountains','W','','','',{});
P('parkSunset','W','','','',{fx:[[.3,'godRays']]});
P('parkSunset','X','','','',{fx:[[.3,'sparkles']]});
P('parkSunset','C','l','wow','idle',{...Q('l','Dad, is that...')});
P('parkSunset','M','dl','laugh','hug',{fx:[[.8,'tears',{target:'dad'}]]});
P('parkSunset','W','dl','love','idle',{});
P('rooftopNight','C','l','wow','idle',{});
P('rooftopNight','C','l','wow','idle',{...Q('l','Oh.')});
P('rooftopNight','W','dl','wow','point',{fx:[[.3,'sparkles']]});
P('x','I','',null,null,{insert:{type:'counter',from:0,to:3000,label:'STARS',dur:2.6}});
P('rooftopNight','W','dl','wow','point',{fx:[[.3,'sparkles']]});
P('rooftopNight','C','l','wow','talk',{...Q('l','What are they?')});
P('rooftopNight','M','dl','shock','idle',{facing:[[.2,-1]],fx:[[.4,'exclaim',{target:'dad'}]]});
// 149-170 Theo & telescope
P('snowStreet','W','t','calm','idle',{mv:'walk'});
P('snowStreet','M','t','joy','idle',{});
P('snowStreet','M','t','smug','talk',{...Q('t','You took your time.')});
P('snowStreet','M','dt','love','hug',{});
P('snowStreet','C','t','tired','idle',{});
P('snowStreet','C','t','joy','talk',{...Q('t',"I'd keep a place for you.")});
P('forest','W','dlt','joy','idle',{});
P('mountains','W','t','smug','point',{tag:['t','GERTRUDE']});
P('mountains','M','tl','joy','point',{});
P('x','I','',null,null,{insert:{type:'note',lines:["THAT'S","SATURN"]}});
P('mountains','C','l','wow','idle',{});
P('mountains','C','l','joy','talk',{fx:[[.6,'sparkles',{target:'luna'}]],...Q('l',"it's real.")});
P('mountains','M','tl','joy','talk',{...Q('t','The whole time.')});
P('forest','W','dlt','joy','idle',{pose:{d:'sit',t:'sit'}});
P('forest','M','dt','joy','coffee',{fx:[[1.0,'sparkles']]});
P('forest','M','tl','sleepy','idle',{pose:{t:'sit',l:'sit'},fx:[[.8,'zzz',{target:'luna'}]]});
P('forest','C','l','sleepy','idle',{fx:[[.4,'zzz',{target:'luna'}]]});
P('rooftopNight','W','dt','calm','idle',{pose:{d:'sit',t:'sit'}});
P('mountains','M','dt','worry','talk',{...Q('t','You know what the real problem is?')});
P('mountains','C','t','calm','talk',{});
P('mountains','C','t','joy','talk',{});
P('mountains','M','d','calm','think',{});
// 171-189 finale
P('road','W','','','',{});
P('parkSunset','W','n','calm','point',{});
P('x','I','',null,null,{insert:{type:'counter',from:0,to:5,label:'MILES A DAY',dur:2}});
P('scienceLab','M','fe','joy','cheer',{fx:[[.5,'bulb']]});
P('road','W','','','',{crowd:{x:[-7,7],z:[6,13],n:36,blurFar:9},fx:[[.4,'dustRun']]});
P('x','I','',null,null,{insert:{type:'map',dots:40,label:'THE WALKING CITY'}});
P('parkSunset','W','','','',{fx:[[.3,'godRays']]});
P('road','M','nm','joy','idle',{crowd:{x:[-6,6],z:[6,12],n:26,blurFar:8}});
P('parkSunset','W','','','',{});
P('playground','C','l','joy','point',{});
P('rooftopNight','M','nm','wow','point',{});
P('parkSunset','C','d','joy','idle',{});
P('parkSunset','C','d','sad','idle',{});
P('parkSunset','W','','','',{});
P('rooftopNight','C','d','sad','idle',{fx:[[.5,'gloom',{target:'dad'}]]});
P('rooftopNight','W','dlt','joy','point',{});
P('rooftopNight','M','dl','love','hug',{fx:[[.6,'hearts',{target:'luna'}]]});
P('parkSunset','C','d','calm','idle',{title:'THE LIGHT?'});
P('rooftopNight','W','dl','wow','point',{title:'OR THE DARK?',fx:[[.5,'sparkles']]});

const CH=CHARS;
const POS={1:[0],2:[-1.2,.5],3:[-1.8,0,1.8],4:[-2.3,-.8,.8,2.3]};
const WALK={walk:{from:-3.4,to:2.6},walkaway:{from:-1,to:3.4}};
function build(k,r,d,ctx){
 const sh={set:r.set==='x'?'hallway':r.set};
 const who=[...(r.who||'')];
 const first=k===0;
 let cm;
 const mvs=['push','pull','panR','push','track','panL','push','pull'];
 const mv=mvs[k%mvs.length];
 if(r.plan==='I'){delete sh.set;sh.insert=r.insert;sh.camera={move:'hold'};}
 else{
  if(r.plan==='C'&&who.length){cm={zoom:[1.8,2.15],follow:CH[who[0]].id,bgBlur:3};}
  else if(r.plan==='X'){cm=who.length?{zoom:[2.3,2.7],follow:CH[who[0]].id,bgBlur:3}:{zoom:[1.5,1.95],focus:[960,540]};}
  else if(r.plan==='M'){cm={move:(k%3===0?'push':k%3===1?'track':'pull')};if(who.length)cm.follow=CH[who[0]].id;}
  else cm={move:mv};
  sh.camera=cm;
 }
 if(r.plan!=='I'){
  const xs=POS[Math.max(1,who.length)]||POS[4];
  const w=r.mv&&WALK[r.mv];
  sh.actors=who.map((c,i)=>{const o=CH[c];
   const a={id:o.id,char:o.char,at:[(w&&i===0?w.from:xs[i]),5.4+(i%2)*.25]};
   if(w){const x0=(w.from)+(i*.9*(w.to>w.from?-1:1));a.at=[x0,5.4+(i%2)*.3];a.moves=[{t0:0,t1:d,to:[w.to+(i*.9*(w.to>w.from?-1:1)),5.4+(i%2)*.3]}];a.autoFace=true;}
   if(r.mood){a.moods=[[0,(r.mood2&&r.mood2[c])||r.mood]];}
   if(r.g&&i<2)a.gestures=[[.2,r.g]];
   if(r.pose&&r.pose[c])a.pose=r.pose[c];
   if(r.facing&&i===0)a.facing=r.facing;
   if(r.reacts&&i===0)a.reacts=r.reacts;
   return a;});
  if(r.crowd)sh.crowd=r.crowd;
  if(r.fg)sh.fgHeads=[[-3,2.4],[2.4,2.6,true]],sh.fgBlur=12;
 }
 const fx=[...(r.fx||[])];if(fx.length)sh.fx=fx;
 const texts=[];
 if(r.q){const [c,q]=r.q;const [a,b]=ctx.quote(q);texts.push([a,Math.min(d,b),'bubble',q,{actor:CH[c].id}]);
  const A=(sh.actors||[]).find(x=>x.id===CH[c].id);if(A){A.talk=[[a,Math.min(d,b)]];}}
 if(r.th){texts.push([.3,Math.min(d,3),'thought',r.th[1],{actor:CH[r.th[0]].id}]);}
 if(r.tag){texts.push([.4,Math.min(d,3.2),'tag',r.tag[1],{actor:CH[r.tag[0]].id,dx:110,dy:-90}]);}
 if(r.tag2){texts.push([.3,Math.min(d,3),'tag',r.tag2[0],r.tag2[1]?{at:r.tag2[1],dx:110,dy:-90}:{xy:[960,400]}]);}
 if(r.neon){texts.push([.3,d,'neon',r.neon[1],{actor:CH[r.neon[0]].id,color:r.neon[2]}]);}
 if(r.title)texts.push([.2,Math.min(d,3),'title',r.title,{y:200,color:'#ffd24a'}]);
 if(texts.length)sh.texts=texts;
 return sh;}
module.exports={CHARS,ROWS,build};
