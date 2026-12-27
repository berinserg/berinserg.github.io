/* Curio · Musique douce des vidéos, créée dans l'app */
/* ---------- Musique douce, créée dans l'app ---------- */
const MUS={on:false,nodes:[],t:0,master:null};
/* Son forcé : un appui sur « Musique » dans la vidéo la fait entendre même en mode silencieux (comme Instagram) */
const SND={forced:false,el:null};
function silentURL(){const n=800,b=new Uint8Array(44+n),v=new DataView(b.buffer),w=(o,t)=>{for(let i=0;i<t.length;i++)b[o+i]=t.charCodeAt(i)};w(0,"RIFF");v.setUint32(4,36+n,true);w(8,"WAVEfmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,"data");v.setUint32(40,n,true);b.fill(128,44);return URL.createObjectURL(new Blob([b],{type:"audio/wav"}))}
function soundSession(on){try{if(navigator.audioSession){navigator.audioSession.type=on?"playback":"auto";return}}catch(e){}
 try{if(on){if(!SND.el){SND.el=new Audio(silentURL());SND.el.loop=true;SND.el.setAttribute("playsinline","")}SND.el.play().catch(()=>{})}else if(SND.el)SND.el.pause()}catch(e){}}

function musicStart(dir){if(!S.settings.music||MUS.on)return;if(SND.forced)soundSession(true);try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();}catch(e){return}
 MUS.on=true;const m=AC.createGain();m.gain.value=0;m.gain.linearRampToValueAtTime(.05,AC.currentTime+1.5);
 const lp=AC.createBiquadFilter();lp.type="lowpass";lp.frequency.value=1600;m.connect(lp);lp.connect(AC.destination);MUS.master=m;
 const base={passe:220,present:246.94,futur:261.63}[dir]||220,R=x=>base*Math.pow(2,x/12);
 const prog=[[0,4,7,11],[-3,0,4,7],[5,9,12,16],[7,11,14,17]];let k=0;
 const pad=()=>{if(!MUS.on)return;const ch=prog[k%4],t=AC.currentTime;ch.forEach((s,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=i?"sine":"triangle";o.frequency.value=R(s-12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.22,t+1.2);g.gain.linearRampToValueAtTime(0,t+4.2);o.connect(g);g.connect(m);o.start(t);o.stop(t+4.3)});
  for(let j=0;j<8;j++){const nt=t+j*.5,o=AC.createOscillator(),g=AC.createGain(),s=ch[(j*3+k)%4]+12;o.type="sine";o.frequency.value=R(s);g.gain.setValueAtTime(0,nt);g.gain.linearRampToValueAtTime(j%2?.07:.11,nt+.02);g.gain.exponentialRampToValueAtTime(.0005,nt+.45);o.connect(g);g.connect(m);o.start(nt);o.stop(nt+.5)}
  k++;MUS.t=setTimeout(pad,4000)};
 pad()}
function musicStop(){if(SND.forced)soundSession(false);if(!MUS.on)return;MUS.on=false;clearTimeout(MUS.t);try{const m=MUS.master;m.gain.cancelScheduledValues(AC.currentTime);m.gain.setValueAtTime(m.gain.value,AC.currentTime);m.gain.linearRampToValueAtTime(0,AC.currentTime+.6);setTimeout(()=>{try{m.disconnect()}catch(e){}},800)}catch(e){}}
