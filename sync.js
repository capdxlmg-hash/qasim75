import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,signOut} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {getFirestore,doc,setDoc,onSnapshot} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {firebaseConfig} from "./firebase-config.js";
const C=window.Cloud={on:false,user:null,msg:"",push(){},in(){},up(){},out(){}};
const ui=()=>window.cloudUI&&window.cloudUI();
if(firebaseConfig.apiKey&&!firebaseConfig.apiKey.startsWith("PASTE")){
 const app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app);let ref=null,tm=null,unsub=null;C.on=true;
 const err=e=>{C.msg=({"auth/invalid-credential":"Wrong email or password.","auth/email-already-in-use":"This email already has an account. Tap Sign in.","auth/weak-password":"Password must be 6+ characters.","auth/invalid-email":"Invalid email."})[e.code]||e.message;ui()};
 const cp=s=>JSON.parse(JSON.stringify(s));
 C.in=(e,p)=>signInWithEmailAndPassword(auth,e,p).catch(err);
 C.up=(e,p)=>createUserWithEmailAndPassword(auth,e,p).catch(err);
 C.out=()=>signOut(auth);
 C.push=s=>{if(!ref)return;clearTimeout(tm);tm=setTimeout(()=>setDoc(ref,cp(s)).then(()=>{C.msg="Synced";ui()}).catch(err),1500)};
 onAuthStateChanged(auth,u=>{
  if(unsub)unsub();C.user=u?u.email:null;C.msg="";
  if(u){ref=doc(db,"users",u.uid);
   unsub=onSnapshot(ref,sn=>{const L=window.getLocal();
    if(!sn.exists()){setDoc(ref,cp(L)).catch(err)}
    else{const d=sn.data();if((d.u||0)>(L.u||0))window.setRemote(d);else if((L.u||0)>(d.u||0))setDoc(ref,cp(L)).catch(err)}
    C.msg="Synced";ui()},err)}
  else ref=null;
  ui()});
}
