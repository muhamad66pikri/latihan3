//komputer memilih angka acak dari 1 sampai 100
let angkaRahasia = Math.floor(Math.random() * 100) + 1
let percobaan = 0

function cekTebakan(param) {
  // ambil angka tebakan dari kotak teks input 
  let tebakan = Number(document.getElementById('input-tebakan').value)
  // teks pesan hasil tebakan 
  let pesan = document.getElementById('pesan-hasil')
  
  // tambah jumlah percobaan tebakan 
  percobaan++
  
  // menampilkan jumlah percobaan tebakan 
  document.getElementById('teks-percobaan').innerText = percobaan
  
  //logika perbandingan anhka rahasia dan angka tebakan 
  if (tebakan == angkaRahasia) {
    // tebakan cocok, tampilkan pesan bahwa tebakan benar 
    pesan.innerText = "🥰TEBAKAN BENAR"
  } else if (tebakan > angkaRahasia) {
    // tebakan lebih besar, tampilan pesan bahwa tebakan terlalu besar
    pesan.innerText = "Terlalu Besar! coba tutunkan."
  } else {
    // tebakan lebih kecil, tampilkan pesan bahwa tbakan terlalu kecil
    pesan.innerText = "terlalu KECIL ! COBA NAIKIN "
    
  }
}