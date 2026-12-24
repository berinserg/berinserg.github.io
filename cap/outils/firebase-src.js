/* Source de js/firebase.js : seules les fonctions utiles de Firebase. Voir outils/LISEZMOI.md pour régénérer. */
import{initializeApp}from"firebase/app";
import{initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,sendPasswordResetEmail,sendEmailVerification,deleteUser,reauthenticateWithCredential,EmailAuthProvider}from"firebase/auth";
import{getFirestore,doc,collection,getDoc,getDocs,deleteDoc,runTransaction}from"firebase/firestore/lite";
import{getMessaging,getToken,deleteToken,isSupported}from"firebase/messaging";
let A,D,F;
const ref=(uid,app)=>doc(D,"users",uid,"apps",app);
window.BFB={
 async start(cfg){if(!A){const a=initializeApp(cfg);F=a;A=initializeAuth(a,{persistence:[indexedDBLocalPersistence,browserLocalPersistence]});A.languageCode="fr";D=getFirestore(a)}await A.authStateReady();return A.currentUser},
 user:()=>A&&A.currentUser,
 /* Alertes : adresse de cet appareil chez Firebase */
 pushOk:()=>isSupported(),
 token:reg=>getToken(getMessaging(F),{serviceWorkerRegistration:reg}),
 noToken:()=>deleteToken(getMessaging(F)),
 create:async(m,p)=>(await createUserWithEmailAndPassword(A,m,p)).user,
 login:async(m,p)=>(await signInWithEmailAndPassword(A,m,p)).user,
 logout:()=>signOut(A),
 reset:m=>sendPasswordResetEmail(A,m),
 verify:()=>sendEmailVerification(A.currentUser),
 reload:()=>A.currentUser.reload(),
 async get(uid,app){const s=await getDoc(ref(uid,app));return s.exists()?s.data():null},
 /* Écrit seulement si personne n'a écrit entre-temps (rev attendue), sinon renvoie -1 */
 put:(uid,app,rev,d,ts)=>runTransaction(D,async t=>{const s=await t.get(ref(uid,app)),r=s.exists()?s.data().rev:0;if(r!==rev)return -1;t.set(ref(uid,app),{d,ts,rev:r+1});return r+1}),
 /* Mot de passe redemandé, puis toutes les données en ligne, puis le compte */
 async erase(pw){const u=A.currentUser;await reauthenticateWithCredential(u,EmailAuthProvider.credential(u.email,pw));const q=await getDocs(collection(D,"users",u.uid,"apps"));for(const x of q.docs)await deleteDoc(x.ref);await deleteUser(u)}
};
