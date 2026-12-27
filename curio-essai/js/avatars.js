/* Curio · Avatars (petites arches) et pastille de profil */
/* ---------- Avatars : 10 petites arches ---------- */
const AVATARS=[
 {n:"Darwin",c:"#8b7cff",d:"#5b4bd6"},{n:"Galilée",c:"#22c3ae",d:"#0f8c7d"},{n:"Picasso",c:"#4b92ff",d:"#2a62cf"},{n:"Mozart",c:"#ff8fbf",d:"#d9558f"},{n:"Cléo",c:"#ffc64a",d:"#d9931a"},
 {n:"Ada",c:"#ff8a65",d:"#d4573a"},{n:"Jules",c:"#5fd8a8",d:"#2a9e72"},{n:"Marie",c:"#9a6bff",d:"#6a3fd0"},{n:"Tesla",c:"#5ec8ff",d:"#2b8fcc"},{n:"Frida",c:"#ffb38a",d:"#d97d4f"}];
let AVN=0;
const myAv=()=>S.profile.avatar==null?0:S.profile.avatar;
function pastille(){const r=rankOf(S.xp||0);return '<span class="pst av">'+avatarSVG(myAv(),40)+'</span>'}
/* ---------- v0.10 : avatars v2 (plus ronds, plus expressifs) ---------- */
const AVATARS2=[
 {n:"Darwin",c:"#a99bff",d:"#6c5ce7"},{n:"Galilée",c:"#6ee7d4",d:"#14a593"},{n:"Picasso",c:"#8fc2ff",d:"#3d7ef0"},{n:"Mozart",c:"#ffb3d1",d:"#ee6fa5"},{n:"Cléo",c:"#ffd977",d:"#f0a92a"},
 {n:"Ada",c:"#ffab8a",d:"#ec6b45"},{n:"Jules",c:"#8ff0c4",d:"#2fb47e"},{n:"Marie",c:"#c3a4ff",d:"#8150ea"},{n:"Tesla",c:"#8fdcff",d:"#2b9bd6"},{n:"Frida",c:"#ffcfa6",d:"#f09a5c"}];
AVATARS.splice(0,AVATARS.length,...AVATARS2);
function avatarSVG(i,size,ring){const a=AVATARS[(i|0)%AVATARS.length],g="av"+(++AVN),dk="#26213d",happy=i===3||i===8;
 const eyes=happy?'<path d="M-14 3q5-7 10 0M4 3q5-7 10 0" stroke="'+dk+'" stroke-width="2.8" fill="none" stroke-linecap="round"/>':'<g class="blk"><ellipse cx="-9" cy="2" rx="7" ry="8.5" fill="'+dk+'"/><ellipse cx="9" cy="2" rx="7" ry="8.5" fill="'+dk+'"/><circle cx="-6.5" cy="-1.5" r="2.8" fill="#fff"/><circle cx="11.5" cy="-1.5" r="2.8" fill="#fff"/><circle cx="-10.5" cy="6" r="1.2" fill="#fff"/><circle cx="7.5" cy="6" r="1.2" fill="#fff"/></g>';
 const acc=[
  '<path d="M0 -26q-3-10-12-11q2 9 12 11z" fill="#5fd8a8"/><path d="M0 -26q3-9 11-10q-2 8-11 10z" fill="#36c08a"/>',
  '<circle cx="-9" cy="2" r="10.5" fill="none" stroke="'+dk+'" stroke-width="2.5"/><circle cx="9" cy="2" r="10.5" fill="none" stroke="'+dk+'" stroke-width="2.5"/>',
  '<path d="M-22 -14q-2-14 18-15q20 1 24 10q-7 7-42 5z" fill="#2a2840"/><circle cx="14" cy="-30" r="3.4" fill="#2a2840"/>',
  '<path d="M-28 -2a28 28 0 0 1 56 0" fill="none" stroke="'+dk+'" stroke-width="3.5"/><rect x="-33" y="-6" width="10" height="17" rx="5" fill="#ffd977"/><rect x="23" y="-6" width="10" height="17" rx="5" fill="#ffd977"/>',
  '<path d="M-15 -22l5-12 5 8 5-10 5 10 5-8 5 12z" fill="#fff3c4" stroke="#e0951a" stroke-width="1.8" stroke-linejoin="round"/><circle cy="-26" r="2.2" fill="#ff8ab8"/>',
  '<path d="M0 24l-10-6v12zM0 24l10-6v12z" fill="#3d7ef0"/><circle cy="24" r="3" fill="#2a5fcf"/>',
  '<path d="M-23 -12a23 16 0 0 1 46 0z" fill="#ff8ab8"/><rect x="-24" y="-15" width="48" height="7" rx="3.5" fill="#fff"/><circle cy="-32" r="5.5" fill="#fff"/>',
  '<path d="M-26 -22 0 -32l26 10-26 10z" fill="#2a2840"/><path d="M-13 -18v7c5 3 21 3 26 0v-7" fill="#2a2840"/><path d="M20 -20v13" stroke="#ffd977" stroke-width="2"/><circle cx="20" cy="-6" r="2.4" fill="#ffd977"/>',
  '<path d="M-8 -24q-4-9-9-12M8 -24q4-9 9-12" stroke="'+dk+'" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="-17" cy="-37" r="4" fill="#ffd977"/><circle cx="17" cy="-37" r="4" fill="#ff8ab8"/>',
  '<g transform="translate(16 -20)"><circle r="3.4" fill="#ffe08a"/>'+[0,72,144,216,288].map(r=>'<ellipse rx="3.6" ry="5.8" cy="-6.4" fill="#fff" transform="rotate('+r+')"/>').join("")+'<circle r="3.2" fill="#ffc64a"/></g>'][i%10];
 const body='<defs><linearGradient id="'+g+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+a.c+'"/><stop offset="1" stop-color="'+a.d+'"/></linearGradient></defs><g class="avb2">'+
  '<ellipse cy="35" rx="21" ry="3.5" fill="#000" opacity=".12"/>'+
  '<path d="M-26 14q-8 2-8 9M26 14q8 2 8 9" stroke="'+a.d+'" stroke-width="5" stroke-linecap="round" fill="none"/>'+
  '<path d="M-26 30V0A26 26 0 0 1 26 0V30Q26 34 22 34H-22Q-26 34-26 30Z" fill="url(#'+g+')"/>'+
  '<path d="M-17 -14a20 20 0 0 1 13-9" stroke="#fff" stroke-opacity=".5" stroke-width="3.2" fill="none" stroke-linecap="round"/>'+eyes+
  '<ellipse cx="-17" cy="13" rx="4.6" ry="2.8" fill="#ff7fb0" opacity=".65"/><ellipse cx="17" cy="13" rx="4.6" ry="2.8" fill="#ff7fb0" opacity=".65"/>'+
  '<path d="M-4 13q4 4 8 0" stroke="'+dk+'" stroke-width="2.2" fill="none" stroke-linecap="round"/>'+acc+'</g>';
 const s=size||48;
 if(ring==null)return '<svg class="avt" width="'+s+'" height="'+s+'" viewBox="-40 -42 80 80" aria-hidden="true">'+body+'</svg>';
 const C=2*Math.PI*36;
 return '<svg class="avt" width="'+s+'" height="'+s+'" viewBox="-42 -42 84 84" aria-hidden="true"><circle r="36" fill="none" stroke="var(--bar)" stroke-width="4.5"/><circle r="36" fill="none" stroke="var(--bar1)" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="'+(C*Math.max(.02,ring)).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90)"/><g transform="scale(.74) translate(0 -2)">'+body+'</g></svg>'}
