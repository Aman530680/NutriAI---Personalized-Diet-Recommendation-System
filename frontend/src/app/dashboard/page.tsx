"use client";

import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '@/context/AuthContext';
import api from '@/lib/axios';
import { useRouter } from 'next/navigation';
import { PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { Activity, Flame, Salad, Utensils, Brain, Droplets, LogOut, LayoutDashboard, UtensilsCrossed, BarChart2 } from 'lucide-react';
import Link from 'next/link';

/* ─── Reusable stat card ─── */
function StatCard({ label, value, unit, color }: { label: string; value: string; unit?: string; color: string }) {
  return (
    <div className="glass" style={{ borderRadius:16, padding:'20px 24px', display:'flex', flexDirection:'column', gap:4, border:'1px solid rgba(255, 107, 107, 0.15)' }}>
      <p style={{ fontSize:13, color:'var(--text-muted)', fontWeight:500 }}>{label}</p>
      <p style={{ fontFamily:"'Syne',sans-serif", fontSize:28, fontWeight:800, color, lineHeight:1 }}>
        {value}<span style={{ fontSize:14, color:'var(--text-muted)', fontFamily:'inherit', fontWeight:400 }}>{unit}</span>
      </p>
    </div>
  );
}

export default function Dashboard() {
  const { user, loading } = useContext(AuthContext);
  const router = useRouter();

  const [profile,  setProfile]       = useState<any>(null);
  const [analytics,setAnalytics]     = useState<any>(null);
  const [fetchLoading,setFetchLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) { router.push('/login'); return; }
    if (user) fetchDashboardData();
  }, [user, loading]);

  const fetchDashboardData = async () => {
    try {
      const [profileRes, analyticsRes] = await Promise.all([api.get('/profile'), api.get('/tracking/dashboard')]);
      setProfile(profileRes.data);
      setAnalytics(analyticsRes.data);
    } catch (err: any) {
      if (err.response?.status === 404) { router.push('/onboarding'); return; }
      console.error(err);
    } finally {
      setFetchLoading(false);
    }
  };

  const handleLogout = () => { localStorage.removeItem('token'); window.location.href = '/login'; };

  if (loading || fetchLoading) return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg)' }}>
      <div style={{ width:44, height:44, border:'2px solid var(--border)', borderTopColor:'var(--green-bright)', borderRadius:'50%', animation:'spin-slow .8s linear infinite' }} />
    </div>
  );

  const macroData = profile?.macroRatio ? [
    { name:'Protein', value:profile.macroRatio.protein, color:'#3b82f6' },
    { name:'Carbs',   value:profile.macroRatio.carbs,   color:'#eab308' },
    { name:'Fats',    value:profile.macroRatio.fats,    color:'#ef4444' },
  ] : [];

  const weeklyData = analytics?.weeklyProgress || [];
  const username   = user?.email.split('@')[0] ?? 'there';

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)' }}>

      {/* ══ TOP NAV ══ */}
      <nav style={{ borderBottom:'1px solid var(--border)', padding:'0 0', position:'sticky', top:0, zIndex:50, background:'rgba(7,13,10,0.92)', backdropFilter:'blur(20px)' }}>
        <div className="max-w-7xl mx-auto px-6" style={{ height:64, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <Link href="/dashboard" style={{ display:'flex', alignItems:'center', gap:8 }}>
            <div style={{ width:34, height:34, background:'linear-gradient(135deg,#22c55e,#16a34a)', borderRadius:9, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Utensils size={17} color="white" />
            </div>
            <span style={{ fontFamily:"'Syne',sans-serif", fontSize:19, fontWeight:800, color:'var(--text-primary)' }}>
              Nutri<span style={{ color:'var(--green-bright)' }}>AI</span>
            </span>
          </Link>

          <div style={{ display:'flex', alignItems:'center', gap:6 }}>
            {[
              { href:'/dashboard', icon:LayoutDashboard, label:'Dashboard' },
              { href:'/meal-plan', icon:Brain,           label:'Meal Plans' },
              { href:'/tracking',  icon:BarChart2,        label:'Log Food'   },
            ].map(({ href, icon: Icon, label }) => (
              <Link key={href} href={href} style={{ display:'flex', alignItems:'center', gap:6, padding:'8px 14px', borderRadius:10, fontSize:14, fontWeight:500, color:'var(--text-muted)', textDecoration:'none', transition:'all .2s' }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.color='var(--green-bright)'; el.style.background='rgba(34,197,94,0.07)'; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.color='var(--text-muted)';  el.style.background='transparent'; }}
              >
                <Icon size={15} /> {label}
              </Link>
            ))}
            <button onClick={handleLogout} style={{ display:'flex', alignItems:'center', gap:6, padding:'8px 14px', borderRadius:10, fontSize:14, fontWeight:500, color:'var(--text-muted)', background:'none', border:'1px solid var(--border)', cursor:'pointer', transition:'all .2s', marginLeft:8 }}
              onMouseEnter={e => { const el = e.currentTarget; el.style.color='#f87171'; el.style.borderColor='rgba(248,113,113,0.3)'; el.style.background='rgba(248,113,113,0.06)'; }}
              onMouseLeave={e => { const el = e.currentTarget; el.style.color='var(--text-muted)'; el.style.borderColor='var(--border)'; el.style.background='none'; }}
            >
              <LogOut size={15} /> Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6" style={{ paddingTop:40, paddingBottom:60 }}>

        {/* ══ WELCOME BANNER ══ */}
        <div style={{ position:'relative', borderRadius:24, padding:'36px 40px', background:'linear-gradient(135deg,rgba(34,197,94,0.12),rgba(45,212,191,0.06))', border:'1px solid rgba(34,197,94,0.18)', marginBottom:32, overflow:'hidden', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:20 }}>
          <div style={{ position:'absolute', top:-60, right:-60, width:280, height:280, borderRadius:'50%', background:'radial-gradient(circle,rgba(34,197,94,0.08),transparent 70%)', pointerEvents:'none' }} />
          <div>
            <p style={{ fontSize:13, color:'var(--green-bright)', fontWeight:600, letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:8 }}>Dashboard</p>
            <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:'clamp(22px,3vw,32px)', fontWeight:800, color:'var(--text-primary)', marginBottom:6 }}>Welcome back, {username}! 👋</h1>
            <p style={{ color:'var(--text-muted)', fontSize:15 }}>Here's your nutritional overview and progress.</p>
          </div>
          <div className="glass" style={{ borderRadius:16, padding:'20px 28px', textAlign:'center' }}>
            <p style={{ fontSize:12, color:'var(--text-muted)', fontWeight:600, letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:6 }}>Daily Goal</p>
            <p style={{ fontFamily:"'Syne',sans-serif", fontSize:32, fontWeight:800, color:'var(--green-bright)', display:'flex', alignItems:'center', gap:8 }}>
              <Flame size={26} color="#fb923c" />
              {profile?.targetCalories ? Math.round(profile.targetCalories) : '—'}<span style={{ fontSize:14, fontWeight:400, color:'var(--text-muted)' }}>kcal</span>
            </p>
          </div>
        </div>

        {/* ══ QUICK STATS ══ */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4" style={{ marginBottom:32 }}>
          <StatCard label="Fitness Goal"  value={profile?.fitnessGoal ?? '—'} color="var(--green-bright)" />
          <StatCard label="BMR"           value={profile?.bmr ? Math.round(profile.bmr).toString() : '—'} unit=" kcal" color="var(--accent-teal)" />
          <StatCard label="TDEE"          value={profile?.tdee? Math.round(profile.tdee).toString(): '—'} unit=" kcal" color="var(--accent-gold)" />
          <StatCard label="Today Logged"  value={analytics?.todayCalories ? Math.round(analytics.todayCalories).toString() : '0'} unit=" kcal" color="#f87171" />
        </div>

        {/* ══ MAIN GRID ══ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Macro Pie */}
          <div className="glass" style={{ borderRadius:20, padding:'28px', gridColumn:'span 1' }}>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:16, fontWeight:700, color:'var(--text-primary)', marginBottom:4, display:'flex', alignItems:'center', gap:8 }}>
              <Activity size={16} color="var(--green-primary)" /> Recommended Macros
            </h2>
            <p style={{ fontSize:13, color:'var(--text-muted)', marginBottom:20 }}>ML-predicted distribution</p>
            {macroData.length > 0 ? (
              <div style={{ height:240 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={macroData} cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={4} dataKey="value">
                      {macroData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Tooltip
                      formatter={(v) => `${v}%`}
                      contentStyle={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:10, color:'var(--text-primary)' }}
                    />
                    <Legend wrapperStyle={{ color:'var(--text-muted)', fontSize:13 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div style={{ height:180, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', background:'rgba(34,197,94,0.03)', borderRadius:12, border:'1px dashed var(--border)', color:'var(--text-muted)', fontSize:14 }}>
                <Brain size={28} style={{ marginBottom:10, opacity:.4 }} />
                Generate a meal plan to see macros
              </div>
            )}
          </div>

          {/* Weekly Bar Chart */}
          <div className="glass" style={{ borderRadius:20, padding:'28px', gridColumn:'span 2' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:24 }}>
              <div>
                <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:16, fontWeight:700, color:'var(--text-primary)', display:'flex', alignItems:'center', gap:8 }}>
                  <Flame size={16} color="#fb923c" /> Weekly Calorie Intake
                </h2>
                <p style={{ fontSize:13, color:'var(--text-muted)', marginTop:4 }}>Last 7 days of logged meals</p>
              </div>
              <Link href="/tracking" className="btn-ghost" style={{ padding:'8px 16px', fontSize:13 }}>Log Meal →</Link>
            </div>
            <div style={{ height:280 }}>
              {weeklyData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyData} margin={{ top:10, right:10, left:-10, bottom:0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(52,211,103,0.08)" />
                    <XAxis dataKey="_id" tickFormatter={(s) => { const d=new Date(s); return `${d.getDate()}/${d.getMonth()+1}`; }} stroke="var(--text-muted)" tick={{ fontSize:12 }} />
                    <YAxis stroke="var(--text-muted)" tick={{ fontSize:12 }} />
                    <Tooltip
                      cursor={{ fill:'rgba(34,197,94,0.05)' }}
                      contentStyle={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:10, color:'var(--text-primary)' }}
                    />
                    <Bar dataKey="totalCalories" name="Calories" fill="#22c55e" radius={[6,6,0,0]} maxBarSize={48} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div style={{ height:'100%', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', background:'rgba(34,197,94,0.02)', borderRadius:12, border:'1px dashed var(--border)', color:'var(--text-muted)' }}>
                  <UtensilsCrossed size={32} style={{ marginBottom:12, opacity:.35 }} />
                  <p style={{ fontSize:14, marginBottom:16 }}>No logged meals yet for the past week.</p>
                  <Link href="/tracking" className="btn-primary" style={{ padding:'10px 24px', fontSize:14 }}>Start Tracking</Link>
                </div>
              )}
            </div>
          </div>

          {/* Personalization Card */}
          <div className="glass" style={{ borderRadius:20, padding:'28px', gridColumn:'span 3', display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:16 }}>
            <div>
              <p style={{ fontSize:12, color:'var(--text-muted)', fontWeight:600, letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:8 }}>Cuisine Preference</p>
              <p style={{ fontFamily:"'Syne',sans-serif", fontSize:16, fontWeight:700, color:'var(--text-primary)' }}>
                {profile?.cuisinePreference ? profile.cuisinePreference.replace('indian-', 'Indian ').charAt(0).toUpperCase() + profile?.cuisinePreference.slice(profile?.cuisinePreference.indexOf('-') + 1) : 'Not Set'}
              </p>
            </div>
            <div>
              <p style={{ fontSize:12, color:'var(--text-muted)', fontWeight:600, letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:8 }}>Spice Level</p>
              <p style={{ fontFamily:"'Syne',sans-serif", fontSize:16, fontWeight:700, color:'var(--text-primary)' }}>
                {profile?.spiceLevel ? profile.spiceLevel.charAt(0).toUpperCase() + profile.spiceLevel.slice(1) : 'Not Set'}
              </p>
            </div>
            <div>
              <p style={{ fontSize:12, color:'var(--text-muted)', fontWeight:600, letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:8 }}>Allergies</p>
              <p style={{ fontFamily:"'Syne',sans-serif", fontSize:14, fontWeight:600, color:'var(--text-primary)' }}>
                {profile?.allergies && profile.allergies.length > 0 ? profile.allergies.slice(0, 2).join(', ') + (profile.allergies.length > 2 ? `+${profile.allergies.length - 2}` : '') : 'None'}
              </p>
            </div>
            <div>
              <p style={{ fontSize:12, color:'var(--text-muted)', fontWeight:600, letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:8 }}>Disliked Foods</p>
              <p style={{ fontFamily:"'Syne',sans-serif", fontSize:14, fontWeight:600, color:'var(--text-primary)' }}>
                {profile?.dislikedFoods && profile.dislikedFoods.length > 0 ? profile.dislikedFoods.slice(0, 2).join(', ') + (profile.dislikedFoods.length > 2 ? `+${profile.dislikedFoods.length - 2}` : '') : 'None'}
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ gridColumn:'span 3', display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px,1fr))', gap:16 }}>
            {[
              { href:'/meal-plan', icon:Brain,    color:'#3b82f6', bg:'rgba(59,130,246,0.08)', title:'Generate Plan',    desc:'Get new AI recommendations' },
              { href:'/tracking',  icon:Droplets, color:'#22c55e', bg:'rgba(34,197,94,0.08)',  title:'Log Nutrition',   desc:'Track your daily intake'      },
              { href:'/meal-plan', icon:Salad,    color:'#2dd4bf', bg:'rgba(45,212,191,0.08)', title:'View Meal Plans', desc:'Browse your saved plans'      },
            ].map(({ href, icon: Icon, color, bg, title, desc }) => (
              <Link key={href+title} href={href} className="glass" style={{ borderRadius:18, padding:'24px', display:'flex', alignItems:'center', gap:16, textDecoration:'none', transition:'all .3s' }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform='translateY(-4px)'; el.style.boxShadow=`0 16px 40px rgba(0,0,0,.3)`; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform=''; el.style.boxShadow=''; }}
              >
                <div style={{ width:48, height:48, borderRadius:14, background:bg, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <Icon size={22} color={color} />
                </div>
                <div>
                  <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:15, fontWeight:700, color:'var(--text-primary)', marginBottom:3 }}>{title}</h3>
                  <p style={{ fontSize:13, color:'var(--text-muted)' }}>{desc}</p>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
}