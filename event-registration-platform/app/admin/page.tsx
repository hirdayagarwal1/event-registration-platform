"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Ev = { id: string; title: string; event_date: string | null; venue: string | null; status: string; max_registrations: number | null; registrations: { count: number }[] };
type Reg = { id: string; full_name: string; created_at: string; events: { title: string } | null };

export default function Dashboard() {
  const [events, setEvents] = useState<Ev[]>([]);
  const [recent, setRecent] = useState<Reg[]>([]);
  const [total, setTotal] = useState(0);
  const [today, setToday] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      const db = supabase();
      const start = new Date();
      start.setHours(0, 0, 0, 0);
      const [e, r, t] = await Promise.all([
        db.from("events").select("id,title,event_date,venue,status,max_registrations,registrations(count)").order("event_date"),
        db.from("registrations").select("id,full_name,created_at,events(title)", { count: "exact" }).order("created_at", { ascending: false }).limit(10),
        db.from("registrations").select("id", { count: "exact", head: true }).gte("created_at", start.toISOString()),
      ]);
      const failed = e.error || r.error || t.error;
      if (failed) setError(failed.message);
      else {
        setEvents((e.data || []) as Ev[]);
        setRecent((r.data || []) as unknown as Reg[]);
        setTotal(r.count || 0);
        setToday(t.count || 0);
      }
      setLoading(false);
    })();
  }, []);

  if (loading) return <p>Loading dashboard…</p>;
  if (error) return <p role="alert">{error}</p>;

  const now = new Date().toLocaleDateString("en-CA");
  const upcoming = events.filter(e => e.event_date && e.event_date >= now);
  const stats: [string, number][] = [["Total events", events.length], ["Published events", events.filter(e => e.status === "published").length], ["Total registrations", total], ["Registrations today", today]];

  return <>
    <div className="page-heading"><div><h1>Dashboard</h1><p>Summary of events and registrations.</p></div></div>
    <div className="stats-grid">{stats.map(([label, value]) => <div className="stat-card" key={label}><div className="stat-top">{label}</div><div className="stat-value">{value}</div></div>)}</div>
    <section className="panel"><div className="panel-heading"><h2>Upcoming events</h2></div><div className="table-wrap"><table>
      <thead><tr><th>Event</th><th>Date</th><th>Venue</th><th>Registered / Capacity</th><th>Status</th></tr></thead>
      <tbody>{upcoming.map(e => <tr key={e.id}><td>{e.title}</td><td>{e.event_date}</td><td>{e.venue || "—"}</td><td>{e.registrations?.[0]?.count || 0} / {e.max_registrations ?? "No limit"}</td><td>{e.status}</td></tr>)}
      {!upcoming.length && <tr><td colSpan={5}>No upcoming events.</td></tr>}</tbody>
    </table></div></section>
    <section className="panel" style={{ marginTop: 18 }}><div className="panel-heading"><h2>Recent registrations</h2></div><div className="table-wrap"><table>
      <thead><tr><th>Name</th><th>Event</th><th>Date and time</th></tr></thead>
      <tbody>{recent.map(r => <tr key={r.id}><td>{r.full_name}</td><td>{r.events?.title || "—"}</td><td>{new Date(r.created_at).toLocaleString("en-IN")}</td></tr>)}
      {!recent.length && <tr><td colSpan={3}>No registrations yet.</td></tr>}</tbody>
    </table></div></section>
  </>;
}
