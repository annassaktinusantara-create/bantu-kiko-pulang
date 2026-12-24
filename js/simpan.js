'use strict'
// Menyimpan cerita yang belum tamat di peramban, untuk tombol LANJUTKAN di menu awal.
// Yang disimpan: adegan terakhir, riwayat jalan, dan mini game yang selesai. Peta dan lencana punya simpanan sendiri.
const SIMPAN='kiko-simpan'
// Adegan 1 tidak disimpan, supaya PLAY yang tidak sengaja diketuk tidak menghapus simpanan lama.
function saveProgress(){
 if(id===STORY.awal||id===scenes[STORY.awal].pilihan.PLAY)return
 localStorage.setItem(SIMPAN,JSON.stringify({id,trail,solved:[...solved]}))
}
function savedProgress(){
 const s=JSON.parse(localStorage.getItem(SIMPAN)||'null')
 return s&&scenes[s.id]?s:null
}
function clearProgress(){localStorage.removeItem(SIMPAN)}
function continueStory(){
 const s=savedProgress();if(!s)return
 trail=s.trail;resetSolved();for(const k of s.solved)solved.add(k)
 id=s.id;line=0;leaving=false;showScene()
}
