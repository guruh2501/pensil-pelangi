import {useState} from 'react';import {useSearchParams} from 'react-router-dom';import {motion} from 'framer-motion';import {STATUS,rp,WA} from '../data';import {Sketch,Tape} from '../ui';
const get=()=>JSON.parse(localStorage.getItem('orders')||'{}');
export default function Status(){
  const [sp]=useSearchParams();const [kode,setKode]=useState(sp.get('kode')||'');const [cari,setCari]=useState(sp.get('kode')||'');const [,tick]=useState(0);
  const K=cari.trim().toUpperCase(),o=get()[K]; // sementara: nanti dari API/MongoDB
  const adv=()=>{const a=get();a[K].step=Math.min(a[K].step+1,STATUS.length-1);localStorage.setItem('orders',JSON.stringify(a));tick(x=>x+1)};
  const wa=<a href={`https://wa.me/${WA}`} className="btn w-full border-2 border-navy text-sm mt-2">Bahas revisi di WhatsApp</a>;
  return <div className="max-w-xl mx-auto px-4 py-10">
    <h1 className="font-display text-3xl sm:text-4xl font-bold mb-5">Cek pesanan</h1>
    <form onSubmit={e=>{e.preventDefault();setCari(kode)}} className="flex gap-2"><input className="inp" placeholder="Kode pesanan, contoh PP-AB12C" value={kode} onChange={e=>setKode(e.target.value)}/><button className="btn bg-pine text-white">Cari</button></form>
    {sp.get('baru')&&o&&<div className="sheet p-4 mt-5 border-l-4 border-amber">Pesanan masuk. Simpan kode <b>{K}</b>. Pelukis akan mengonfirmasi harga lewat WhatsApp, lalu kamu bisa bayar DP.</div>}
    {cari&&!o&&<p className="mt-5">Kode tidak ketemu. Cek lagi huruf dan angkanya.</p>}
    {o&&<><div className="sheet relative p-5 mt-6"><Tape c="-top-2 left-8"/><p className="font-display text-xl font-bold">{o.jenis==='couple'?'Couple':'Sendiri'} {o.ukuran} · {rp(o.harga)}</p><p className="text-sm text-pine">Atas nama {o.nama}</p>
      <ol className="mt-4">{STATUS.map((s,i)=><motion.li key={s} initial={{x:-14,opacity:0}} animate={{x:0,opacity:1}} transition={{delay:i*.06}} className={`flex items-center gap-3 min-h-9 font-bold text-sm ${i>o.step?'opacity-40':''}`}><span className={`w-6 h-6 rounded-full grid place-items-center text-xs text-white ${i<o.step?'bg-pine':i===o.step?'bg-amber !text-navy':'bg-navy'}`}>{i<o.step?'✓':i+1}</span>{s}</motion.li>)}</ol></div>
      {o.step===3&&<div className="sheet p-4 mt-5"><p className="font-bold text-sm mb-2">Sketsa kasar</p><div className="h-48 relative"><Sketch/><span className="absolute inset-0 grid place-items-center font-display text-3xl text-navy/30">PREVIEW</span></div><button onClick={adv} className="btn w-full bg-amber text-navy mt-3">Setuju, lanjut menggambar</button>{wa}</div>}
      {o.step===4&&<div className="sheet p-4 mt-5"><p className="font-bold text-sm mb-2">Foto hasil jadi</p><div className="h-56 border border-navy/10"><Sketch/></div>
        <div className="bg-navy text-white rounded p-3 mt-3 text-sm"><div className="flex justify-between"><span>Sisa pembayaran</span><b>{rp(o.harga/2)}</b></div><div className="flex justify-between mt-1"><span>Ongkir (contoh)</span><b>{rp(18000)}</b></div><div className="flex justify-between mt-2 pt-2 border-t border-dashed border-foam text-base"><span>Total pelunasan</span><b>{rp(o.harga/2+18000)}</b></div></div>
        <button onClick={adv} className="btn w-full bg-amber text-navy mt-3">Lunasi dan kirim pesanan</button>{wa}</div>}
      {o.step<STATUS.length-1&&o.step!==3&&o.step!==4&&<p className="text-sm mt-5">{o.step===5?'Pesananmu dalam perjalanan.':'Kami kabari lewat email saat statusnya berubah.'}</p>}
      <div className="mt-8 p-3 border border-dashed border-navy/30 rounded text-sm"><b>Mode demo (sementara):</b> klik untuk menggeser status seolah pelukis mengubahnya.<button onClick={adv} className="btn ml-2 !min-h-9 bg-navy text-white text-xs">Status berikutnya</button></div></>}
  </div>;
}
