const root=document.documentElement;
const toast=document.querySelector('#toast');
let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),1800)}
const savedTheme=localStorage.getItem('elyas-theme');
if(savedTheme==='light')root.classList.replace('dark','light');
document.querySelectorAll('[data-theme]').forEach(button=>button.addEventListener('click',()=>{const theme=button.dataset.theme;root.classList.toggle('light',theme==='light');root.classList.toggle('dark',theme==='dark');localStorage.setItem('elyas-theme',theme);document.querySelectorAll('[data-theme]').forEach(item=>item.classList.toggle('selected',item===button))}));
document.querySelectorAll('.copy-button').forEach(button=>button.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(button.dataset.copy);showToast('Copied to clipboard')}catch{showToast('Set your Discord name in index.html')}}));
document.querySelector('#music-collapse').addEventListener('click',event=>{const deck=document.querySelector('#music');deck.classList.toggle('collapsed');event.currentTarget.textContent=deck.classList.contains('collapsed')?'+':'−'});
const audio=document.querySelector('#track'),play=document.querySelector('#play-track'),seek=document.querySelector('#seek-track'),volume=document.querySelector('#volume-track'),time=document.querySelector('#track-time');
function stamp(seconds){if(!Number.isFinite(seconds))return'00:00';return`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(Math.floor(seconds%60)).padStart(2,'0')}`}
play.addEventListener('click',async()=>{if(!audio.currentSrc||audio.error){showToast('Audio file not found');return}try{if(audio.paused){await audio.play();play.textContent='Ⅱ'}else{audio.pause();play.textContent='▶'}}catch{showToast('Could not play this audio file')}});
document.querySelector('#stop-track').addEventListener('click',()=>{audio.pause();audio.currentTime=0;play.textContent='▶'});
audio.addEventListener('timeupdate',()=>{time.textContent=stamp(audio.currentTime);seek.value=audio.duration?String(audio.currentTime/audio.duration*100):'0'});
audio.addEventListener('ended',()=>{play.textContent='▶'});
seek.addEventListener('input',()=>{if(audio.duration)audio.currentTime=audio.duration*Number(seek.value)/100});
volume.addEventListener('input',()=>{audio.volume=Number(volume.value)/100;document.querySelector('#volume-label').textContent=`${volume.value}%`});audio.volume=.75;
function updateClock(){document.querySelector('#clock').textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date())+' UTC'}updateClock();setInterval(updateClock,1000);
