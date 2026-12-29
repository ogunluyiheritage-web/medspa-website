'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import fx from './fx';
import {images} from './ui';
import Lenis from 'lenis';
export default function Shell(){
 const path=usePathname(); const [open,setOpen]=useState(false); const [solid,setSolid]=useState(false);
 useEffect(()=>{const f=()=>setSolid(scrollY>40);f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
 useEffect(()=>{setOpen(false);gsap.registerPlugin(ScrollTrigger);
  const mm=gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   if(path!=='/contact')gsap.fromTo('main',{opacity:0},{opacity:1,duration:.7});
   gsap.utils.toArray<HTMLElement>('.pic img').forEach(el=>gsap.fromTo(el,{scale:1.18},{scale:1,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'center center',scrub:true}}));
   gsap.utils.toArray<HTMLElement>('.reveal').forEach(el=>gsap.fromTo(el,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.3,ease:'power3.inOut',scrollTrigger:{trigger:el.parentElement,start:'top 90%'}}));
   gsap.utils.toArray<HTMLElement>('.hero .media').forEach(el=>gsap.to(el,{y:60,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top top',end:'bottom top',scrub:true}}));
  });
  mm.add('(prefers-reduced-motion: no-preference) and (pointer: fine)',()=>{
   const l=new Lenis();l.on('scroll',ScrollTrigger.update);const tick=(t:number)=>l.raf(t*1000);gsap.ticker.add(tick);
   return()=>{gsap.ticker.remove(tick);l.destroy()};
  });
  const stop=fx(document);
  return()=>{stop();mm.revert()};
 },[path]);
 return <header style={Object.fromEntries((['hero','about','services','contact'] as const).map((k,i)=>[`--m${i+1}`,`url(${images[k]})`])) as React.CSSProperties} className={'bar'+(solid?' solid':'')+(open?' open':'')}><Link className="brand" href="/">Your MedSpa</Link>
 <div className="actions"><Link className="btn" href="/contact">Book a consultation</Link><button className="toggle" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu</button></div>
 <nav aria-label="Main" onClick={()=>setOpen(false)}><ul>{[['/','Home'],['/about','About'],['/services','Services'],['/contact','Contact']].map(([h,l])=><li key={h} className={path===h?'current-menu-item':''}><Link href={h}>{l}</Link></li>)}</ul></nav></header>}
