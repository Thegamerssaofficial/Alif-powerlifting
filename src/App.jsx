import React, { useState } from 'react';
import { InstagramEmbed } from 'react-social-media-embed';
import './App.css';

const lifts = [
    { id: 1, title: 'Squat - 210kg (463 lbs)', date: 'Feb 12, 2026', pr: true, igUrl: 'https://www.instagram.com/p/DUpOwMZjC8V/' },
    { id: 2, title: 'Deadlift - 215kg (474 lbs)', date: 'Sep 28, 2026', pr: true, igUrl: 'https://www.instagram.com/p/DdxwTY0T3PJ/' },
    { id: 3, title: 'Bench Press - 80kg (176 lbs)', date: 'Sep 21, 2025', pr: false, igUrl: 'https://www.instagram.com/p/DO2WJ4iDFLG/' },
    { id: 4, title: 'Squat - 200kg (440 lbs)', date: 'Sep 15, 2026', pr: false, igUrl: 'https://www.instagram.com/p/DdTwqpdTM2b/' },
    { id: 5, title: 'Deadlift - 200kg x 2 reps', date: 'Sep 17, 2026', pr: false, igUrl: 'https://www.instagram.com/p/DdYMu1PzJNj/' },
    { id: 6, title: 'Bench Press - 72.5kg x 3 reps', date: 'Aug 27, 2026', pr: false, igUrl: 'https://www.instagram.com/p/DOVqrJQjKKk/' },
  ];
const blocks = [
    {
      id: 1,
      name: 'Block 1: Hypertrophy',
      duration: '5 Weeks',
      volume: 'High Volume',
      intensity: 'Low Intensity',
      sbdScheme: '5 sets x 5 reps (High Volume / Low Intensity)',
      description: 'Building work capacity, muscle mass, and technical consistency on SBD.',
    },
    {
      id: 2,
      name: 'Block 2: Strength',
      duration: '4 Weeks',
      volume: 'Low Volume',
      intensity: 'Med–High Intensity',
      sbdScheme: '3 sets x 3 reps (Low Volume / Med-High Intensity)',
      description: 'Transitioning hypertrophy gains into maximal force production under heavier loads.',
    },
    {
      id: 3,
      name: 'Block 3: Peaking',
      duration: '4 Weeks',
      volume: 'Lowest Volume',
      intensity: 'Max Intensity',
      sbdScheme: '1 Heavy Rep or 2 x 2 (Lowest Volume / Max Intensity)',
      description: 'Dissipating fatigue and mastering maximal attempts. Ends with PR / Mock Meet!',
    }
  ];
const casualProgram = [
    {
      day: 'Day 1',
      title: 'Push day ',
      focus: 'Upper Body Primary(Chest, Shoulders, Triceps)',
      exercises: [
        { name: 'Bench Press', sets: '1 x 1 @ 8, 4 x 5 @ 75%' },
        { name: 'incline dumbbell Bench Press', sets: '4 x 8 @ 65%' },
        { name: 'Shoulder press', sets: '3 x 10 ' },
        { name: 'Rear Delt Flyes', sets: '3 x 12' },
        { name: 'lat raise', sets: '3 x 12' },
        { name: 'Tricep Extensions', sets: '3 x 12' },
        { name: 'Skull crushers', sets: '3 x 12' }
      ]
    },
    {
      day: 'Day 2',
      title: 'Squat, Deadlift & Accessories',
      focus: 'Squat priority and legs accessories',
      Ps: 'Light deadlift including alternatives',
      exercises: [
        { name: 'Comp Bench Press', sets: '1 x 1 @ 8, 5 x 4 @ 80%' },
        { name: 'Close Grip Bench', sets: '3 x 8 @ 70%' },
        { name: 'Chest Supported Rows', sets: '4 x 10' },
        { name: 'Tricep Extensions', sets: '3 x 12' }
      ]
    },
    {
      day: 'Day 3',
      title: 'Pull day with Bench Press & Accessories',
      focus: 'Full Body Power',
      exercises: [
        { name: 'Bench press', sets: '1 x 1 @ 8, 3 x 4 @ 80%' },
        { name: 'Tempo Squat (3-0-0)', sets: '3 x 6 @ 65%' },
        { name: 'Hamstring Curls', sets: '3 x 12' },
        { name: 'Lat Pulldowns', sets: '4 x 10' }
      ]
    },
    {
      day: 'Day 4',
      title: 'Rest & Active Recovery',
      focus: 'Recovery',
      isRest: true,
      exercises: [
        { name: 'Light Cardio', sets: '20-30 mins' },
        { name: 'Mobility Routine', sets: '15 mins' }
      ]
    },
    {
      day: 'Day 5',
      title: 'Lower Body Power & Accessories',
      focus: 'Deadlift priority and squat accessories ',
      exercises: [
        { name: 'Comp Deadlift', sets: '1 x 1 @ 8, 3 x 4 @ 80%' },
        { name: 'Tempo Squat (3-0-0)', sets: '3 x 6 @ 65%' },
        { name: 'Hamstring Curls', sets: '3 x 12' },
        { name: 'Lat Pulldowns', sets: '4 x 10' }
      ]
    },
    {
      day: 'Day 6',
      title: 'upper body power with Bench Press & Arm accessories',
      focus: 'Full Body Power',
      exercises: [
        { name: 'Comp Deadlift', sets: '1 x 1 @ 8, 3 x 4 @ 80%' },
        { name: 'Tempo Squat (3-0-0)', sets: '3 x 6 @ 65%' },
        { name: 'Hamstring Curls', sets: '3 x 12' },
        { name: 'Lat Pulldowns', sets: '4 x 10' }
      ]
    },
    {
      day: 'Day 7',
      title: 'Rest & Active Recovery',
      focus: 'Recovery',
      isRest: true,
      exercises: [
        { name: 'Light Cardio', sets: '20-30 mins' },
        { name: 'Mobility Routine', sets: '15 mins' }
      ]
    },
  ];
const techniques = [
    {
      lift: 'The Squat',
      description: 'Low bar back squat focusing on hip drive and maintaining a rigid core.',
      cues: ['Create a shelf with rear delts', 'Brace 360 degrees against the belt', 'Root feet into the floor (tripod foot)', 'Drive back into the bar out of the hole'],
      videoTitle: 'Squat Form Checklist'
    },
    {
      lift: 'The Bench Press',
      description: 'Comp bench setup with moderate arch and leg drive optimization.',
      cues: ['Squeeze shoulder blades together and down', 'Set feet flat and create tension', 'Bend the bar apart to engage lats', 'Push yourself away from the bar'],
      videoTitle: 'Bench Press Arch & Drive'
    },
    {
      lift: 'The Deadlift',
      description: 'Sumo stance deadlift prioritizing wedge and slack pulling.',
      cues: ['Hips close to the bar', 'Pull the slack out before initiating', 'Push the floor away (leg press)', 'Squeeze glutes at lockout, no overextension'],
      videoTitle: 'Sumo Wedge Technique'
    }
  ];
function getProgram(currentBlock) { return [
    {
      day: 'Day 1',
      title: 'Push Day',
      focus: 'Upper Body Primary (Chest, Shoulders, Triceps)',
      exercises: [
        { name: 'Comp Bench Press (SBD)', sets: currentBlock.sbdScheme, isSBD: true },
        { name: 'Incline Dumbbell Bench Press', sets: '4 x 8 @ 65%' },
        { name: 'Shoulder Press', sets: '3 x 10' },
        { name: 'Rear Delt Flyes', sets: '3 x 12' },
        { name: 'Lateral Raises', sets: '3 x 12' },
        { name: 'Tricep Extensions', sets: '3 x 12' },
        { name: 'Skull Crushers', sets: '3 x 12' }
      ]
    },
    {
      day: 'Day 2',
      title: 'Squat, Deadlift & Accessories',
      focus: 'Squat Priority & Leg Accessories',
      note: 'PS: Light deadlift including alternatives',
      exercises: [
        { name: 'Comp Squat (SBD)', sets: currentBlock.sbdScheme, isSBD: true },
        { name: 'Light / Pause Deadlift (SBD Alt)', sets: '3 x 5 @ RPE 6-7', isSBD: true },
        { name: 'Bulgarian Split Squats', sets: '3 x 10 / leg' },
        { name: 'Leg Extensions', sets: '3 x 12' },
        { name: 'Core Variations', sets: '3 x 15' }
      ]
    },
    {
      day: 'Day 3',
      title: 'Pull Day with Bench Press & Accessories',
      focus: 'Upper Body Pull & Bench',
      exercises: [
        { name: 'Comp Bench Press (SBD)', sets: currentBlock.sbdScheme, isSBD: true },
        { name: 'Lat Pulldowns', sets: '4 x 10' },
        { name: 'Chest Supported Rows', sets: '4 x 10' },
        { name: 'Face Pulls', sets: '3 x 15' },
        { name: 'Bicep Curls', sets: '3 x 12' }
      ]
    },
    {
      day: 'Day 4',
      title: 'Rest & Active Recovery',
      focus: 'Recovery',
      isRest: true,
      exercises: [
        { name: 'Light Cardio', sets: '20-30 mins' },
        { name: 'Mobility Routine', sets: '15 mins' }
      ]
    },
    {
      day: 'Day 5',
      title: 'Lower Body Power & Accessories',
      focus: 'Deadlift Priority & Squat Accessories',
      exercises: [
        { name: 'Comp Deadlift (SBD)', sets: currentBlock.sbdScheme, isSBD: true },
        { name: 'Tempo Squat (3-0-0) (SBD)', sets: '3 x 5 @ 65-70%', isSBD: true },
        { name: 'Hamstring Curls', sets: '3 x 12' },
        { name: 'RDLs / Back Extensions', sets: '3 x 10' }
      ]
    },
    {
      day: 'Day 6',
      title: 'Upper Body Power with Bench Press & Arm Accessories',
      focus: 'Bench & Arms Focus',
      exercises: [
        { name: 'Comp Bench Press (SBD)', sets: currentBlock.sbdScheme, isSBD: true },
        { name: 'Close Grip Bench Press', sets: '3 x 8 @ 70%' },
        { name: 'Hammer Curls', sets: '3 x 12' },
        { name: 'Overhead Tricep Extensions', sets: '3 x 12' },
        { name: 'Lateral Raises', sets: '3 x 15' }
      ]
    },
    {
      day: 'Day 7',
      title: 'Rest & Active Recovery',
      focus: 'Recovery',
      isRest: true,
      exercises: [
        { name: 'Light Cardio', sets: '20-30 mins' },
        { name: 'Mobility Routine', sets: '15 mins' }
      ]
    },
  ]; }

const tabs = [ ['lifts','Best lifts'], ['program','My program'], ['split','Training split'], ['technique','Technique'] ];
function Header({ active, onChange }) {
  return <header className="site-header"><div className="shell nav-shell">
    <button className="brand" onClick={() => onChange('lifts')} aria-label="Alif Powerlifting home"><span className="brand-mark">A<span>.</span></span><span>ALIF<span className="brand-sub">POWERLIFTING</span></span></button>
    <nav aria-label="Main navigation">{tabs.map(([id,label]) => <button key={id} aria-current={active === id ? 'page' : undefined} className={active === id ? 'nav-active' : ''} onClick={() => onChange(id)}>{label}</button>)}</nav>
    <span className="nav-tag">STRENGTH / SBD</span>
  </div></header>;
}
function Barbell() {
  return <svg className="barbell" viewBox="0 0 560 330" aria-hidden="true"><defs><linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#92929a"/><stop offset=".45" stopColor="#37373e"/><stop offset="1" stopColor="#141419"/></linearGradient><linearGradient id="plate"><stop stopColor="#450b10"/><stop offset=".55" stopColor="#b71925"/><stop offset="1" stopColor="#650c14"/></linearGradient></defs><g transform="rotate(-24 280 165)"><rect x="12" y="155" width="536" height="20" rx="5" fill="url(#metal)"/>{[65,91,117,395,421,447].map((x,i)=><g key={x}><rect x={x} y={i===0||i===5?82:54} width="24" height={i===0||i===5?166:222} rx="9" fill="url(#plate)" stroke="#e33b46" strokeOpacity=".45"/><path d={`M${x+5} 92 V238`} stroke="#ff8189" opacity=".16" strokeWidth="2"/></g>)}<rect x="151" y="151" width="15" height="28" rx="3" fill="url(#metal)"/><rect x="376" y="151" width="15" height="28" rx="3" fill="url(#metal)"/><path d="M205 160 H350 M205 169 H350" stroke="#a5a5ad" opacity=".4" strokeDasharray="2 4"/></g></svg>;
}
function Hero({ onChange }) {
  return <><section className="hero"><div className="hero-art"><span className="art-number">505</span><Barbell/><span className="art-caption">SQUAT / BENCH / DEADLIFT</span></div><div className="hero-copy"><span className="eyebrow"><i/> THE STRENGTH JOURNAL</span><h1>BUILT FOR<br/><em>STRENGTH.</em></h1><p>Alif Powerlifting. A personal record of the work, the discipline and the pursuit of stronger lifts.</p><div className="hero-actions"><button className="primary" onClick={() => document.getElementById('lift-gallery')?.scrollIntoView({behavior:'smooth'})}>Explore my lifts <span>↘</span></button><button className="secondary" onClick={() => onChange('program')}>View my program <span>↗</span></button></div></div></section><section className="stats" aria-label="Best recorded lifts">{[['01','Squat','210'],['02','Bench press','80'],['03','Deadlift','215'],['Σ','Combined best lifts','505']].map(([n,label,weight],i)=><div className={'stat '+(i===3?'stat-total':'')} key={label}><div className="stat-label"><span>{label}</span><small>{n}</small></div><strong>{weight}<span> kg</span></strong><small>{i===3?'Sum of individual bests':'Recorded best'}</small></div>)}</section></>;
}
function SectionHeading({ kicker, title, accent, description }) { return <div className="section-heading"><span className="eyebrow">{kicker}</span><h2>{title} <em>{accent}</em></h2><p>{description}</p></div>; }
function LiftCard({ lift }) {
  const [open,setOpen] = useState(false);
  const [name,weight] = lift.title.split(' - ');
  return <article className="lift-card"><div className="lift-poster"><span className="poster-index">LIFT / {String(lift.id).padStart(2,'0')}</span>{lift.pr && <span className="pr-tag">PR</span>}<span className="poster-weight">{weight?.split('kg')[0]}<small>KG</small></span><span className="poster-name">{name}</span>{lift.igUrl && <button className="play" aria-label={`Watch ${lift.title}`} aria-expanded={open} onClick={() => setOpen(!open)}>{open?'×':'▶'}</button>}</div><div className="lift-info"><h3>{lift.title}</h3><p>{lift.date}</p>{lift.igUrl && <a href={lift.igUrl} target="_blank" rel="noreferrer">Instagram ↗</a>}</div>{open && lift.igUrl && <div className="embed"><InstagramEmbed url={lift.igUrl} width="100%"/><button className="secondary" onClick={()=>setOpen(false)}>Close video</button></div>}</article>;
}
function Lifts({ onChange }) {
  const [filter,setFilter] = useState('All');
  const visible = lifts.filter(l => filter==='All'||(filter==='PRs'?l.pr:l.title.startsWith(filter)));
  return <><Hero onChange={onChange}/><section id="lift-gallery" className="content-section"><SectionHeading kicker="01 / THE PLATFORM" title="THE LIFT" accent="ARCHIVE." description="Personal records and recent training lifts. Select a card to load its original Instagram video."/><div className="filters" aria-label="Filter lifts">{['All','Squat','Bench Press','Deadlift','PRs'].map(f=><button key={f} className={filter===f?'selected':''} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="lift-grid">{visible.map(l=><LiftCard key={l.id} lift={l}/>)}</div></section></>;
}
function Week({ days }) {
  const [expanded,setExpanded] = useState([0]);
  return <div className="week"><div className="week-toolbar"><span>WEEKLY SCHEDULE / 07 DAYS</span><button className="text-button" onClick={()=>setExpanded(expanded.length===days.length?[]:days.map((_,i)=>i))}>{expanded.length===days.length?'Collapse all':'Expand all'}</button></div>{days.map((day,i)=>{const open=expanded.includes(i);return <article key={i} className={'day '+(day.isRest?'rest':'')}><button className="day-toggle" aria-expanded={open} onClick={()=>setExpanded(old=>old.includes(i)?old.filter(n=>n!==i):[...old,i])}><span className="day-number">{String(i+1).padStart(2,'0')}</span><span className="day-title"><small>{day.isRest?'RECOVERY':'TRAINING DAY'}</small><strong>{day.title}</strong><span>{day.focus}</span></span><span className="day-count">{day.exercises.length} exercises</span><span className="chevron">{open?'−':'+'}</span></button>{open&&<div className="day-body">{(day.note||day.Ps)&&<p className="day-note">{day.note||day.Ps}</p>}<div className="exercise-head"><span>EXERCISE</span><span>SETS / REPS</span></div>{day.exercises.map((ex,j)=><div key={j} className={'exercise '+(ex.isSBD?'sbd':'')}><span>{ex.name}{ex.isSBD&&<small> SBD</small>}</span><strong>{ex.sets}</strong></div>)}</div>}</article>})}</div>;
}
function Program() {
  const [selected,setSelected] = useState(1);
  const block=blocks.find(b=>b.id===selected);
  return <section className="page-section"><SectionHeading kicker="02 / THE PROCESS" title="13 WEEKS." accent="ONE GOAL." description="Three training blocks building toward a PR or mock meet. Select a block to see the corresponding main-lift prescription."/><div className="timeline">{blocks.map(b=><button key={b.id} aria-pressed={selected===b.id} className={'block-card '+(selected===b.id?'block-active':'')} onClick={()=>setSelected(b.id)}><span className="block-meta">BLOCK 0{b.id} <span>{b.duration}</span></span><h3>{b.name.split(': ')[1]}</h3><p>{b.description}</p><span className="block-scheme">{b.sbdScheme.split(' (')[0]}</span><small>{b.volume} / {b.intensity}</small></button>)}</div><div className="goal"><span>FINISH LINE / WEEK 13</span><strong>PR TEST / MOCK MEET</strong><p>Viewing {block.name}</p></div><Week days={getProgram(block)}/></section>;
}
function Split(){return <section className="page-section"><SectionHeading kicker="03 / THE ROUTINE" title="TRAINING" accent="SPLIT." description="Hypertrophy and strength training for casual and intermediate athletes. The original seven-day routine is shown below."/><Week days={casualProgram}/></section>}
function Technique(){return <section className="page-section"><SectionHeading kicker="04 / THE DETAILS" title="FORM &" accent="TECHNIQUE." description="Execution cues for the big three. Technique videos will be added when available."/><div className="tech-list">{techniques.map((t,i)=><article className="tech-card" key={t.lift}><div className="tech-art"><span>TECHNIQUE / 0{i+1}</span><strong>{['SQ','BP','DL'][i]}</strong><small>VIDEO COMING SOON</small></div><div className="tech-content"><h3>{t.lift}</h3><p>{t.description}</p><h4>EXECUTION CUES</h4><ol>{t.cues.map(c=><li key={c}>{c}</li>)}</ol></div></article>)}</div></section>}
export default function App(){
  const [active,setActive]=useState('lifts');
  function change(id){setActive(id);window.scrollTo({top:0,behavior:'auto'});}
  return <><Header active={active} onChange={change}/><main className="shell" key={active}>{active==='lifts'&&<Lifts onChange={change}/>} {active==='program'&&<Program/>} {active==='split'&&<Split/>} {active==='technique'&&<Technique/>}</main><footer className="site-footer"><div className="shell footer-inner"><strong>ALIF<span>.</span> POWERLIFTING</strong><span>STRENGTH IS A PROCESS.</span><small>© {new Date().getFullYear()} Alif Powerlifting</small></div></footer></>;
}
