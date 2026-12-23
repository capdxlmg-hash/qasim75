import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,signOut} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {getFirestore,doc,setDoc,onSnapshot,collection} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {firebaseConfig} from "./firebase-config.js";
const C=window.Cloud={on:false,user:null,msg:"",push(){},in(){},up(){},out(){}};
const ui=()=>window.cloudUI&&window.cloudUI();
if(firebaseConfig.apiKey&&!firebaseConfig.apiKey.startsWith("PASTE")){
 const app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app);let ref=null,tm=null,unsub=null,unsubT=null,unsubP=null,unsubC=null,unsubA=null,uid=null;C.on=true;
 const err=e=>{C.msg=({"auth/invalid-credential":"Wrong email or password.","auth/email-already-in-use":"This email already has an account. Tap Sign in.","auth/weak-password":"Password must be 6+ characters.","auth/invalid-email":"Invalid email."})[e.code]||e.message;ui()};
 const cp=s=>JSON.parse(JSON.stringify(s));
 C.in=(e,p)=>signInWithEmailAndPassword(auth,e,p).catch(err);
 C.up=(e,p)=>createUserWithEmailAndPassword(auth,e,p).catch(err);
 C.out=()=>signOut(auth);
 C.setAuto=t=>{if(!uid)return Promise.reject(new Error("Sign in first"));return setDoc(doc(db,"users",uid,"eaControl","autoSlTp"),t)};
 C.setTarget=t=>{if(!uid)return Promise.reject(new Error("Sign in first"));return setDoc(doc(db,"users",uid,"eaControl","customTarget"),t)};
 C.push=s=>{if(!ref)return;clearTimeout(tm);tm=setTimeout(()=>setDoc(ref,cp(s)).then(()=>{C.msg="Synced";ui()}).catch(err),1500)};
 onAuthStateChanged(auth,u=>{
  if(unsub)unsub();if(unsubT)unsubT();if(unsubP)unsubP();if(unsubC)unsubC();if(unsubA)unsubA();uid=u?u.uid:null;C.user=u?u.email:null;C.msg="";
  if(u){ref=doc(db,"users",u.uid);
   unsub=onSnapshot(ref,sn=>{const L=window.getLocal();
    if(!sn.exists()){setDoc(ref,cp(L)).catch(err)}
    else{const d=sn.data();if((d.u||0)>(L.u||0))window.setRemote(d);else if((L.u||0)>(d.u||0))setDoc(ref,cp(L)).catch(err)}
    C.msg="Synced";ui()},err);
   unsubT=onSnapshot(collection(db,"users",u.uid,"mt5Trades"),sn=>{
     const list=[];sn.forEach(d=>list.push(d.data()));
     if(window.setMt5Trades)window.setMt5Trades(list);
   },err);
   unsubC=onSnapshot(doc(db,"users",u.uid,"eaControl","customTarget"),sn=>{
     if(sn.exists()&&window.setCustomTarget)window.setCustomTarget(sn.data());
   },err);
   unsubA=onSnapshot(doc(db,"users",u.uid,"eaControl","autoSlTp"),sn=>{
     if(sn.exists()&&window.setAutoSlTp)window.setAutoSlTp(sn.data());
   },err);
   unsubP=onSnapshot(doc(db,"users",u.uid,"mt5Live","price"),sn=>{
     if(sn.exists()&&window.setMt5Price)window.setMt5Price(sn.data());
   },err);
  }
  else ref=null;
  ui()});
}
