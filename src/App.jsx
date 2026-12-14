import {useEffect} from 'react';import {Routes,Route,Link,useLocation} from 'react-router-dom';import {AnimatePresence,motion} from 'framer-motion';
import Home from './pages/Home';import Order from './pages/Order';import Status from './pages/Status';import {BRAND,WA} from './data';
export default function App(){
  const loc=useLocation();useEffect(()=>{window.scrollTo(0,0)},[loc.pathname]);
  return <>
    <nav className="sticky top-0 z-50 bg-fog/90 backdrop-blur border-b border-navy/10"><div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-2">
      <Link to="/" className="font-display text-2xl font-bold">{BRAND}</Link>
      <div className="flex items-center gap-1 text-sm font-bold"><Link to="/status" className="px-3 py-3">Cek pesanan</Link><Link to="/pesan" className="btn !min-h-11 bg-amber text-navy">Pesan</Link></div></div></nav>
    <AnimatePresence mode="wait"><motion.main key={loc.pathname} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.25}}>
      <Routes location={loc}><Route path="/" element={<Home/>}/><Route path="/pesan" element={<Order/>}/><Route path="/status" element={<Status/>}/></Routes></motion.main></AnimatePresence>
    <footer className="mt-24 bg-navy text-fog py-10 text-center"><p className="font-display text-2xl">{BRAND}</p><p className="mt-1 text-foam">Digambar manual dengan pensil, dikirim ke seluruh Indonesia.</p></footer>
    <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" className="btn fixed bottom-5 right-4 z-50 bg-pine text-white shadow-lg">Chat WhatsApp</a>
  </>;
}
