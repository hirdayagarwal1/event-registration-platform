"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, CalendarDays, Users, ContactRound, ChartNoAxesCombined, Settings, LifeBuoy, Search, Bell, ChevronDown, Plus } from "lucide-react";

const nav = [
  { label:"Overview", href:"/admin", icon:LayoutDashboard },
  { label:"Events", href:"/admin/events", icon:CalendarDays },
  { label:"Registrants", href:"/admin/registrants", icon:Users },
  { label:"People", href:"/admin/people", icon:ContactRound },
  { label:"Reports", href:"/admin/reports", icon:ChartNoAxesCombined },
];
export default function AdminShell({children}:{children:React.ReactNode}) {
  const path = usePathname();
  return <div className="app-shell">
    <aside className="sidebar">
      <Link href="/admin" className="brand-lockup"><span className="brand-mark">g</span><span><b>gather</b><small>EVENTS, CONSIDERED.</small></span></Link>
      <div className="workspace"><span className="workspace-avatar">A</span><span><b>Acme Events</b><small>Workspace</small></span><ChevronDown size={15}/></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>{nav.map(({label,href,icon:Icon})=><Link key={href} href={href} className={`nav-link ${path===href || (href!=="/admin" && path.startsWith(href)) ? "active":""}`}><Icon size={18}/><span>{label}</span></Link>)}</nav>
      <div className="sidebar-bottom">
        <Link href="/admin/settings" className={`nav-link ${path.startsWith("/admin/settings")?"active":""}`}><Settings size={18}/>Settings</Link>
        <a className="nav-link" href="mailto:support@example.com"><LifeBuoy size={18}/>Help & support</a>
        <div className="profile-row"><div className="profile-avatar">AD</div><div><b>Admin Demo</b><small>Administrator</small></div><ChevronDown size={15}/></div>
      </div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>{path.includes("settings")?"Settings":path.includes("people")?"People":path.includes("registrants")?"Registrants":path.includes("events")?"Events":"Overview"}</b></div><div className="top-actions"><button className="icon-button" aria-label="Search"><Search size={18}/></button><button className="icon-button notification" aria-label="Notifications"><Bell size={18}/></button><div className="top-user"><div className="profile-avatar">AD</div><ChevronDown size={14}/></div></div></header>
      <div className="page-content">{children}</div>
    </main>
  </div>;
}
