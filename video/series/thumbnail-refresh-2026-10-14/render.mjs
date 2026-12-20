import fs from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const round = Number(process.argv[2] || 1);
const out = path.join(__dirname, `round-${round}`);
const bg = '#F4F1E9', ink = '#17191F', blue = '#265DEB', yellow = '#FFE358', muted = '#6C6A66';
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function text(s,x,y,size=44,fill=ink,weight=700,family='Arial') { return `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${fill}">${esc(s)}</text>`; }
function rect(x,y,w,h,fill,stroke='none',r=0,sw=3) {return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;}
function line(x1,y1,x2,y2,c=ink,w=5) {return `<path d="M ${x1} ${y1} L ${x2} ${y2}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;}
function arrow(x1,y1,x2,y2,c=ink,w=7){ const a=Math.atan2(y2-y1,x2-x1),d=23;return line(x1,y1,x2,y2,c,w)+line(x2,y2,x2-d*Math.cos(a-.6),y2-d*Math.sin(a-.6),c,w)+line(x2,y2,x2-d*Math.cos(a+.6),y2-d*Math.sin(a+.6),c,w);}
function note(s,x,y,size=42,c=blue) { return text(s,x,y,size,c,400,'Noteworthy'); }
function base(day,topic,head,art){
 const guide = round===1 ? Array.from({length:14},(_,i)=>line(0,660+i*72,1080,660+i*72,'#DAD8D0',1)).join(''):'';
 const header = text('AI ENGINEERING',78,131,30,ink,700,'Arial')+text(`DAY ${day}`,833,131,30,ink,700,'Arial');
 const h = head.map((s,i)=>text(s,76,(round>=4?415:342)+i*130,day===3?92:round>1?124:110,ink,900,'Arial Black')).join('');
 const topicSize = round>1?58:45;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="2160" height="3840" viewBox="0 0 1080 1920">${rect(0,0,1080,1920,bg)}${guide}${header}${line(78,173,1002,173,ink,2)}${h}${rect(76,round>=4?603:529,topic.length*(round>=4?36:round>1?34:27)+(round>=4?64:46),90,yellow)}${text(topic,99,round>=4?668:594,topicSize,ink,700,'Arial')}<g>${art}</g>${round===1?line(78,1730,1002,1730,ink,2)+text('ONE CONCEPT. CLEARLY EXPLAINED.',78,1787,28,muted,700,'Arial'):''}</svg>`;
}
function pair(x,y,label,c){return rect(x,y,130,114,c,'none',8)+text(label,x+24,y+75,45,c===ink?'#FFFFFF':ink,700,'Arial');}
function day1(){
 if(round>1){
  let art=text('REDO',78,800,68,ink);
  for(let i=0;i<4;i++) art+=rect(78+i*222,852,188,170,'#D9D6CD','none',9)+text('K/V',105+i*222,962,62,ink);
  art+=`<path d="M 839 1055 C 875 1180, 125 1180, 148 1055" fill="none" stroke="${ink}" stroke-width="10" stroke-linecap="round"/>`+arrow(148,1087,148,1055);
  const dy=round>=4?65:0;
  art+=text('REUSE',78,1300-dy,68,blue);
  for(let i=0;i<4;i++) art+=rect(78+i*222,1352-dy,188,170,i===3?yellow:blue,'none',9)+text('K/V',105+i*222,1462-dy,62,i===3?ink:'#FFFFFF');
  art+=line(93,1558-dy,699,1558-dy,blue,10)+text('+ NEW',770,1616-dy,48,ink);
  if(round>=3) art+=`<path d="M 83 ${1340-dy} C 61 ${1330-dy}, 59 ${1549-dy}, 90 ${1549-dy} L 700 ${1549-dy} C 735 ${1549-dy}, 735 ${1330-dy}, 700 ${1335-dy} L 83 ${1340-dy}" fill="none" stroke="${blue}" stroke-width="6" stroke-linecap="round"/>`;
  return base(1,'KV CACHE',['WHY REDO','WORK?'],art);
 }
 let art=text('WITHOUT CACHE',78,767,35,muted)+text('WITH CACHE',78,1180,35,blue);
 for(let i=0;i<4;i++) art+=pair(78+i*183,810,'K V','#DDDAD1');
 art+=note('redo the earlier work',81,1035)+arrow(810,882,925,882)+text('+',968,907,60,ink);
 for(let i=0;i<3;i++) art+=pair(78+i*183,1230,'K V',blue);
 art+=pair(78+3*183,1230,'K V',yellow)+note('reuse',81,1450)+note('+ new',640,1450)+line(94,1375,563,1375,blue,7)+arrow(810,1285,925,1285);
 return base(1,'KV CACHE',['STOP','RECOMPUTING.'],art);
}
function day2(){
 if(round>1){
  let art=text('PREFILL',78,804,67,ink)+rect(78,860,920,280,ink,'none',16)+text(round>=3?'Hi':'...',round>=3?139:435,1041,155,'#FFFFFF');
  if(round>=3) art+=text('FIRST TOKEN',503,1037,46,yellow);
  const dy=round>=4?135:0;
  art+=(round===5?arrow(650,1160,650,1240,ink,8):arrow(540,1183,540,1275-(round>=4?70:0)))+text('DECODE',78,1380-dy,67,blue)+rect(78,1433-dy,920,265,ink,'none',16);
  if(round>=3) art+=text('Hi',130,1595-dy,112,'#B5B3AF')+rect(296,1490-dy,430,139,yellow,'none',5)+text('there',329,1595-dy,112,ink)+rect(814,1484-dy,20,138,yellow);
  else art+=text('Hi there',130,1595,112,'#FFFFFF')+rect(814,1484,20,138,yellow);
  return base(2,'PREFILL / DECODE',['WHY THE','WAIT?'],art);
 }
 let art=text('PROMPT',78,772,35,muted)+rect(78,815,330,220,ink,'none',7);
 for(let i=0;i<4;i++) art+=line(114,866+i*42,360-(i%2)*48,866+i*42,'#C8C5BC',9);
 art+=arrow(453,919,590,919)+rect(638,815,260,220,blue,'none',7)+text('Hi',686,952,92,'#FFFFFF')+text('PREFILL',78,1150,52,ink)+text('FIRST TOKEN',638,1150,34,blue);
 art+=arrow(768,1189,768,1285)+text('DECODE',78,1390,52,ink);
 ['there',',','how'].forEach((s,i)=>{art+=rect(78+i*280,1440,240,150,i===0?yellow:'#DDDAD1','none',7)+text(s,101+i*280,1535,54,ink);});
 return base(2,'PREFILL / DECODE',['WHY THE','WAIT?'],art);
}
function day3(){
 if(round>1){
  let art='';
  for(let r=0;r<2;r++){
   const y=820+r*(round>=4?380:520);
   art+=rect(78,y,740,355,ink,'none',12);
   if(round>=3) art+=rect(103,y+33,688,165,blue,'none',6);
   for(let i=0;i<3;i++) art+=line(124,y+67+i*46,657-(i%2)*80,y+67+i*46,round>=3?'#FFFFFF':blue,round>=3?14:22);
   art+=rect(105,y+217,680,108,r===0?yellow:'#EEEAE0','none',6)+text(r===0?'QUESTION A':'QUESTION B',131,y+288,54,ink);
   if(round<3) art+=arrow(854,y+171,943,y+171)+text(r===0?'A':'B',967,y+197,68,ink);
  }
  if(round<4) art+=text('REUSE PREFIX',78,1280,48,blue);
  if(round===3) art+=`<path d="M 851 900 C 997 1010, 997 1320, 851 1440" fill="none" stroke="${blue}" stroke-width="10" stroke-linecap="round"/>`+arrow(895,1404,851,1440,blue,10);
  if(round>=4) art+=`<path d="M 791 900 C 1060 932, 1060 1244, 791 1280" fill="none" stroke="${blue}" stroke-width="10" stroke-linecap="round"/>`+arrow(835,1274,791,1280,blue,10)+text('REUSE PREFIX',78,1617,48,blue);
  return base(3,'PROMPT CACHING',round>=3?['SAME CONTEXT.','NEW QUESTION.']:['SAME PREFIX.','NEW ANSWER.'],art);
 }
 let art=text('REQUEST 1',78,772,34,muted)+rect(78,811,660,235,ink,'none',7);
 for(let i=0;i<3;i++) art+=line(110,852+i*34,595-(i%2)*60,852+i*34,blue,15);
 art+=text('Question A',109,1005,40,'#FFFFFF')+arrow(775,925,906,925)+text('A',956,952,72,ink);
 art+=text('REQUEST 2',78,1230,34,muted)+rect(78,1270,660,235,ink,'none',7);
 for(let i=0;i<3;i++) art+=line(110,1311+i*34,595-(i%2)*60,1311+i*34,blue,15);
 art+=text('Question B',109,1464,40,'#FFFFFF')+arrow(775,1380,906,1380)+text('B',956,1407,72,ink)+note('same prefix',78,1128)+note('fresh answer',723,1608);
 return base(3,'PROMPT CACHING',['SAME PREFIX.','NEW ANSWER.'],art);
}
(async()=>{
 assert.ok(Number.isInteger(round)&&round>=1&&round<=5);
 await fs.mkdir(out,{recursive:true});
 const covers=[day1(),day2(),day3()];
 for(let i=0;i<covers.length;i++){
  const name=`day-${i+1}`;
  await fs.writeFile(path.join(out,name+'.svg'),covers[i]);
  await sharp(Buffer.from(covers[i])).png().toFile(path.join(out,name+'.png'));
  for(const width of [120,180,360]) await sharp(path.join(out,name+'.png')).resize({width}).png().toFile(path.join(out,name+`-${width}.png`));
  await sharp(path.join(out,name+'.png')).extract({left:0,top:570,width:2160,height:2700}).resize({width:180}).png().toFile(path.join(out,name+'-crop-4x5.png'));
  const m=await sharp(path.join(out,name+'.png')).metadata();assert.equal(m.width,2160);assert.equal(m.height,3840);
 }
 await sharp({create:{width:1120,height:710,channels:3,background:'#FFFFFF'}}).composite(await Promise.all(covers.map(async(_,i)=>({input:await sharp(path.join(out,`day-${i+1}.png`)).resize({width:360}).png().toBuffer(),left:10+i*375,top:30})))).png().toFile(path.join(out,'contact-sheet.png'));
 await sharp({create:{width:570,height:250,channels:3,background:'#FFFFFF'}}).composite(await Promise.all(covers.map(async(_,i)=>({input:await fs.readFile(path.join(out,`day-${i+1}-crop-4x5.png`)),left:10+i*190,top:10})))).png().toFile(path.join(out,'crop-contact.png'));
 await sharp({create:{width:390,height:244,channels:3,background:'#FFFFFF'}}).composite(await Promise.all(covers.map(async(_,i)=>({input:await fs.readFile(path.join(out,`day-${i+1}-120.png`)),left:5+i*130,top:10})))).png().toFile(path.join(out,'phone-contact.png'));
 console.log(JSON.stringify({round,out,covers:3,width:2160,height:3840}));
})();
