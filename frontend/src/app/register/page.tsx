"use client";

import React, { useState, useContext } from 'react';
import { AuthContext } from '@/context/AuthContext';
import api from '@/lib/axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Utensils, Mail, Lock, AlertCircle } from 'lucide-react';

export default function RegisterPage() {
  const [email, setEmail]                 = useState('');
  const [password, setPassword]           = useState('');
  const [confirmPassword, setConfirm]     = useState('');
  const [error, setError]                 = useState('');
  const [loading, setLoading]             = useState(false);
  const { login } = useContext(AuthContext);
  const router    = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) return setError('Passwords do not match.');
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/auth/register', { email, password });
      login(res.data.token, { _id: res.data._id, email: res.data.email });
      router.push('/onboarding');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const Field = ({ label, type, value, onChange, placeholder }: any) => (
    <div>
      <label style={{ display:'block', fontSize:13, fontWeight:600, color:'var(--text-secondary)', marginBottom:8, letterSpacing:'0.04em' }}>{label}</label>
      <div style={{ position:'relative' }}>
        {type === 'email'
          ? <Mail   size={16} color="var(--text-muted)" style={{ position:'absolute', left:16, top:'50%', transform:'translateY(-50%)', pointerEvents:'none' }} />
          : <Lock   size={16} color="var(--text-muted)" style={{ position:'absolute', left:16, top:'50%', transform:'translateY(-50%)', pointerEvents:'none' }} />
        }
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          required
          placeholder={placeholder}
          style={{ width:'100%', background:'rgba(255, 248, 231, 0.6)', border:'1px solid var(--border)', color:'var(--text-primary)', borderRadius:12, padding:'14px 16px 14px 44px', fontSize:15, outline:'none', fontFamily:'inherit', transition:'border-color .2s' }}
          onFocus={e => e.currentTarget.style.borderColor='var(--border-hover)'}
          onBlur={e  => e.currentTarget.style.borderColor='var(--border)'}
        />
      </div>
    </div>
  );

  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg)', padding:'24px', position:'relative', overflow:'hidden' }}>

      <div style={{ position:'absolute', top:'-20%', right:'-10%', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle, rgba(255, 107, 107, 0.07) 0%, transparent 70%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:'-20%', left:'-10%',  width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle, rgba(255, 184, 77, 0.05) 0%, transparent 70%)', pointerEvents:'none' }} />

      <div style={{ width:'100%', maxWidth:460, position:'relative', zIndex:1 }}>

        <div style={{ textAlign:'center', marginBottom:40 }}>
          <Link href="/" style={{ display:'inline-flex', alignItems:'center', gap:10, textDecoration:'none' }}>
            <div style={{ width:44, height:44, background:'linear-gradient(135deg,#FFB84D,#FF8B5E)', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Utensils size={22} color="white" />
            </div>
            <span style={{ fontFamily:"'Syne',sans-serif", fontSize:24, fontWeight:800, color:'var(--text-primary)' }}>
              Nutri<span style={{ background:'linear-gradient(135deg,#FFB84D,#FF6B6B)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>AI</span>
            </span>
          </Link>
        </div>

        <div className="glass" style={{ borderRadius:24, padding:'40px 36px', border:'1px solid rgba(255, 107, 107, 0.15)' }}>
          <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:28, fontWeight:800, color:'var(--text-primary)', marginBottom:8 }}>Create your account</h1>
          <p style={{ fontSize:15, color:'var(--text-muted)', marginBottom:32 }}>Start your AI-powered nutrition journey</p>

          {error && (
            <div style={{ display:'flex', alignItems:'center', gap:10, background:'rgba(255,107,107,0.08)', border:'1px solid rgba(255,107,107,0.2)', borderRadius:12, padding:'12px 16px', marginBottom:24 }}>
              <AlertCircle size={16} color="#FF6B6B" style={{ flexShrink:0 }} />
              <span style={{ fontSize:14, color:'#FF6B6B' }}>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:20 }}>
            <Field label="EMAIL"            type="email"    value={email}           onChange={setEmail}    placeholder="you@example.com" />
            <Field label="PASSWORD"         type="password" value={password}        onChange={setPassword} placeholder="Min 8 characters" />
            <Field label="CONFIRM PASSWORD" type="password" value={confirmPassword} onChange={setConfirm}  placeholder="Repeat password" />

            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{ width:'100%', padding:'15px', fontSize:15, marginTop:8, opacity: loading ? 0.7 : 1, background:'linear-gradient(135deg,#FFB84D,#FF6B6B)' }}
            >
              {loading ? (
                <span style={{ display:'flex', alignItems:'center', gap:8, justifyContent:'center' }}>
                  <span style={{ width:16, height:16, border:'2px solid rgba(255,255,255,0.3)', borderTopColor:'white', borderRadius:'50%', display:'inline-block', animation:'spin-slow .8s linear infinite' }} />
                  Creating account…
                </span>
              ) : 'Create Account →'}
            </button>
          </form>

          <p style={{ textAlign:'center', fontSize:14, color:'var(--text-muted)', marginTop:28 }}>
            Already have an account?{' '}
            <Link href="/login" style={{ color:'var(--accent-primary)', fontWeight:600 }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}