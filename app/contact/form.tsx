'use client';
import {useState,FormEvent} from 'react';
export default function Form(){const [msg,setMsg]=useState('');const [busy,setBusy]=useState(false);
 async function send(e:FormEvent<HTMLFormElement>){e.preventDefault();const f=e.currentTarget;setBusy(true);
  try{const r=await fetch('/api/contact',{method:'POST',body:new FormData(f)});const j=await r.json();setMsg(j.message);if(r.ok)f.reset()}catch{setMsg('Your message was not sent. Check your connection and try again.')}setBusy(false)}
 return <form onSubmit={send}><label>Name<input name="name" required maxLength={100}/></label><label>Email<input name="email" type="email" required/></label><label>Message<textarea name="message" rows={5} required maxLength={3000}/></label>
 <label className="hp" aria-hidden>Leave empty<input name="website" tabIndex={-1}/></label><button className="btn" disabled={busy}>Send message</button><p role="status">{msg}</p></form>}
