"use client";

import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '@/context/AuthContext';
import api from '@/lib/axios';
import { useRouter } from 'next/navigation';
import { Utensils, Calendar, Clock, Brain, ChevronLeft, Activity, LayoutDashboard, LogOut, ChefHat, Zap } from 'lucide-react';
import Link from 'next/link';

export default function MealPlanPage() {
  const { user, loading } = useContext(AuthContext);
  const router = useRouter();

  const [plans, setPlans] = useState<any[]>([]);
  const [generating, setGenerating] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!loading && !user) router.push('/login');
    if (user) fetchPlans();
  }, [user, loading]);

  const fetchPlans = async () => {
    try {
      const res = await api.get('/mealplan');
      setPlans(res.data);
    } catch (err: any) {
      if (err.response?.status === 404) router.push('/onboarding');
      setError('Failed to fetch meal plans');
    } finally {
      setFetchLoading(false);
    }
  };

  const handleGenerate = async () => {
    setGenerating(true);
    setError('');
    try {
      await api.post('/mealplan/generate');
      await fetchPlans();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to generate plan');
    } finally {
      setGenerating(false);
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

  const mealLabels = ['Breakfast', 'Lunch', 'Dinner'];
  const mealColors = ['#fbbf24', '#22c55e', '#3b82f6'];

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
                color: nav.href === '/meal-plan' ? 'var(--green-bright)' : 'var(--text-muted)',
                background: nav.href === '/meal-plan' ? 'rgba(34,197,94,0.08)' : 'transparent',
                textDecoration: 'none', fontSize: 13, fontWeight: 500, transition: 'all 0.2s ease',
              }}>
                <NavIcon size={15} />
                <span className="hidden sm:inline">{nav.label}</span>
              </Link>
            );
          })}
        </div>

        <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 16px', borderRadius: 10, background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)', color: 'rgba(248,113,113,0.7)', fontSize: 13, cursor: 'pointer', transition: 'all 0.2s ease' }}>
          <LogOut size={15} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </nav>

      <main style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div className="section-tag" style={{ marginBottom: 12 }}>
              <Zap size={10} /> AI-Generated Plans
            </div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 8 }}>
              Your Meal Plans
            </h1>
            <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>AI-generated daily meals tailored to your profile and goals</p>
          </div>

          <button
            onClick={handleGenerate}
            disabled={generating}
            className="btn-primary"
            style={{ padding: '14px 28px', display: 'flex', alignItems: 'center', gap: 10, opacity: generating ? 0.7 : 1 }}
          >
            {generating ? (
              <>
                <div style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin-slow 0.7s linear infinite' }} />
                <span>Generating plan...</span>
              </>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Brain size={18} /> Generate New Plan
              </span>
            )}
          </button>
        </div>

        {error && (
          <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 12, padding: '14px 20px', marginBottom: 24, color: '#f87171', fontSize: 14 }}>
            {error}
          </div>
        )}

        {/* Empty State */}
        {plans.length === 0 && !generating && (
          <div className="glass" style={{ borderRadius: 24, padding: '80px 40px', textAlign: 'center' }}>
            <div style={{ width: 80, height: 80, borderRadius: 24, background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
              <ChefHat size={40} color="rgba(34,197,94,0.3)" />
            </div>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 10 }}>No Meal Plans Yet</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, maxWidth: 400, margin: '0 auto 28px', lineHeight: 1.7 }}>
              Click "Generate New Plan" to create your first AI-powered personalized meal plan based on your caloric needs and dietary preferences.
            </p>
            <button onClick={handleGenerate} className="btn-primary" style={{ padding: '12px 32px' }}>
              <span>✨ Generate My First Plan</span>
            </button>
          </div>
        )}

        {/* Plans List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {plans.map((plan: any) => (
            <div key={plan._id} className="glass" style={{ borderRadius: 24, overflow: 'hidden' }}>
              {/* Plan Header */}
              <div style={{
                padding: '20px 28px', borderBottom: '1px solid var(--border)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12,
                background: 'rgba(34,197,94,0.02)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Calendar size={18} color="var(--green-bright)" />
                  </div>
                  <div>
                    <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: 'var(--text-primary)', fontSize: 15 }}>
                      {new Date(plan.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </h2>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                      Target: <span style={{ color: 'var(--green-bright)', fontWeight: 600 }}>{Math.round(plan.targetCalories)} kcal</span>
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8 }}>
                  {[
                    { label: 'C', val: Math.round(plan.nutrients.carbohydrates), color: '#fbbf24', bg: 'rgba(251,191,36,0.08)', border: 'rgba(251,191,36,0.2)' },
                    { label: 'F', val: Math.round(plan.nutrients.fat), color: '#f87171', bg: 'rgba(248,113,113,0.08)', border: 'rgba(248,113,113,0.2)' },
                    { label: 'P', val: Math.round(plan.nutrients.protein), color: '#3b82f6', bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.2)' },
                  ].map(macro => (
                    <div key={macro.label} className="macro-pill" style={{ background: macro.bg, border: `1px solid ${macro.border}`, color: macro.color }}>
                      {macro.label}: {macro.val}g
                    </div>
                  ))}
                  {plan.cuisine && (
                    <div style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)', color: 'var(--green-bright)', padding: '6px 12px', borderRadius: 6, fontSize: 12, fontWeight: 600 }}>
                      🇮🇳 {plan.cuisine.startsWith('indian-')
                        ? `Indian ${plan.cuisine.split('-')[1].replace(/^(\w)/, c => c.toUpperCase())}`
                        : plan.cuisine.replace(/^(\w)/, c => c.toUpperCase())}
                    </div>
                  )}
                
                </div>
              </div>

              {/* Meals Grid */}
              <div style={{ padding: '24px 28px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
                {plan.meals.map((meal: any, idx: number) => (
                  <a
                    key={`${plan._id}-${meal.id}-${idx}`}
                    href={meal.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="meal-card"
                    style={{ display: 'block', textDecoration: 'none' }}
                  >
                    <div style={{ height: 160, overflow: 'hidden', position: 'relative' }}>
                      <img
                        src={`https://spoonacular.com/recipeImages/${meal.id}-312x231.${meal.imageType || 'jpg'}`}
                        alt={meal.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=400'; }}
                      />
                      <div style={{
                        position: 'absolute', inset: 0,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)',
                      }} />
                      <div style={{
                        position: 'absolute', top: 10, left: 10,
                        padding: '4px 10px', borderRadius: 99, fontSize: 11, fontWeight: 700,
                        background: `${mealColors[idx]}20`, border: `1px solid ${mealColors[idx]}40`, color: mealColors[idx],
                        backdropFilter: 'blur(8px)',
                      }}>
                        {mealLabels[idx] || `Meal ${idx + 1}`}
                      </div>
                    </div>
                    <div style={{ padding: '14px 16px' }}>
                      <h3 style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: 14, lineHeight: 1.4, marginBottom: 10, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {meal.title}
                      </h3>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-muted)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Clock size={12} /> {meal.readyInMinutes} min
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Utensils size={12} /> {meal.servings} srv
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}