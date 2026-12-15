import React, { useState } from 'react';
import { supabase } from './supabase';
export default function AuthPanel({session, ready, recovery, onRecovered, onProgram}) {
 const [mode,setMode]=useState('login');
 const [email,setEmail]=useState('');
 const [password,setPassword]=useState('');
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState('');
 const [error,setError]=useState('');
 const action=recovery?'update':mode;
 function switchMode(next){setMode(next);setMessage('');setError('');setPassword('');}
 async function submit(e){
  e.preventDefault();setBusy(true);setError('');setMessage('');
  try {
   let res;
   const redirectTo=window.location.origin+'/';
   if(action==='register') res=await supabase.auth.signUp({email:email.trim(),password,options:{emailRedirectTo:redirectTo}});
   else if(action==='reset') res=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo});
   else if(action==='update') res=await supabase.auth.updateUser({password});
   else res=await supabase.auth.signInWithPassword({email:email.trim(),password});
   if(res.error)throw res.error;
   if(action==='register')setMessage('Check your inbox for a confirmation link.');
   if(action==='reset')setMessage('If an account exists, check your inbox for the reset link.');
   if(action==='update'){setMessage('Password updated.');onRecovered();}
   setPassword('');
  } catch(e){setError(e.message || 'Something went wrong. Try again.');} finally{setBusy(false);}
 }
 async function logout(){setBusy(true);setError('');try{const {error}=await supabase.auth.signOut();if(error)throw error;switchMode('login');}catch(e){setError(e.message);}finally{setBusy(false);}}
 return <section className="page-section"><div className="auth-card"><span className="eyebrow">ALIF / ATHLETE ACCOUNT</span>{!ready?<p>Checking session…</p>:session&&!recovery?<><h3>WELCOME, ATHLETE.</h3><p>{session.user.email}</p><button className="primary" onClick={onProgram}>View my program</button><button className="secondary" disabled={busy} onClick={logout}>Sign out</button></>:<><h3>{{login:'SIGN IN.',register:'CREATE ACCOUNT.',reset:'RESET PASSWORD.',update:'NEW PASSWORD.'}[action]}</h3><form onSubmit={submit}>{action!=='update'&&<label>Email<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label>}{action!=='reset'&&<label>{action==='update'?'New password':'Password'}<input type="password" autoComplete={action==='login'?'current-password':'new-password'} minLength={action==='login'?undefined:8} required value={password} onChange={e=>setPassword(e.target.value)}/></label>}<button className="primary" disabled={busy}>{busy?'Please wait…':{login:'Sign in',register:'Register',reset:'Send reset email',update:'Update password'}[action]}</button></form>{!recovery&&<div className="auth-links">{mode!=='login'&&<button className="text-button" onClick={()=>switchMode('login')}>Back to sign in</button>}{mode!=='register'&&<button className="text-button" onClick={()=>switchMode('register')}>Create account</button>}{mode!=='reset'&&<button className="text-button" onClick={()=>switchMode('reset')}>Forgot password?</button>}</div>}</>}{error&&<p role="alert">{error}</p>}{message&&<p role="status">{message}</p>}</div></section>;
}
