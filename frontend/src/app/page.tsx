"use client";
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Brain, Activity, Utensils, ShieldCheck, Zap, Target, TrendingUp, Star } from 'lucide-react';

/* ─── Floating Food Emoji ─── */
function FloatingFood({ emoji, style, animClass }: { emoji: string; style: React.CSSProperties; animClass: string }) {
  return (
    <span
      className={`absolute select-none pointer-events-none text-4xl ${animClass}`}
      style={{ opacity: 0.18, ...style }}
    >
      {emoji}
    </span>
  );
}

/* ─── Animated Counter ─── */
function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const duration = 2000;
        const step = (ts: number) => {
          if (!start) start = ts;
          const progress = Math.min((ts - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * target));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        observer.disconnect();
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

/* ─── Data ─── */
const foods = [
  { emoji: '🥑', top: '10%', left: '5%',  delay: '0s',   anim: 'animate-float'  },
  { emoji: '🍎', top: '20%', right: '8%', delay: '1s',   anim: 'animate-float2' },
  { emoji: '🥦', top: '55%', left: '3%',  delay: '2s',   anim: 'animate-float3' },
  { emoji: '🍋', bottom:'15%',right: '5%',delay: '0.5s', anim: 'animate-float'  },
  { emoji: '🫐', top: '75%', left: '8%',  delay: '1.5s', anim: 'animate-float2' },
  { emoji: '🥕', top: '35%', right: '4%', delay: '3s',   anim: 'animate-float3' },
  { emoji: '🍇', bottom:'30%',left: '2%', delay: '2.5s', anim: 'animate-float'  },
  { emoji: '🌿', top: '5%',  right: '20%',delay: '1.2s', anim: 'animate-float3' },
];

const features = [
  { icon: Brain,     color: '#FFB84D', bg: 'rgba(255, 184, 77, 0.1)',   tag: 'ML Powered',   title: 'Intelligent Macro Prediction',   desc: 'Advanced ML models analyze your biometrics, lifestyle, and goals to calculate your perfect macro distribution — protein, carbs, and fats calibrated just for you.' },
  { icon: Utensils,  color: '#FF8B5E', bg: 'rgba(255, 139, 94, 0.1)',  tag: 'Real Recipes',  title: 'Gemini Recipe Engine',        desc: 'Discover AI-generated recipes matched to your exact caloric needs, allergies, and dietary preferences like Keto, Vegan, Mediterranean, and more.' },
  { icon: Activity,  color: '#FFA94D', bg: 'rgba(255, 169, 77, 0.1)',  tag: 'Daily Tracking',title: 'Precision Nutrition Tracking',     desc: 'Log every meal with a beautiful dashboard. Watch your macros stack up in real time with animated progress rings and weekly trend charts.' },
  { icon: Target,    color: '#FF6B6B', bg: 'rgba(255, 107, 107, 0.1)', tag: 'Goal-Driven',   title: 'BMR & TDEE Calculation',           desc: 'We compute your Basal Metabolic Rate and Total Daily Energy Expenditure using the Mifflin-St Jeor formula, adjusting for your activity level and fitness goal.' },
  { icon: ShieldCheck,color:'#FFB84D', bg: 'rgba(255, 184, 77, 0.1)', tag: 'Safe & Secure', title: 'Allergy-Aware Planning',           desc: 'All meal recommendations are filtered against your allergy profile. We ensure you never encounter foods that could harm you.' },
  { icon: TrendingUp, color:'#FF8B5E', bg: 'rgba(255, 139, 94, 0.1)',  tag: 'Analytics',     title: 'Weekly Progress Insights',         desc: 'Visualize your nutritional journey with interactive bar charts and trend lines. Celebrate consistency and spot patterns with at-a-glance analytics.' },
];

const steps = [
  { num: '01', title: 'Create Your Profile',   desc: 'Enter your age, height, weight, activity level, and fitness goals. Our system processes your biometrics instantly.' },
  { num: '02', title: 'AI Generates Your Plan', desc: "Our ML model predicts your ideal macro split. Spoonacular's recipe engine assembles your personalized daily meal plan." },
  { num: '03', title: 'Eat & Track Daily',      desc: 'Follow your plan, log everything you eat, and watch your nutrition data populate in real-time on your dashboard.' },
  { num: '04', title: 'Adapt & Progress',       desc: 'Regenerate plans as your body changes. Your recommendations evolve with you — week by week, goal by goal.' },
];

/* ══════════════════════════════════════════
   PAGE
══════════════════════════════════════════ */
export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{ background: 'var(--bg)', fontFamily: "'DM Sans', sans-serif", minHeight: '100vh' }}>

      {/* ══ NAV ══ */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          padding: scrolled ? '12px 0' : '20px 0',
          background: scrolled ? 'rgba(254, 249, 240, 0.96)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255, 140, 0, 0.15)' : 'none',
        }}
      >
        {/* ↓ max-w-7xl + px-6 centres content and adds side padding */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div style={{ width:36, height:36, background:'linear-gradient(135deg,#FFB84D,#FF8B5E)', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Utensils size={18} color="white" />
            </div>
            <span style={{ fontSize:'clamp(16px,3vw,20px)', fontWeight:800, color:'var(--text-primary)', fontFamily:"'Syne',sans-serif" }}>
              Nutri<span style={{ background:'linear-gradient(135deg,#FFB84D,#FF6B6B)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>AI</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {['Features','How It Works','About'].map(item => (
              <a key={item} href={`#${item.toLowerCase().replace(/\s+/g,'-')}`} className="nav-link" style={{ color:'var(--text-secondary)', fontSize:14, fontWeight:500, transition:'color 0.3s', cursor:'pointer' }} onMouseEnter={e => e.currentTarget.style.color='var(--accent-primary)'} onMouseLeave={e => e.currentTarget.style.color='var(--text-secondary)'}>{item}</a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/login" className="btn-ghost" style={{ padding:'8px 16px', fontSize:'13px', color:'var(--text-secondary)', border:'1px solid var(--border)', borderRadius:8, transition:'all 0.3s' }}>Sign In</Link>
            <Link href="/register" className="btn-primary" style={{ padding:'8px 20px', fontSize:'13px', background:'linear-gradient(135deg,#FFB84D,#FF6B6B)', color:'white', borderRadius:8, fontWeight:600, transition:'all 0.3s' }}>Get Started →</Link>
          </div>
        </div>
      </nav>

      {/* ══ HERO ══ */}
      <section className="relative min-h-screen flex items-center overflow-hidden" id="hero">
        {/* Mesh background */}
        <div style={{ position:'absolute', inset:0, background:`
          radial-gradient(ellipse 80% 60% at 50% -10%, rgba(255, 107, 107, 0.12) 0%, transparent 70%),
          radial-gradient(ellipse 40% 50% at 80% 60%, rgba(255, 184, 77, 0.08) 0%, transparent 60%),
          radial-gradient(ellipse 30% 40% at 10% 80%, rgba(255, 230, 109, 0.05) 0%, transparent 60%)
        ` }} />

        {/* Grid lines */}
        <div style={{ position:'absolute', inset:0, backgroundImage:`linear-gradient(rgba(255, 107, 107, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 107, 107, 0.03) 1px, transparent 1px)`, backgroundSize:'80px 80px' }} />

        {/* Floating foods */}
        {foods.map((f, i) => (
          <FloatingFood key={i} emoji={f.emoji}
            style={{ top:(f as any).top, bottom:(f as any).bottom, left:(f as any).left, right:(f as any).right, animationDelay:f.delay }}
            animClass={f.anim}
          />
        ))}

        {/* Pulsing orb */}
        <div style={{ position:'absolute', top:'20%', right:'5%', width:'clamp(200px, 50vw, 400px)', height:'clamp(200px, 50vw, 400px)', pointerEvents:'none' }}>
          <div style={{ position:'absolute', inset:0, borderRadius:'50%', background:'radial-gradient(circle, rgba(255, 107, 107, 0.08) 0%, transparent 70%)', animation:'blob 8s ease-in-out infinite' }} />
          {[0,1,2].map(i => (
            <div key={i} style={{ position:'absolute', inset:`${i*40}px`, borderRadius:'50%', border:'1px solid rgba(255, 107, 107, 0.06)', animation:`pulse-ring ${2+i}s ease-out infinite`, animationDelay:`${i*0.6}s` }} />
          ))}
        </div>

        {/* Hero content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-20 sm:pb-24 w-full">
          <div style={{ maxWidth: 'min(680px, 90vw)' }}>
            {/* Tag */}
            <div className="section-tag animate-fade-in" style={{ animationFillMode:'both', color:'var(--accent-primary)', background:'rgba(255, 107, 107, 0.1)', width:'fit-content' }}>
              <Zap size={10} /> AI + Nutrition Science
            </div>

            {/* Headline */}
            <h1
              className="animate-slide-up"
              style={{
                fontFamily:"'Syne',sans-serif",
                fontSize:'clamp(32px,6vw,72px)',
                fontWeight:800,
                lineHeight:1.1,
                letterSpacing:'-0.03em',
                color:'var(--text-primary)',
                marginBottom:'clamp(20px,3vw,28px)',
                animationDelay:'0.1s',
                animationFillMode:'both',
                opacity:0,
              }}
            >
              Get Your<br />
              <span className="grad-text glow-text">AI-Powered</span><br />
              Personalized<br />Diet Plan
            </h1>

            <p className="animate-slide-up" style={{ fontSize:'clamp(16px,3vw,18px)', lineHeight:1.7, color:'var(--text-muted)', maxWidth:520, marginBottom:'clamp(30px,4vw,48px)', animationDelay:'0.25s', animationFillMode:'both', opacity:0 }}>
              Stop guessing your macros. Our machine learning model analyzes your unique biometrics
              and fitness goals to craft perfectly calibrated meal plans — in seconds.
            </p>

            <div className="flex flex-wrap gap-3 sm:gap-4 animate-slide-up" style={{ animationDelay:'0.4s', animationFillMode:'both', opacity:0 }}>
              <Link href="/register" className="btn-primary" style={{ fontSize:'clamp(14px, 2vw, 16px)', padding:'12px 28px sm:12px 40px'.replace('sm:', ''), background:'linear-gradient(135deg,#FFB84D,#FF6B6B)', color:'white', borderRadius:8, fontWeight:600, whiteSpace:'nowrap' }}>Generate My Diet Plan</Link>
              <a href="#how-it-works" className="btn-ghost" style={{ fontSize:'clamp(14px, 2vw, 16px)', padding:'12px 24px', border:'1px solid var(--border)', color:'var(--text-secondary)', borderRadius:8, whiteSpace:'nowrap' }}>See How It Works</a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4 sm:gap-6 mt-8 sm:mt-12 animate-fade-in flex-wrap" style={{ animationDelay:'0.6s', animationFillMode:'both', opacity:0 }}>
              <div style={{ display:'flex', marginLeft:0 }}>
                {['🧑‍💻','👩‍🍳','🏃‍♂️','💪'].map((e, i) => (
                  <div key={i} style={{ width:'clamp(28px, 5vw, 36px)', height:'clamp(28px, 5vw, 36px)', borderRadius:'50%', background:`linear-gradient(135deg, rgba(255, 184, 77, 0.2), rgba(255, 107, 107, 0.1))`, border:'2px solid var(--bg)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'clamp(12px, 3vw, 16px)', marginLeft: i===0?0:-10 }}>{e}</div>
                ))}
              </div>
              <div>
                <div style={{ display:'flex', gap:2, marginBottom:4 }}>
                  {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="var(--accent-primary)" color="var(--accent-primary)" />)}
                </div>
                <p style={{ fontSize:'clamp(12px, 2vw, 13px)', color:'var(--text-muted)' }}>Trusted by health enthusiasts</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ STATS ══ */}
      <section style={{ padding:'clamp(40px, 8vw, 80px) 0', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)', background:'rgba(255, 230, 109, 0.03)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
            {[
              { val:50,    suffix:'+', label:'Diet Profiles Supported' },
              { val:98,    suffix:'%', label:'ML Prediction Accuracy'  },
              { val:10000, suffix:'+', label:'Recipes in Database'      },
              { val:3,     suffix:'s', label:'Plan Generated In'        },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div style={{ fontFamily:"'Syne',sans-serif", fontSize:'clamp(28px,5vw,48px)', fontWeight:800, color:'var(--accent-primary)', lineHeight:1 }}>
                  <AnimatedCounter target={stat.val} suffix={stat.suffix} />
                </div>
                <p style={{ color:'var(--text-muted)', fontSize:'clamp(12px,2vw,14px)', marginTop:8 }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FEATURES ══ */}
      <section id="features" style={{ padding:'clamp(60px, 10vw, 120px) 0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div style={{ textAlign:'center', marginBottom:'clamp(40px, 8vw, 80px)' }}>
            <div className="section-tag" style={{ justifyContent:'center', color:'var(--accent-primary)', background:'rgba(255, 107, 107, 0.1)', width:'fit-content', margin:'0 auto' }}><Zap size={10} /> Core Features</div>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:'clamp(28px,5vw,48px)', fontWeight:800, letterSpacing:'-0.02em', color:'var(--text-primary)', marginTop:16 }}>
              Everything you need to<br /><span className="grad-text">eat smarter</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="glass" style={{ borderRadius:16, padding:'clamp(20px, 5vw, 32px)', transition:'all .4s cubic-bezier(.16,1,.3,1)', cursor:'default', border:`1px solid ${f.color}20` }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform='translateY(-4px)'; el.style.boxShadow=`0 12px 40px rgba(0,0,0,.08),0 0 0 1px ${f.color}30`; el.style.borderColor=`${f.color}40`; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform=''; el.style.boxShadow=''; el.style.borderColor=`${f.color}20`; }}
                >
                  <div style={{ width:48, height:48, borderRadius:12, background:f.bg, border:`1px solid ${f.color}30`, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:16 }}>
                    <Icon size={20} color={f.color} />
                  </div>
                  <div style={{ display:'inline-block', fontSize:'10px', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:f.color, background:`${f.color}15`, borderRadius:99, padding:'4px 10px', marginBottom:12 }}>{f.tag}</div>
                  <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:'clamp(16px, 3vw, 18px)', fontWeight:700, color:'var(--text-primary)', marginBottom:10 }}>{f.title}</h3>
                  <p style={{ fontSize:'clamp(13px, 2vw, 14px)', lineHeight:1.6, color:'var(--text-muted)' }}>{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ HOW IT WORKS ══ */}
      <section id="how-it-works" style={{ padding:'clamp(60px, 10vw, 120px) 0', background:'linear-gradient(180deg,transparent,rgba(255, 230, 109, 0.02),transparent)', borderTop:'1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div style={{ textAlign:'center', marginBottom:'clamp(40px, 8vw, 80px)' }}>
            <div className="section-tag" style={{ justifyContent:'center', color:'var(--accent-primary)', background:'rgba(255, 107, 107, 0.1)', width:'fit-content', margin:'0 auto' }}><Zap size={10} /> How It Works</div>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:'clamp(28px,5vw,48px)', fontWeight:800, letterSpacing:'-0.02em', color:'var(--text-primary)', marginTop:16 }}>
              From signup to results<br /><span className="grad-text">in four steps</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {steps.map((step, i) => (
              <div key={i} style={{ position:'relative' }}>
                <div className="glass" style={{ borderRadius:16, padding:'clamp(20px, 4vw, 28px)', height:'100%', border:'1px solid rgba(255, 107, 107, 0.15)' }}>
                  <div style={{ fontFamily:"'Syne',sans-serif", fontSize:'clamp(32px, 8vw, 48px)', fontWeight:800, lineHeight:1, color:'transparent', WebkitTextStroke:'1px rgba(255, 107, 107, 0.15)', marginBottom:16 }}>{step.num}</div>
                  <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:'clamp(15px, 3vw, 17px)', fontWeight:700, color:'var(--text-primary)', marginBottom:10 }}>{step.title}</h3>
                  <p style={{ fontSize:'clamp(13px, 2vw, 14px)', lineHeight:1.6, color:'var(--text-muted)' }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section id="about" style={{ padding:'clamp(60px, 10vw, 120px) 0' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div style={{ position:'relative', borderRadius:'clamp(16px, 4vw, 32px)', padding:'clamp(40px, 8vw, 80px) clamp(20px, 6vw, 40px)', background:'linear-gradient(135deg,rgba(255, 107, 107, 0.08),rgba(255, 184, 77, 0.04))', border:'1px solid rgba(255, 107, 107, 0.15)', overflow:'hidden' }}>
            <div style={{ position:'absolute', top:-60, right:-60, width:'clamp(200px, 30vw, 300px)', height:'clamp(200px, 30vw, 300px)', borderRadius:'50%', background:'radial-gradient(circle,rgba(255, 107, 107, 0.08),transparent 70%)' }} />
            <div style={{ position:'absolute', bottom:-60, left:-60, width:'clamp(200px, 30vw, 300px)', height:'clamp(200px, 30vw, 300px)', borderRadius:'50%', background:'radial-gradient(circle,rgba(255, 184, 77, 0.05),transparent 70%)' }} />

            <div className="section-tag" style={{ justifyContent:'center', position:'relative', color:'var(--accent-primary)', background:'rgba(255, 107, 107, 0.1)', width:'fit-content', margin:'0 auto' }}><Zap size={10} /> Start Today</div>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:'clamp(26px,5vw,44px)', fontWeight:800, color:'var(--text-primary)', marginBottom:'clamp(16px, 3vw, 20px)', position:'relative', marginTop:16 }}>
              Your optimal diet plan<br /><span className="grad-text">starts with one click</span>
            </h2>
            <p style={{ color:'var(--text-muted)', fontSize:'clamp(14px, 2.5vw, 16px)', marginBottom:'clamp(24px, 4vw, 40px)', position:'relative', lineHeight:1.6 }}>
              Join the community of health-conscious individuals who've taken control of their nutrition with AI-powered precision.
            </p>
            <div style={{ display:'flex', gap:'clamp(12px, 2vw, 16px)', justifyContent:'center', flexWrap:'wrap', position:'relative' }}>
              <Link href="/register" className="btn-primary" style={{ fontSize:'clamp(13px, 2vw, 16px)', padding:'clamp(10px, 2vw, 16px) clamp(20px, 4vw, 48px)', background:'linear-gradient(135deg,#FFB84D,#FF6B6B)', color:'white', borderRadius:8, fontWeight:600, whiteSpace:'nowrap' }}>Generate My Diet Plan</Link>
              <Link href="/login" className="btn-ghost" style={{ fontSize:'clamp(13px, 2vw, 16px)', padding:'clamp(10px, 2vw, 16px) clamp(16px, 4vw, 24px)', border:'1px solid var(--border)', color:'var(--text-secondary)', borderRadius:8, whiteSpace:'nowrap' }}>Already have an account</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ borderTop:'1px solid var(--border)', padding:'clamp(40px, 8vw, 60px) 0 clamp(24px, 4vw, 40px)', background:'rgba(255, 230, 109, 0.02)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-12 mb-8 sm:mb-12">
            <div className="md:col-span-2">
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:16 }}>
                <div style={{ width:32, height:32, background:'linear-gradient(135deg,#FFB84D,#FF8B5E)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <Utensils size={16} color="white" />
                </div>
                <span style={{ fontFamily:"'Syne',sans-serif", fontSize:'clamp(16px, 2vw, 18px)', fontWeight:800, color:'var(--text-primary)' }}>
                  Nutri<span style={{ background:'linear-gradient(135deg,#FFB84D,#FF6B6B)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>AI</span>
                </span>
              </div>
              <p style={{ fontSize:'clamp(13px, 2vw, 14px)', color:'var(--text-muted)', lineHeight:1.7, maxWidth:300 }}>
                AI-powered personalized diet planning. Eat smarter. Live healthier.
              </p>
              <p style={{ fontSize:'12px', color:'var(--text-muted)', marginTop:12, fontWeight:500 }}>
                Built with ❤️ by <span style={{ color:'var(--accent-primary)', fontWeight:700 }}>Aman Karn</span>
              </p>
            </div>
            {[
              { title:'Product', links:['Dashboard','Meal Plans','Tracking','Analytics'] },
              { title:'Company', links:['About','Features','How It Works','Privacy'] },
            ].map((col, i) => (
              <div key={i}>
                <h4 style={{ fontFamily:"'Syne',sans-serif", fontSize:'clamp(12px, 1.5vw, 13px)', fontWeight:700, color:'var(--text-secondary)', letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:12 }}>{col.title}</h4>
                <ul style={{ display:'flex', flexDirection:'column', gap:8 }}>
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" style={{ fontSize:'clamp(13px, 2vw, 14px)', color:'var(--text-muted)', transition:'color .2s' }}
                        onMouseEnter={e => (e.currentTarget.style.color='var(--accent-primary)')}
                        onMouseLeave={e => (e.currentTarget.style.color='var(--text-muted)')}
                      >{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{ borderTop:'1px solid var(--border)', paddingTop:'clamp(16px, 3vw, 24px)', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12, flexDirection:'row' }}>
            <p style={{ fontSize:'clamp(12px, 1.5vw, 13px)', color:'var(--text-muted)' }}>© {new Date().getFullYear()} <span style={{fontWeight:700}}>NutriAI by Aman Karn</span>. All rights reserved.</p>
            <p style={{ fontSize:'clamp(12px, 1.5vw, 13px)', color:'var(--text-muted)' }}>Built with Next.js · Gemini AI · ML-powered</p>
          </div>
        </div>
      </footer>
    </div>
  );
}