import {useState,useEffect} from 'react';import {useNavigate,useSearchParams} from 'react-router-dom';import {motion,AnimatePresence} from 'framer-motion';import {hitungHarga,rp,WA} from '../data';import {Tape,Sketch} from '../ui';
const L=({t,children})=><label className="block font-bold text-sm mb-3">{t}<div className="mt-1 font-normal">{children}</div></label>;
const Seg=({v,set,opts})=><div className="flex bg-navy/10 rounded-full p-1 mb-4">{opts.map(([k,l])=><button type="button" key={k} onClick={()=>set(k)} className={`flex-1 min-h-11 rounded-full font-bold text-sm ${v===k?'bg-navy text-white':''}`}>{l}</button>)}</div>;
export default function Order(){
  const nav=useNavigate(),[sp]=useSearchParams();const [step,setStep]=useState(0);
  const [jenis,setJenis]=useState(sp.get('jenis')==='couple'?'couple':'sendiri');const [ukuran,setUkuran]=useState('A4');const [mode,setMode]=useState('bareng');
  const [files,setFiles]=useState({});const [harga,setHarga]=useState(null);const [d,setD]=useState({nama:'',wa:'',email:'',alamat:'',catatan:''});const sd=k=>e=>setD({...d,[k]:e.target.value});
  const slots=jenis==='couple'&&mode==='terpisah'?2:1;const ok=[...Array(slots).keys()].every(i=>files[i]);const first=files[0];
  useEffect(()=>{if(step!==2)return;setHarga(null);const t=setTimeout(()=>setHarga(hitungHarga(jenis,ukuran,Object.values(files).map(x=>x.f))),2400);return()=>clearTimeout(t)},[step]);
  const submit=e=>{e.preventDefault();const kode='PP-'+Math.random().toString(36).slice(2,7).toUpperCase();const o=JSON.parse(localStorage.getItem('orders')||'{}');
    o[kode]={...d,jenis,ukuran,harga,step:0};localStorage.setItem('orders',JSON.stringify(o));nav(`/status?kode=${kode}&baru=1`)};
  const Nv=({next,ok:k=true,label='Lanjut'})=><div className="flex justify-between mt-8"><button type="button" onClick={()=>setStep(step-1)} className={`btn border border-navy/30 ${step?'':'invisible'}`}>Kembali</button>{next&&<button type="button" disabled={!k} onClick={()=>setStep(step+1)} className="btn bg-amber text-navy">{label}</button>}</div>;
  const Opt=({k,t,d})=><button type="button" onClick={()=>setJenis(k)} className={`sheet relative w-full p-5 text-left mb-4 border-2 ${jenis===k?'border-amber':'border-transparent'}`}>{jenis===k&&<Tape c="-top-2 right-8" r={3}/>}<span className="block font-display text-2xl font-bold">{t}</span><span className="text-sm">{d}</span></button>;
  return <form onSubmit={submit} className="max-w-xl mx-auto px-4 py-10">
    <p className="font-bold text-pine text-sm">Langkah {step+1} dari 4</p><div className="h-1.5 bg-navy/10 rounded my-2 mb-6"><motion.div className="h-full bg-amber rounded" animate={{width:`${(step+1)*25}%`}}/></div>
    <AnimatePresence mode="wait"><motion.div key={step} initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}} transition={{duration:.25}}>
      {step===0&&<><h1 className="font-display text-3xl font-bold mb-5">Digambar berapa orang?</h1><Opt k="sendiri" t="Sendiri" d="Potret satu orang"/><Opt k="couple" t="Couple" d="Berdua: pasangan atau sahabat"/>
        <p className="font-bold text-sm mb-2">Ukuran</p><Seg v={ukuran} set={setUkuran} opts={[['A4','A4'],['A3','A3']]}/><p className="text-sm">Grup 3 orang atau lebih? <a className="underline font-bold" href={`https://wa.me/${WA}`}>Chat WhatsApp</a>. Harga muncul setelah foto diupload.</p><Nv next/></>}
      {step===1&&<><h1 className="font-display text-3xl font-bold mb-5">Upload fotomu</h1>
        {jenis==='couple'&&<Seg v={mode} set={setMode} opts={[['bareng','Satu foto berdua'],['terpisah','Foto masing-masing']]}/>}
        {[...Array(slots).keys()].map(i=><L key={i} t={slots===2?`Foto orang ke-${i+1}`:'Foto'}><input type="file" accept="image/*" className="inp" onChange={e=>{const f=e.target.files[0];f&&setFiles({...files,[i]:{f,url:URL.createObjectURL(f)}})}}/>{files[i]&&<motion.img initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} src={files[i].url} alt="" className="mt-3 h-40 rounded-md object-cover"/>}</L>)}
        <p className="text-sm">Pakai foto terang dan wajah jelas. Foto dianalisis AI hanya untuk menghitung harga.</p><Nv next ok={ok}/></>}
      {step===2&&<><h1 className="font-display text-3xl font-bold mb-5">{harga?'Harga sketsamu':'Membaca fotomu...'}</h1>
        <div className="sheet relative p-3 text-center">{harga&&<Tape c="-top-2 left-8"/>}
          <div className="relative h-56 rounded overflow-hidden bg-fog">{first&&<img src={first.url} alt="" className="w-full h-full object-cover"/>}{!harga&&<div className="scan absolute left-0 right-0 h-[3px] bg-amber shadow-[0_0_14px_4px_rgba(233,162,59,.7)]"/>}</div>
          {harga&&<motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="pt-4"><p className="text-sm">{jenis==='couple'?'Couple':'Sendiri'} · {ukuran}</p><p className="font-display text-5xl font-bold">{rp(harga)}</p><p className="font-bold text-pine mt-1">DP 50%: {rp(harga/2)}</p></motion.div>}</div>
        {harga&&<><p className="text-sm text-center mt-4">Harga dikonfirmasi pelukis sebelum DP dibayar.</p><a href={`https://wa.me/${WA}`} className="btn w-full mt-3 border-2 border-navy text-sm">Harga tidak sesuai? Chat WhatsApp</a></>}
        <Nv next ok={!!harga}/></>}
      {step===3&&<><h1 className="font-display text-3xl font-bold mb-5">Data pemesan</h1>
        <L t="Nama"><input required className="inp" value={d.nama} onChange={sd('nama')}/></L><L t="Nomor WhatsApp"><input required inputMode="tel" className="inp" value={d.wa} onChange={sd('wa')}/></L>
        <L t="Email (kabar status pesanan)"><input required type="email" className="inp" value={d.email} onChange={sd('email')}/></L><L t="Alamat pengiriman lengkap"><textarea required rows="3" className="inp" value={d.alamat} onChange={sd('alamat')}/></L>
        <L t="Catatan (opsional)"><textarea rows="2" className="inp" value={d.catatan} onChange={sd('catatan')}/></L>
        <div className="sheet p-4 text-sm"><div className="flex justify-between"><span>{jenis==='couple'?'Couple':'Sendiri'} {ukuran}</span><b>{rp(harga)}</b></div><div className="flex justify-between mt-2 pt-2 border-t border-dashed border-navy/30 text-pine"><span>DP 50% setelah harga dikonfirmasi</span><b>{rp(harga/2)}</b></div></div>
        <Nv/><button className="btn w-full bg-amber text-navy mt-2">Kirim pesanan</button></>}
    </motion.div></AnimatePresence></form>;
}
