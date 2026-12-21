"use client";
import { ORG_NAME } from "@/components/OrgHeader";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect,useState } from "react";
import { LayoutDashboard, CalendarDays, Users, ContactRound } from "lucide-react";
import { supabase } from "@/lib/supabase";
const nav=[{label:"Overview",href:"/admin",icon:LayoutDashboard},{label:"Events",href:"/admin/events",icon:CalendarDays},{label:"Registrants",href:"/admin/registrants",icon:Users},{label:"People",href:"/admin/people",icon:ContactRound}];
export default function AdminShell({children}:{children:React.ReactNode}){
 const path=usePathname(),router=useRouter(); const [ready,setReady]=useState(false),[email,setEmail]=useState("Administrator");
 useEffect(()=>{let active=true;(async()=>{try{const {data:{user}}=await supabase().auth.getUser();if(!user){router.replace("/login");return;}const {data:profile}=await supabase().from("profiles").select("role,full_name").eq("id",user.id).single();if(profile?.role!=="admin"){await supabase().auth.signOut();router.replace("/login");return;}if(active){setEmail(profile.full_name||user.email||"Administrator");setReady(true);}}catch{router.replace("/login");}})();return()=>{active=false}},[router]);
 async function logout(){await supabase().auth.signOut();router.replace("/login");router.refresh();}
 if(!ready)return <div style={{minHeight:"100vh",display:"grid",placeItems:"center",color:"#77818c",fontSize:13}}>Checking administrator access…</div>;
 return <div className="app-shell"><aside className="sidebar"><Link href="/admin" className="brand-lockup"><span><b>{ORG_NAME}</b><small>Administration</small></span></Link><nav>{nav.map(({label,href,icon:Icon})=><Link key={href} href={href} className={`nav-link ${path===href||(href!=="/admin"&&path.startsWith(href))?"active":""}`}><Icon size={18}/><span>{label}</span></Link>)}</nav><div className="sidebar-bottom"><button className="profile-row" onClick={logout} style={{width:"100%",textAlign:"left",background:"transparent",border:0,cursor:"pointer"}}><div style={{flex:1}}><b>{email}</b><small>Sign out</small></div></button></div></aside><main className="main-area"><header className="topbar"><div className="breadcrumb">{ORG_NAME}</div><button className="filter-button" onClick={logout}>Sign out</button></header><div className="page-content">{children}</div></main></div>;
}
