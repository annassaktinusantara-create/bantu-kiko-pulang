'use strict'
// Empat lencana hewan. Lencana didapat setelah mini game hewan itu selesai (reward() di tantangan.js),
// tersimpan di peramban, dan hanya dihapus oleh MAIN BARU. Tampil di peta dan di ringkasan adegan 6.
const LENCANA={'03a':['Bebek','bebek'],'03b':['Bubu','bubu'],'05a':['Kura-kura','kurakura'],'05b':['Kuda nil','kudanil']}
const LENCANA_SIMPAN='kiko-lencana'
const badges=new Set(JSON.parse(localStorage.getItem(LENCANA_SIMPAN)||'[]'))
function badgeImage(code){return '<i style="background-image:url('+root+'kepala/'+LENCANA[code][1]+'.webp)"></i>'}
// Mengembalikan true bila adegan itu memberi lencana.
function earnBadge(scene){
 const code=scene.split('-')[0]
 if(!LENCANA[code])return false
 badges.add(code);localStorage.setItem(LENCANA_SIMPAN,JSON.stringify([...badges]))
 return true
}
function forgetBadges(){badges.clear();localStorage.removeItem(LENCANA_SIMPAN)}
// Ringkasan setelah kalimat terakhir adegan 6: jejak kaki permainan ini dan empat lencana.
function showSummary(box){
 const total=solved.size*JEJAK_HADIAH,panel=document.createElement('div'),my=session
 panel.className='ringkasan';panel.setAttribute('role','img')
 panel.setAttribute('aria-label',total+' jejak kaki, '+badges.size+' dari 4 lencana')
 panel.innerHTML='<div class="jumlah">'+svg('jejak')+'<b>0</b></div><div class="deret">'
  +Object.keys(LENCANA).map((code,i)=>'<span class="lencana'+(badges.has(code)?' dapat':'')+'" style="--tunda:'+(1.2+i*.35)+'s">'+badgeImage(code)+'</span>').join('')+'</div>'
 box.append(panel)
 const count=panel.querySelector('b')
 // Jejak kaki dihitung satu per satu, lalu lencana muncul bergantian.
 for(let n=1;n<=total;n++)setTimeout(()=>{if(panel.isConnected&&session===my)count.textContent=n},300+n*70)
 if(total)sfxLater(300+total*70,'ding',.5)
}
