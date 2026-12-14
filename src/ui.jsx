import {motion} from 'framer-motion';import {useState} from 'react';
export const Rv=({children,d=0,className=''})=><motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.6,delay:d,ease:'easeOut'}}>{children}</motion.div>;
export const Tape=({c='',r=-3})=><span aria-hidden className={`absolute h-4 w-14 bg-amber/85 ${c}`} style={{rotate:`${r}deg`}}/>;
export const Sketch=()=><svg viewBox="0 0 100 120" className="w-full h-full block" aria-hidden><rect width="100" height="120" fill="#fff"/><circle cx="50" cy="46" r="20" fill="none" stroke="#0B2B40" strokeWidth="1.2"/><path d="M12 120 Q50 72 88 120" fill="none" stroke="#0B2B40" strokeWidth="1.2"/><path d="M36 38 l10-7 M34 46 l14-10 M37 54 l12-9 M54 32 l8 5 M56 42 l6 4 M30 100 l20-14 M44 108 l26-18" stroke="#0B2B40" strokeWidth=".7" fill="none"/></svg>;
export function Art({n,alt='Contoh sketsa pensil'}){const [e,setE]=useState(false);return e?<Sketch/>:<img src={`/karya/${n}`} alt={alt} loading="lazy" onError={()=>setE(true)} className="w-full h-full object-cover"/>}
export function Hatch({children,className=''}){ // efek arsir mengikuti kursor/jari
  const mv=e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--x',`${e.clientX-r.left}px`);e.currentTarget.style.setProperty('--y',`${e.clientY-r.top}px`)};
  return <div onPointerMove={mv} onPointerDown={mv} className={`relative overflow-hidden ${className}`}>{children}<div className="hatch pointer-events-none absolute inset-0"/></div>}
