"use client";

import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '@/context/AuthContext';
import api from '@/lib/axios';
import { useRouter } from 'next/navigation';
import { Plus, X, Activity, Flame, Utensils, LayoutDashboard, LogOut, ChefHat, Zap } from 'lucide-react';
import Link from 'next/link';

const MEAL_COLORS: Record<string, string> = {
  Breakfast: '#fbbf24',
  Lunch: '#22c55e',
  Dinner: '#3b82f6',
  Snack: '#a78bfa',
};

export default function TrackingPage() {
  const { user, loading } = useContext(AuthContext);
  const router = useRouter();

  const [logs, setLogs] = useState<any[]>([]);
  const [totals, setTotals] = useState({ calories: 0, protein: 0, carbs: 0, fats: 0 });
  const [fetchLoading, setFetchLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({ mealType: 'Breakfast', foodItem: '', calories: '', protein: '', carbs: '', fats: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
    if (user) fetchLogs();
  }, [user, loading]);

  const fetchLogs = async () => {
    try {
      const res = await api.get('/tracking');
      setLogs(res.data.logs);
      setTotals(res.data.totals);
    } catch (err) {
      console.error('Failed to fetch logs', err);
    } finally {
      setFetchLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/tracking', {
        mealType: formData.mealType,
        foodItem: formData.foodItem,
        calories: Number(formData.calories),
        macros: { protein: Number(formData.protein) || 0, carbs: Number(formData.carbs) || 0, fats: Number(formData.fats) || 0 },
      });
      setIsFormOpen(false);
      setFormData({ mealType: 'Breakfast', foodItem: '', calories: '', protein: '', carbs: '', fats: '' });
      fetchLogs();
    } catch (error) {
      console.error('Failed to log food', error);
      alert('Failed to log food item');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  if (loading || fetchLoading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
        <div className="spinner" />
      </div>
    );
  }

  const calorieTarget = 2000; // Could come from profile
  const caloriePercent = Math.min(100, (totals.calories / calorieTarget) * 100);

  const macroStats = [
    { label: 'Calories', val: Math.round(totals.calories), unit: 'kcal', color: '#fb923c', icon: Flame, percent: caloriePercent },
    { label: 'Protein', val: Math.round(totals.protein), unit: 'g', color: '#3b82f6', icon: Activity, percent: Math.min(100, (totals.protein / 150) * 100) },
    { label: 'Carbs', val: Math.round(totals.carbs), unit: 'g', color: '#fbbf24', icon: Zap, percent: Math.min(100, (totals.carbs / 250) * 100) },
    { label: 'Fats', val: Math.round(totals.fats), unit: 'g', color: '#f87171', icon: Activity, percent: Math.min(100, (totals.fats / 80) * 100) },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ position: 'fixed', inset: 0, backgroundImage: `linear-gradient(rgba(34,197,94,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.015) 1px, transparent 1px)`, backgroundSize: '80px 80px', pointerEvents: 'none' }} />

      {/* Nav */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(7,13,10,0.85)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border)', padding: '0 32px', height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, background: 'linear-gradient(135deg, #22c55e, #16a34a)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Utensils size={17} color="white" />
          </div>
          <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 800, color: 'var(--text-primary)' }}>
            Nutri<span style={{ color: 'var(--green-bright)' }}>AI</span>
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {[
            { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { href: '/meal-plan', icon: ChefHat, label: 'Meal Plans' },
            { href: '/tracking', icon: Activity, label: 'Log Food' },
          ].map(nav => {
            const NavIcon = nav.icon;
            return (
              <Link key={nav.href} href={nav.href} style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 10,
                color: nav.href === '/tracking' ? 'var(--green-bright)' : 'var(--text-muted)',
                background: nav.href === '/tracking' ? 'rgba(34,197,94,0.08)' : 'transparent',
                textDecoration: 'none', fontSize: 13, fontWeight: 500, transition: 'all 0.2s ease',
              }}>
                <NavIcon size={15} />
                <span className="hidden sm:inline">{nav.label}</span>
              </Link>
            );
          })}
        </div>

        <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 16px', borderRadius: 10, background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)', color: 'rgba(248,113,113,0.7)', fontSize: 13, cursor: 'pointer' }}>
          <LogOut size={15} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </nav>

      <main style={{ maxWidth: 1000, margin: '0 auto', padding: '40px 24px', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div className="section-tag" style={{ marginBottom: 12 }}><Zap size={10} /> Nutrition Log</div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 6 }}>
              Today's Intake
            </h1>
            <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
              {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <button
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="btn-primary"
            style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: 8 }}
          >
            {isFormOpen ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><X size={16} /> Cancel</span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Plus size={16} /> Add Food</span>
            )}
          </button>
        </div>

        {/* Macro Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 28 }}>
          {macroStats.map((stat, i) => {
            const StatIcon = stat.icon;
            return (
              <div key={stat.label} className="glass" style={{ borderRadius: 16, padding: '20px' }}>
                <div style={{ display: 'flex', justify: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>
                      {stat.label}
                    </p>
                    <p style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
                      {stat.val}
                      <span style={{ fontSize: 13, color: 'var(--text-muted)', fontFamily: "'DM Sans', sans-serif", fontWeight: 400, marginLeft: 4 }}>{stat.unit}</span>
                    </p>
                  </div>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: `${stat.color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <StatIcon size={16} color={stat.color} />
                  </div>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${stat.percent}%`, background: `linear-gradient(90deg, ${stat.color}, ${stat.color}99)` }} />
                </div>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>{Math.round(stat.percent)}% of daily goal</p>
              </div>
            );
          })}
        </div>

        {/* Add Food Form */}
        {isFormOpen && (
          <div className="glass" style={{ borderRadius: 20, padding: '28px', marginBottom: 24, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: 1, background: 'linear-gradient(90deg, transparent, rgba(34,197,94,0.6), transparent)' }} />

            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 17, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 20 }}>
              Log New Food Item
            </h2>

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                    Meal Type
                  </label>
                  <select name="mealType" value={formData.mealType} onChange={handleInputChange} className="input-dark" style={{ cursor: 'pointer' }}>
                    {['Breakfast', 'Lunch', 'Dinner', 'Snack'].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                    Food Name
                  </label>
                  <input
                    type="text" name="foodItem" value={formData.foodItem} onChange={handleInputChange}
                    className="input-dark" placeholder="e.g. Grilled Chicken Salad" required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 }}>
                {[
                  { name: 'calories', label: 'Calories*', placeholder: 'kcal', required: true },
                  { name: 'protein', label: 'Protein (g)', placeholder: '0' },
                  { name: 'carbs', label: 'Carbs (g)', placeholder: '0' },
                  { name: 'fats', label: 'Fats (g)', placeholder: '0' },
                ].map(field => (
                  <div key={field.name}>
                    <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                      {field.label}
                    </label>
                    <input
                      type="number" name={field.name} value={(formData as any)[field.name]}
                      onChange={handleInputChange} className="input-dark"
                      placeholder={field.placeholder} required={field.required}
                    />
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => setIsFormOpen(false)} className="btn-ghost" style={{ padding: '10px 20px', fontSize: 14 }}>
                  Cancel
                </button>
                <button type="submit" disabled={submitting} className="btn-primary" style={{ padding: '10px 24px', display: 'flex', alignItems: 'center', gap: 8, opacity: submitting ? 0.7 : 1 }}>
                  {submitting ? (
                    <>
                      <div style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin-slow 0.7s linear infinite' }} />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>Save Entry</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Logs Timeline */}
        <div className="glass" style={{ borderRadius: 20, overflow: 'hidden' }}>
          <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.01)' }}>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: 'var(--text-primary)', fontSize: 15 }}>
              Today's Timeline
            </h3>
          </div>

          {logs.length === 0 ? (
            <div style={{ padding: '60px 40px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <Utensils size={40} color="rgba(255,255,255,0.06)" style={{ marginBottom: 16, margin: '0 auto 16px' }} />
              <p style={{ fontSize: 15, marginBottom: 8 }}>Nothing logged today yet</p>
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Click "Add Food" to start tracking your nutrition</p>
            </div>
          ) : (
            <div>
              {['Breakfast', 'Lunch', 'Dinner', 'Snack'].map((mealType) => {
                const mealLogs = logs.filter(log => log.mealType === mealType);
                if (mealLogs.length === 0) return null;
                const color = MEAL_COLORS[mealType];

                return (
                  <div key={mealType} style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
                      <h4 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: 'var(--text-secondary)', fontSize: 13, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                        {mealType}
                      </h4>
                      <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.04)' }} />
                      <span style={{ fontSize: 12, color: color, fontWeight: 600 }}>
                        {Math.round(mealLogs.reduce((sum, l) => sum + l.calories, 0))} kcal
                      </span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {mealLogs.map(log => (
                        <div key={log._id} style={{
                          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                          padding: '12px 16px', borderRadius: 12, flexWrap: 'wrap', gap: 10,
                          background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)',
                          transition: 'all 0.2s ease',
                        }}
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${color}30`; (e.currentTarget as HTMLElement).style.background = `${color}06`; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.04)'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.02)'; }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div style={{ width: 8, height: 8, borderRadius: '50%', background: `${color}80`, flexShrink: 0 }} />
                            <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 14 }}>{log.foodItem}</span>
                          </div>
                          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                            <div style={{ display: 'flex', gap: 10, fontSize: 12, color: 'var(--text-muted)' }}>
                              <span>P: {Math.round(log.macros.protein)}g</span>
                              <span>C: {Math.round(log.macros.carbs)}g</span>
                              <span>F: {Math.round(log.macros.fats)}g</span>
                            </div>
                            <span style={{
                              fontWeight: 700, fontSize: 13,
                              padding: '3px 10px', borderRadius: 99,
                              background: `${color}12`, border: `1px solid ${color}25`, color: color,
                            }}>
                              {Math.round(log.calories)} kcal
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}