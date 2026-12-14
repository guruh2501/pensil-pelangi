// Ganti nama brand, nomor WA, dan harga di sini. Foto karya: taruh .jpg di public/karya/ lalu tulis namanya di GALERI.
export const BRAND='Pensil Pelangi';
export const WA='6281234567890';
export const rp=n=>'Rp'+Number(n).toLocaleString('id-ID');
export const GALERI=['karya1.jpg','karya2.jpg','karya3.jpg','karya4.jpg','karya5.jpg','karya6.jpg','karya7.jpg','karya8.jpg'];
// DUMMY: nanti diganti analisis AI di backend. Harga = dasar + tambahan "kerumitan" (acak dari ukuran file), dibatasi min/maks, kelipatan 5 ribu.
const BASE={sendiri:{A4:100000,A3:190000},couple:{A4:150000,A3:280000}};
export const hitungHarga=(jenis,ukuran,files)=>{const b=BASE[jenis][ukuran];const s=files.reduce((a,f)=>a+f.size,0);return Math.round((b+(s%4)*15000)/5000)*5000};
export const STEPS=[['Upload foto','Pilih sendiri atau couple, kirim fotomu. Harga langsung muncul.'],['Bayar DP 50%','Harga dikonfirmasi pelukis, lalu transfer DP.'],['Cek sketsa kasar','Kamu lihat dulu sketsa awalnya.'],['Hasil jadi','Lunasi, lalu dikirim ke seluruh Indonesia.']];
export const STATUS=['Menunggu konfirmasi harga','Menunggu DP','Sedang digambar','Sketsa kasar siap dicek','Hasil jadi, menunggu pelunasan','Dikirim','Diterima'];
export const TESTI=[['Nadia','Mirip banget. Kado ultah buat pacarku, dia sampai terharu.'],['Raka & Dinda','Sketsa couple kami sekarang dipajang di kamar.'],['Salsa','Cepat, ramah, dan hasilnya rapi sekali.']];
export const FAQ=[['Berapa lama pengerjaan?','Sekitar 3-5 hari setelah DP masuk.'],['Kenapa harga baru muncul setelah upload foto?','Harga mengikuti kerumitan foto. Hasilnya dikonfirmasi pelukis sebelum kamu bayar DP.'],['Foto seperti apa yang bagus?','Terang, wajah jelas, tidak blur.'],['Apakah digambar manual?','Ya, pensil di atas kertas. Bukan cetakan atau filter.'],['Bagaimana kalau mau revisi?','Dibahas lewat WhatsApp sesuai kasus.'],['Grup 3 orang atau lebih?','Chat WhatsApp dulu, harga dihitung sesuai kerumitan.']];
