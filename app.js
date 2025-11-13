// app.js - UI for Sumber Inspirasi
document.getElementById('year').textContent = new Date().getFullYear();

const quotes = [
  "The best way to predict the future is to create it. — Peter Drucker",
  "Sukses adalah hasil kerja keras, bukan sekadar keberuntungan. — Anonymous",
  "Don't watch the clock; do what it does. Keep going. — Sam Levenson",
  "Kegagalan adalah kesempatan untuk memulai lagi dengan lebih cerdas. — Henry Ford",
  "Success usually comes to those who are too busy to be looking for it. — Henry David Thoreau"
];
function showRandomQuote(){
  const q = quotes[Math.floor(Math.random()*quotes.length)];
  document.getElementById('dailyQuote').textContent = q;
}
document.getElementById('newQuote').addEventListener('click', showRandomQuote);
showRandomQuote();

// Chat
const form = document.getElementById('chatForm');
const messages = document.getElementById('messages');
const input = document.getElementById('prompt');
function appendMessage(text, cls='ai'){
  const d = document.createElement('div'); d.className = 'msg '+cls; d.textContent = text; messages.appendChild(d); messages.scrollTop = messages.scrollHeight;
}
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const v = input.value.trim(); if (!v) return;
  appendMessage(v,'user'); appendMessage('...','ai');
  const res = await SI.askAI(v);
  const aiBubbles = messages.querySelectorAll('.msg.ai');
  if (aiBubbles.length) aiBubbles[aiBubbles.length-1].textContent = res;
  input.value='';
});

// Image gen
document.getElementById('genImage').addEventListener('click', async () => {
  const p = document.getElementById('imgPrompt').value.trim(); if(!p) return alert('Masukkan deskripsi gambar');
  const url = await SI.genImage(p);
  const c = document.getElementById('imageResult');
  if(url) c.innerHTML = '<img src="'+url+'" style="max-width:100%;border-radius:8px;">'; else c.innerHTML = '<div>Gagal membuat gambar.</div>';
});

// Feeds sample embeds
const instaFeed = document.getElementById('instaFeed');
const tiktokFeed = document.getElementById('tiktokFeed');
const instaSamples = ['https://www.instagram.com/p/CG0UU3rFv1A/embed'];
instaSamples.forEach(url => { const ifr=document.createElement('iframe'); ifr.src=url; ifr.width='100%'; ifr.height='260'; ifr.loading='lazy'; ifr.style.border='0'; instaFeed.appendChild(ifr); });
const tiktokSamples = ['7101234567890123456'];
tiktokSamples.forEach(id => { const ifr=document.createElement('iframe'); ifr.src='https://www.tiktok.com/embed/v2/'+id; ifr.width='100%'; ifr.height='360'; ifr.loading='lazy'; ifr.style.border='0'; tiktokFeed.appendChild(ifr); });

// Share buttons
document.getElementById('shareWA').addEventListener('click', ()=>window.open('https://wa.me/?text='+encodeURIComponent('Sumber Inspirasi: '+location.href),'_blank'));
document.getElementById('shareX').addEventListener('click', ()=>window.open('https://twitter.com/intent/tweet?text='+encodeURIComponent('Sumber Inspirasi: '+location.href),'_blank'));
document.getElementById('shareFB').addEventListener('click', ()=>window.open('https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(location.href),'_blank'));

// YouTube search and play by URL/ID
document.getElementById('ytSearchBtn').addEventListener('click', ()=>{
  const q=document.getElementById('ytSearch').value.trim();
  if(!q) return alert('Masukkan kata kunci pencarian');
  window.open('https://www.youtube.com/results?search_query='+encodeURIComponent(q),'_blank');
});
document.getElementById('ytPlayBtn').addEventListener('click', ()=>{
  let v=document.getElementById('ytPlay').value.trim();
  if(!v) return alert('Masukkan URL atau ID video YouTube');
  const m = v.match(/(?:v=|\/embed\/|\.be\/)([A-Za-z0-9_-]{6,})/);
  const id = m ? m[1] : v;
  document.getElementById('ytPlayer').src = 'https://www.youtube.com/embed/'+id+'?autoplay=1';
});