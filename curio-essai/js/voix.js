/* Curio · Voix de lecture (synthèse vocale) */
const voice={ok:"speechSynthesis" in window,v:null};
const frVoices=()=>voice.ok?speechSynthesis.getVoices().filter(v=>/^fr/i.test(v.lang)):[];
const vQual=v=>/premium/i.test(v.voiceURI+v.name)?"Premium":/enhanced|amélior/i.test(v.voiceURI+v.name)?"Améliorée":"Standard";
const vRank=v=>(vQual(v)==="Premium"?3:vQual(v)==="Améliorée"?2:0)+(/fr-FR/i.test(v.lang)?1:0);
function pickVoice(){if(!voice.ok)return;const vs=frVoices();voice.v=vs.find(v=>v.voiceURI===S.settings.voiceURI)||vs.slice().sort((a,b)=>vRank(b)-vRank(a))[0]||null}
if(voice.ok){pickVoice();try{speechSynthesis.onvoiceschanged=()=>{pickVoice();}}catch(e){}};
function sayDemo(){if(!voice.ok){toast("Voix non disponible ici");return}stopVoice();pickVoice();const u=new SpeechSynthesisUtterance("Bonjour ! Je suis la voix de tes dictées Curio. Prêt pour la séance du jour ?");u.lang="fr-FR";if(voice.v)u.voice=voice.v;u.rate=S.settings.rate||1;try{speechSynthesis.speak(u)}catch(e){}}
function stopVoice(){}
