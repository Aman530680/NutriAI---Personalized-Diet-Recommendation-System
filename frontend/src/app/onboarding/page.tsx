"use client";

import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '@/context/AuthContext';
import api from '@/lib/axios';
import { useRouter } from 'next/navigation';
import { Utensils, AlertCircle, User, Ruler, Weight, Zap, Target, ShieldAlert, Leaf } from 'lucide-react';

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'rgba(15,30,20,0.8)',
  border: '1px solid var(--border)',
  color: 'var(--text-primary)',
  borderRadius: 12,
  padding: '13px 16px',
  fontSize: 15,
  outline: 'none',
  fontFamily: 'inherit',
  transition: 'border-color .2s',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 13,
  fontWeight: 600,
  color: 'var(--text-secondary)',
  marginBottom: 8,
  letterSpacing: '0.04em',
};

export default function OnboardingPage() {
  const { user, loading } = useContext(AuthContext);
  const router = useRouter();

  const [formData, setFormData] = useState({
    age: '', gender: 'male', height: '', weight: '',
    activityLevel: '3', fitnessGoal: 'maintain',
    allergies: '', dietaryPreferences: '',
    cuisinePreference: 'indian-north', dislikedFoods: '', spiceLevel: 'medium'
  });
  const [error, setError]  = useState('');
  const [saving, setSaving]       = useState(false);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
      setError('');
    try {
      const payload = {
        ...formData,
        age: parseInt(formData.age, 10),
        height: parseInt(formData.height, 10),
        weight: parseInt(formData.weight, 10),
        activityLevel: parseInt(formData.activityLevel, 10),
        allergies: formData.allergies ? formData.allergies.split(',').map(a => a.trim()) : [],
        dietaryPreferences: formData.dietaryPreferences ? formData.dietaryPreferences.split(',').map(d => d.trim()) : [],
        cuisinePreference: formData.cuisinePreference,
        dislikedFoods: formData.dislikedFoods ? formData.dislikedFoods.split(',').map(f => f.trim()) : [],
        spiceLevel: formData.spiceLevel
      };
      const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('Request timed out after 15s')), 15000));
      await Promise.race([api.post('/profile', payload), timeout]);
      await Promise.race([api.post('/mealplan/generate'), timeout]);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Setup failed.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg)' }}>
      <div style={{ width:40, height:40, border:'2px solid var(--border)', borderTopColor:'var(--accent-primary)', borderRadius:'50%', animation:'spin-slow .8s linear infinite' }} />
    </div>
  );

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', padding:'48px 24px', position:'relative', overflow:'hidden' }}>

      {/* Background glows */}
      <div style={{ position:'fixed', top:'-10%', right:'-10%', width:600, height:600, borderRadius:'50%', background:'radial-gradient(circle, rgba(255,184,77,0.06) 0%, transparent 70%)', pointerEvents:'none', zIndex:0 }} />

      <div style={{ maxWidth:680, margin:'0 auto', position:'relative', zIndex:1 }}>

        {/* Header */}
        <div style={{ textAlign:'center', marginBottom:40 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:10, marginBottom:24 }}>
            <div style={{ width:44, height:44, background:'linear-gradient(135deg,#FFB84D,#FF8B5E)', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Utensils size={22} color="white" />
            </div>
            <span style={{ fontFamily:"'Syne',sans-serif", fontSize:24, fontWeight:800, color:'var(--text-primary)' }}>
              Nutri<span style={{ color:'var(--accent-primary)' }}>AI</span>
            </span>
          </div>
          <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:'clamp(28px,4vw,40px)', fontWeight:800, color:'var(--text-primary)', marginBottom:12 }}>
            Set up your profile
          </h1>
          <p style={{ fontSize:16, color:'var(--text-muted)' }}>We'll use this to calculate your perfect nutrition targets</p>
        </div>

        {/* Progress bar decoration */}
        <div style={{ height:3, background:'var(--border)', borderRadius:99, marginBottom:40, overflow:'hidden' }}>
          <div style={{ height:'100%', width:'30%', background:'linear-gradient(90deg,#FFB84D,#FF8B5E)', borderRadius:99 }} />
        </div>

        <div className="glass" style={{ borderRadius:24, padding:'40px 36px' }}>
          {error && (
            <div style={{ display:'flex', alignItems:'center', gap:10, background:'rgba(248,113,113,0.08)', border:'1px solid rgba(248,113,113,0.2)', borderRadius:12, padding:'12px 16px', marginBottom:28 }}>
              <AlertCircle size={16} color="#f87171" style={{ flexShrink:0 }} />
              <span style={{ fontSize:14, color:'#f87171' }}>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:28 }}>

            {/* Section: Basic Metrics */}
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:20 }}>
                <User size={16} color="var(--accent-primary)" />
                <span style={{ fontFamily:"'Syne',sans-serif", fontSize:13, fontWeight:700, color:'var(--accent-primary)', letterSpacing:'0.08em', textTransform:'uppercase' }}>Basic Metrics</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label style={labelStyle}>AGE</label>
                  <input type="number" name="age" value={formData.age} onChange={handleChange} required min="15" max="100" placeholder="e.g. 28" style={inputStyle}
                    onFocus={e => e.currentTarget.style.borderColor='var(--border-hover)'}
                    onBlur={e  => e.currentTarget.style.borderColor='var(--border)'}
                  />
                </div>
                <div>
                  <label style={labelStyle}>GENDER</label>
                  <select name="gender" value={formData.gender} onChange={handleChange} style={{ ...inputStyle, appearance:'none', cursor:'pointer' }}
                    onFocus={e => e.currentTarget.style.borderColor='var(--border-hover)'}
                    onBlur={e  => e.currentTarget.style.borderColor='var(--border)'}
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>HEIGHT (cm)</label>
                  <input type="number" name="height" value={formData.height} onChange={handleChange} required min="100" max="250" placeholder="e.g. 175" style={inputStyle}
                    onFocus={e => e.currentTarget.style.borderColor='var(--border-hover)'}
                    onBlur={e  => e.currentTarget.style.borderColor='var(--border)'}
                  />
                </div>
                <div>
                  <label style={labelStyle}>WEIGHT (kg)</label>
                  <input type="number" name="weight" value={formData.weight} onChange={handleChange} required min="30" max="300" placeholder="e.g. 70" style={inputStyle}
                    onFocus={e => e.currentTarget.style.borderColor='var(--border-hover)'}
                    onBlur={e  => e.currentTarget.style.borderColor='var(--border)'}
                  />
                </div>
              </div>
            </div>

            <div style={{ height:1, background:'var(--border)' }} />

            {/* Section: Goals */}
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:20 }}>
                <Target size={16} color="var(--accent-primary)" />
                <span style={{ fontFamily:"'Syne',sans-serif", fontSize:13, fontWeight:700, color:'var(--accent-primary)', letterSpacing:'0.08em', textTransform:'uppercase' }}>Goals & Activity</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label style={labelStyle}>ACTIVITY LEVEL</label>
                  <select name="activityLevel" value={formData.activityLevel} onChange={handleChange} style={{ ...inputStyle, appearance:'none', cursor:'pointer' }}
                    onFocus={e => e.currentTarget.style.borderColor='var(--border-hover)'}
                    onBlur={e  => e.currentTarget.style.borderColor='var(--border)'}
                  >
                    <option value="1">Sedentary (office job)</option>
                    <option value="2">Lightly active (1-3 days/wk)</option>
                    <option value="3">Moderately active (3-5 days/wk)</option>
                    <option value="4">Very active (6-7 days/wk)</option>
                    <option value="5">Extremely active (athlete)</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>FITNESS GOAL</label>
                  <select name="fitnessGoal" value={formData.fitnessGoal} onChange={handleChange} style={{ ...inputStyle, appearance:'none', cursor:'pointer' }}
                    onFocus={e => e.currentTarget.style.borderColor='var(--border-hover)'}
                    onBlur={e  => e.currentTarget.style.borderColor='var(--border)'}
                  >
                    <option value="loss">Weight Loss</option>
                    <option value="maintain">Maintain Weight</option>
                    <option value="gain">Weight / Muscle Gain</option>
                  </select>
                </div>
              </div>
            </div>

            <div style={{ height:1, background:'var(--border)' }} />

            {/* Section: Dietary */}
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:20 }}>
                <Leaf size={16} color="var(--accent-primary)" />
                <span style={{ fontFamily:"'Syne',sans-serif", fontSize:13, fontWeight:700, color:'var(--accent-primary)', letterSpacing:'0.08em', textTransform:'uppercase' }}>Dietary Preferences</span>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                <div>
                  <label style={labelStyle}>ALLERGIES <span style={{ color:'var(--text-muted)', fontWeight:400, textTransform:'none', letterSpacing:0 }}>(comma separated)</span></label>
                  <input type="text" name="allergies" value={formData.allergies} onChange={handleChange} placeholder="e.g. peanut, dairy, gluten" style={inputStyle}
                    onFocus={e => e.currentTarget.style.borderColor='var(--border-hover)'}
                    onBlur={e  => e.currentTarget.style.borderColor='var(--border)'}
                  />
                </div>
                <div>
                  <label style={labelStyle}>DIETARY PREFERENCES <span style={{ color:'var(--text-muted)', fontWeight:400, textTransform:'none', letterSpacing:0 }}>(comma separated)</span></label>
                  <input type="text" name="dietaryPreferences" value={formData.dietaryPreferences} onChange={handleChange} placeholder="e.g. vegan, keto, vegetarian" style={inputStyle}
                    onFocus={e => e.currentTarget.style.borderColor='var(--border-hover)'}
                    onBlur={e  => e.currentTarget.style.borderColor='var(--border)'}
                  />
                </div>
              </div>
            </div>

            <div style={{ height:1, background:'var(--border)' }} />

            {/* Section: Food Preferences (Indian Focus) */}
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:20 }}>
                <Utensils size={16} color="var(--accent-primary)" />
                <span style={{ fontFamily:"'Syne',sans-serif", fontSize:13, fontWeight:700, color:'var(--accent-primary)', letterSpacing:'0.08em', textTransform:'uppercase' }}>Food Preferences</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label style={labelStyle}>CUISINE PREFERENCE</label>
                  <select name="cuisinePreference" value={formData.cuisinePreference} onChange={handleChange} style={{ ...inputStyle, appearance:'none', cursor:'pointer' }}
                    onFocus={e => e.currentTarget.style.borderColor='var(--border-hover)'}
                    onBlur={e  => e.currentTarget.style.borderColor='var(--border)'}
                  >
                    <optgroup label="Indian Regional">
                      <option value="indian-north">North Indian (Punjabi, Mughlai)</option>
                      <option value="indian-south">South Indian (Tamil, Telangana, Karnataka)</option>
                      <option value="indian-east">East Indian (Bengali, Assamese)</option>
                      <option value="indian-west">West Indian (Gujarati, Maharashtrian)</option>
                    </optgroup>
                    <optgroup label="International">
                      <option value="italian">Italian</option>
                      <option value="chinese">Chinese</option>
                      <option value="mexican">Mexican</option>
                      <option value="asian">Asian</option>
                      <option value="mediterranean">Mediterranean</option>
                      <option value="american">American</option>
                    </optgroup>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>SPICE LEVEL</label>
                  <select name="spiceLevel" value={formData.spiceLevel} onChange={handleChange} style={{ ...inputStyle, appearance:'none', cursor:'pointer' }}
                    onFocus={e => e.currentTarget.style.borderColor='var(--border-hover)'}
                    onBlur={e  => e.currentTarget.style.borderColor='var(--border)'}
                  >
                    <option value="mild">Mild</option>
                    <option value="medium">Medium</option>
                    <option value="spicy">Spicy</option>
                    <option value="very spicy">Very Spicy</option>
                  </select>
                </div>
              </div>
              <div style={{ marginTop:16 }}>
                <label style={labelStyle}>DISLIKED FOODS <span style={{ color:'var(--text-muted)', fontWeight:400, textTransform:'none', letterSpacing:0 }}>(comma separated)</span></label>
                <input type="text" name="dislikedFoods" value={formData.dislikedFoods} onChange={handleChange} placeholder="e.g. beef, mushrooms, olives" style={inputStyle}
                  onFocus={e => e.currentTarget.style.borderColor='var(--border-hover)'}
                  onBlur={e  => e.currentTarget.style.borderColor='var(--border)'}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="btn-primary"
              style={{ width:'100%', padding:'16px', fontSize:16, marginTop:8, opacity: saving ? 0.7 : 1 }}
            >
              {saving ? (
                <span style={{ display:'flex', alignItems:'center', gap:10, justifyContent:'center' }}>
                  <span style={{ width:18, height:18, border:'2px solid rgba(255,255,255,0.3)', borderTopColor:'white', borderRadius:'50%', display:'inline-block', animation:'spin-slow .8s linear infinite' }} />
                  Setting up your plan…
                </span>
              ) : 'Complete Setup & Generate Plan →'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}