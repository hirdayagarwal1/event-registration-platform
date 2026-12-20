"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
export default function Login(){
 const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [busy,setBusy]=useState(false); const [error,setError]=useState("");
 const router=useRouter();
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setError("");
  try { const {data,error}=await supabase().auth.signInWithPassword({email,password}); if(error) throw error;
   const {data:profile,error:profileError}=await supabase().from("profiles").select("role").eq("id",data.user.id).single();
   if(profileError || profile?.role!=="admin"){await supabase().auth.signOut();throw new Error("This account does not have administrator access.");}
   router.replace("/admin"); router.refresh();
  } catch(err){setError(err instanceof Error?err.message:"Unable to sign in.");} finally{setBusy(false);}
 }
 return <main className="public-page"><div className="public-wrap"><header className="public-brand"><div className="brand-mark">g</div><b>gather</b></header><section className="public-card" style={{padding:36,maxWidth:480,margin:"50px auto"}}><div className="eyebrow">ADMINISTRATOR ACCESS</div><h1 style={{fontFamily:"Manrope",fontSize:28,margin:"10px 0"}}>Sign in</h1><p style={{color:"#77818c",fontSize:12}}>Sign in to manage your events and registrations.</p><form className="public-form" onSubmit={submit}><label>Email address<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="username"/></label><label>Password<input required type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password"/></label>{error&&<p role="alert" style={{color:"#a33",fontSize:12}}>{error}</p>}<button className="button button-public" disabled={busy}>{busy?"Signing in…":"Sign in"}</button></form><p style={{fontSize:10,color:"#92999f",marginTop:18}}>Administrator accounts are created in Supabase Authentication.</p></section></div></main>
}
