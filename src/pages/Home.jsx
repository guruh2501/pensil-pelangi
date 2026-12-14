import {useState} from 'react';import {Link} from 'react-router-dom';import {motion,useScroll,useTransform,AnimatePresence} from 'framer-motion';
import {Rv,Art,Hatch,Tape} from '../ui';import {GALERI,STEPS,TESTI,FAQ} from '../data';
const H=({children})=><h2 className="font-display text-3xl sm:text-5xl font-bold mb-8 max-w-xl">{children}</h2>;
const word={hidden:{opacity:0,y:20},show:{opacity:1,y:0}};
const SHEETS=[{n:'karya1.jpg',c:'left-0 top-2',r:-6,s:.2,t:5},{n:'karya2.jpg',c:'right-0 top-14',r:5,s:.4,t:6},{n:'karya3.jpg',c:'left-8 top-48',r:-2,s:.6,t:7}];
export default function Home(){
  const {scrollY}=useScroll();const ys=[useTransform(scrollY,[0,500],[0,-30]),useTransform(scrollY,[0,500],[0,40]),useTransform(scrollY,[0,500],[0,-60])];const [open,setOpen]=useState(null);
  return <>
    <section className="max-w-6xl mx-auto px-4 pt-10 pb-16 grid md:grid-cols-2 gap-8 items-center">
      <div><motion.h1 initial="hidden" animate="show" transition={{staggerChildren:.12}} className="font-display text-4xl sm:text-6xl font-bold leading-[1.1]">{'Setiap karya, selembar cerita.'.split(' ').map((w,i)=><motion.span key={i} variants={word} className="inline-block mr-3">{w}</motion.span>)}</motion.h1>
        <p className="mt-4 text-lg max-w-md">Sketsa pensil hitam putih dari fotomu, sendiri atau berdua. Tiap garis digambar manual.</p>
        <Link to="/pesan" className="btn mt-6 bg-amber text-navy">Pesan sketsa</Link></div>
      <div className="relative h-[440px] w-full max-w-sm mx-auto">{SHEETS.map((s,i)=><motion.div key={i} style={{y:ys[i],rotate:s.r}} className={`absolute ${s.c} w-48`}>
        <motion.div animate={{y:[0,-10,0]}} transition={{repeat:Infinity,duration:s.t,delay:s.s,ease:'easeInOut'}} className="sheet relative p-2 aspect-[3/4]"><Tape c="-top-2 left-16"/><div className="w-full h-full"><Art n={s.n}/></div></motion.div></motion.div>)}</div>
    </section>
    <section className="py-12"><div className="max-w-6xl mx-auto px-4"><Rv><H>Karya yang sudah jadi</H><p className="-mt-6 mb-4 text-sm text-pine font-bold">Geser ke samping. Sentuh karya untuk mengarsir.</p></Rv></div>
      <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory px-4 pb-6 max-w-6xl mx-auto">{GALERI.map((n,i)=><div key={n} className="snap-center shrink-0 w-56 sheet p-2" style={{rotate:`${i%2?1.5:-1.5}deg`}}><Hatch className="aspect-[3/4]"><Art n={n}/></Hatch></div>)}</div></section>
    <section className="max-w-6xl mx-auto px-4 py-12"><Rv><H>Pilih jenis pesananmu</H></Rv>
      <div className="grid sm:grid-cols-2 gap-6">{[['sendiri','Sendiri','Potret satu orang.'],['couple','Couple','Berdua: pasangan atau sahabat.']].map(([k,t,d],i)=><Rv key={k} d={i*.1}><Link to={`/pesan?jenis=${k}`} className="sheet relative block p-6 hover:-translate-y-1 transition" style={{rotate:i?'.6deg':'-.6deg'}}><Tape c="-top-2 right-8" r={3}/><h3 className="font-display text-2xl font-bold">{t}</h3><p className="mt-1">{d}</p><p className="mt-4 font-bold text-pine">Harga muncul setelah kamu upload foto</p></Link></Rv>)}</div>
      <p className="mt-4 text-sm">Grup 3 orang atau lebih? Chat WhatsApp dulu.</p></section>
    <section className="max-w-6xl mx-auto px-4 py-12"><Rv><H>Cara pesannya</H></Rv>
      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">{STEPS.map(([t,d],i)=><Rv key={t} d={i*.08}><li className="sheet p-6 h-full list-none" style={{rotate:`${i%2?.6:-.6}deg`}}><span className="font-display text-3xl text-pine font-bold">{i+1}</span><h3 className="font-bold text-lg mt-1">{t}</h3><p className="mt-1">{d}</p></li></Rv>)}</ol></section>
    <section className="max-w-6xl mx-auto px-4 py-12"><Rv><H>Kata mereka</H></Rv>
      <div className="grid md:grid-cols-3 gap-6">{TESTI.map(([n,t],i)=><Rv key={n} d={i*.08}><div className="sheet p-6 h-full"><p className="text-lg">“{t}”</p><p className="mt-4 font-bold text-pine">{n}</p></div></Rv>)}</div></section>
    <section className="max-w-3xl mx-auto px-4 py-12"><H>Sering ditanya</H>
      {FAQ.map(([q,a],i)=><div key={q} className="sheet mb-3 overflow-hidden"><button onClick={()=>setOpen(open===i?null:i)} className="w-full text-left p-4 font-bold flex justify-between min-h-12" aria-expanded={open===i}>{q}<motion.span animate={{rotate:open===i?45:0}}>+</motion.span></button>
        <AnimatePresence>{open===i&&<motion.p initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="px-4 pb-4">{a}</motion.p>}</AnimatePresence></div>)}</section>
  </>;
}
