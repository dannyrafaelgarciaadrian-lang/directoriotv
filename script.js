// ============================================================
// CONFIGURACIÓN — edita estas líneas con tus datos
// ============================================================

// Tu número de WhatsApp en formato internacional, SIN "+", SIN espacios ni guiones.
// Ejemplo Argentina: 584123507640 · Ejemplo México: 584123507640 · Ejemplo España: 584123507640
const WHATSAPP_NUMBER = "584123507640";

// Mensaje que aparece pre-cargado cuando alguien te escribe para sugerir un canal
const WHATSAPP_MESSAGE = "Hola! Quiero sugerir un canal para el directorio.\n\nNombre del canal:\nCategoría:\nLink del stream (.m3u8 / .mpd / .mp4):";

// ============================================================
// Datos de canales (demo con streams públicos de libre uso)
// Estos son los canales con los que arranca el directorio la PRIMERA vez.
// Después de eso, la lista real vive en el almacenamiento persistente (window.storage)
// y estos valores por defecto ya no se vuelven a usar.
//
// Para agregar o editar canales "de verdad", modificá este arreglo:
// cada canal admite un campo "logo" opcional con la URL de su logo.
// Si lo dejás vacío, se genera automáticamente un distintivo con las iniciales.
// ============================================================
const DEFAULT_CHANNELS = [
  { num:1, name:"VENEVISION", cat:"NACIONAL", url:"https://datalink-live1.boldmss.com/VENEVISION/VENEVISION.isml/VENEVISION.m3u8", type:"hls", logo:"https://upload.wikimedia.org/wikipedia/commons/2/2c/Logotipo_de_Venevisi%C3%B3n_%28alternate_blue_version%29.svg", color:"#f4c400" },
  { num:2, name:"TVES", cat:"NACIONAL", url:"https://datalink-live1.boldmss.com/TVES/TVES.isml/TVES.mpd", type:"dash", logo:"https://upload.wikimedia.org/wikipedia/commons/f/fd/TVes_logo.PNG", color:"#ffe066" },
  { num:3, name:"TELE SUR", cat:"NACIONAL", url:"https://datalink-live1.boldmss.com/TELESUR/TELESUR.isml/TELESUR.mpd", type:"dash", logo:"https://static.wikia.nocookie.net/logopedia/images/b/b1/Logo_de_telesur_2005-2011.png/revision/latest?cb=20210308032446&path-prefix=es", color:"#caa200" },
  { num:4, name:"GLOBOVISION", cat:"NACIONAL", url:"https://datalink-live1.boldmss.com/GLOBOVISION/GLOBOVISION.isml/GLOBOVISION.mpd", type:"dash", logo:"https://upload.wikimedia.org/wikipedia/commons/c/c0/Logo-Globovisi%C3%B3n.png", color:"#f4c400" },
  { num:5, name:"TELEVEN", cat:"NACIONAL", url:"https://datalink-live1.boldmss.com/TELEVEN_2_HD/TELEVEN_2_HD.isml/TELEVEN_2_HD.mpd", type:"dash", logo:"https://upload.wikimedia.org/wikipedia/commons/c/c0/Televen_logo.PNG", color:"#ffe066" },
  { num:6, name:"UNITV", cat:"NACIONAL", url:"https://vcp6.myplaytv.com/unitv/unitv/playlist.m3u8", type:"HLS", logo:"https://lorini.net/unitv/unitv.png", color:"#caa200" },
  { num:7, name:"VTV", cat:"NACIONAL", url:"https://ccs-cdn1.intergoplus.tv/live7/VTV_abr/manifest.mpd", type:"dash", logo:"https://upload.wikimedia.org/wikipedia/commons/a/af/VTV_logo.PNG", color:"#ffe066" },
  { num:8, name:"ANTV", cat:"NACIONAL", url:"https://datalink-live1.boldmss.com/ANTV/ANTV.isml/ANTV.mpd", type:"dash", logo:"https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/ANTV_Logo_2023.webp/250px-ANTV_Logo_2023.webp.png", color:"#ffe066" },
  { num:9, name:"VIVE TV", cat:"NACIONAL", url:"https://datalink-live1.boldmss.com/VIVE_TV/VIVE_TV.isml/VIVE_TV.mpd", type:"dash", logo:"https://upload.wikimedia.org/wikipedia/commons/e/e9/Vive_Venezuela_2026.svg", color:"#ffe066" },
  { num:10, name:"VE PLUS", cat:"NACIONAL", url:"https://datalink-live1.boldmss.com/VE_PLUS/VE_PLUS.isml/VE_PLUS.mpd", type:"dash", logo:"https://static.wikia.nocookie.net/logopedia/images/3/32/Ve_Plus_3D-Color_HiRes.png/revision/latest/scale-to-width-down/250?cb=20230326121418&path-prefix=es", color:"#ffe066" },
  { num:11, name:"TVFANB", cat:"NACIONAL", url:"https://datalink-live1.boldmss.com/TVFANB/TVFANB.isml/TVFANB.mpd", type:"dash", logo:"https://upload.wikimedia.org/wikipedia/commons/e/e9/TVFANB_Logo_2021.png", color:"#ffe066" },
  { num:12, name:"UN24", cat:"NACIONAL", url:"https://datalink-live1.boldmss.com/UN24_TV_1/UN24_TV_1.isml/UN24_TV_1.mpd", type:"dash", logo:"https://un24.tv/wp-content/uploads/2024/07/logo_footer.png", color:"#ffe066" },
  { num:13, name:"IVC", cat:"DEPORTES", url:"https://datalink-live1.boldmss.com/IVC/IVC.isml/IVC.mpd", type:"dash", logo:"https://static.wikia.nocookie.net/logopedia/images/7/7d/IVC_Network_2015.png/revision/latest?cb=20171216133548&path-prefix=es", color:"#ffe066" },
  { num:14, name:"TLT", cat:"DEPORTES", url:"https://datalink-live1.boldmss.com/TLT/TLT.isml/TLT.mpd", type:"dash", logo:"https://static.wikia.nocookie.net/logopedia/images/a/a0/Logo_TELET.png/revision/latest?cb=20220120182936&path-prefix=es", color:"#ffe066" },
  { num:15, name:"CANAL I", cat:"DEPORTES", url:"https://datalink-live1.boldmss.com/CANAL_I/CANAL_I.isml/CANAL_I.mpd", type:"dash", logo:"https://upload.wikimedia.org/wikipedia/commons/8/8a/Canal_i_logo_2026.png", color:"#ffe066" },
  { num:16, name:"MERIDIANO", cat:"DEPORTES", url:"https://datalink-live1.boldmss.com/MERIDIANO/MERIDIANO.isml/MERIDIANO.mpd", type:"dash", logo:"https://upload.wikimedia.org/wikipedia/commons/b/bb/Meridiano_Televisi%C3%B3n.png", color:"#ffe066" },
  { num:17, name:"CLARO SPORT", cat:"DEPORTES", url:"https://datalink-live1.boldmss.com/CLARO_SPORTS/CLARO_SPORTS.isml/CLARO_SPORTS.mpd", type:"dash", logo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2rjHKbfAdIZEXNSgGR9KtYD0nGjPP5p66Z5NrOIVpaQ&s=10", color:"#ffe066" },
  { num:18, name:"SPORTS MAX NEWS", cat:"DEPORTES", url:"https://datalink-live1.boldmss.com/SPORTS_MAX_NEWS/SPORTS_MAX_NEWS.isml/SPORTS_MAX_NEWS.mpd", type:"dash", logo:"https://lorini.net/assets/images/portafolio-05.png", color:"#ffe066" },
  { num:19, name:"ONE BASEBALL NETWORK", cat:"DEPORTES", url:"https://datalink-live1.boldmss.com/ONE_BASEBALL_NETWORK/ONE_BASEBALL_NETWORK.isml/ONE_BASEBALL_NETWORK.mpd", type:"dash", logo:"https://upload.wikimedia.org/wikipedia/commons/9/9f/1_Baseball_Network_Logo.png", color:"#ffe066" },
  { num:20, name:"UNICANAL", cat:"DEPORTES", url:"https://datalink-live1.boldmss.com/UNICANAL/UNICANAL.isml/UNICANAL.mpd", type:"dash", logo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5kv3gAKl8jtoMpWS6qKOa64sJpq--MQMq4_-9SzVvPFxzdddvgcP6sYs&s=10", color:"#ffe066" },
  { num:21, name:"ESPN", cat:"DEPORTES", url:"https://datalink-live1.boldmss.com/ESPN/ESPN.isml/ESPN.mpd", type:"dash", logo:"https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/ESPN_wordmark.svg/1280px-ESPN_wordmark.svg.png", color:"#ffe066" },
  { num:22, name:"ESPN 2", cat:"DEPORTES", url:"https://datalink-live1.boldmss.com/ESPN_2/ESPN_2.isml/ESPN_2.mpd", type:"dash", logo:"https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/ESPN2_logo.svg/1280px-ESPN2_logo.svg.png", color:"#ffe066" },
  { num:23, name:"ESPN 3", cat:"DEPORTES", url:"https://datalink-live1.boldmss.com/ESPN_3/ESPN_3.isml/ESPN_3.mpd", type:"dash", logo:"https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/ESPN3_logo.svg/1280px-ESPN3_logo.svg.png", color:"#ffe066" },
  { num:24, name:"ESPN 4", cat:"DEPORTES", url:"https://datalink-live1.boldmss.com/ESPN_4/ESPN_4.isml/ESPN_4.mpd", type:"dash", logo:"https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/ESPN_4_logo.svg/1280px-ESPN_4_logo.svg.png", color:"#ffe066" },
  { num:25, name:"ESPN 5", cat:"DEPORTES", url:"https://datalink-live1.boldmss.com/ESPN_5/ESPN_5.isml/ESPN_5.mpd", type:"dash", logo:"https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/ESPN_5_logo.svg/1280px-ESPN_5_logo.svg.png", color:"#ffe066" },
  { num:26, name:"ESPN 6", cat:"DEPORTES", url:"https://datalink-live1.boldmss.com/ESPN_6/ESPN_6.isml/ESPN_6.mpd", type:"dash", logo:"https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/ESPN_6_logo.svg/1280px-ESPN_6_logo.svg.png", color:"#ffe066" },
  { num:27, name:"ESPN 7", cat:"DEPORTES", url:"https://datalink-live1.boldmss.com/ESPN_7/ESPN_7.isml/ESPN_7.mpd", type:"dash", logo:"https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/ESPN_7_logo.svg/3840px-ESPN_7_logo.svg.png", color:"#ffe066" },
  { num:28, name:"TNT SERIES", cat:"CINE", url:"https://datalink-live1.boldmss.com/TNT_SERIES/TNT_SERIES.isml/TNT_SERIES.mpd", type:"dash", logo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcIIx4TheKZAA7UPp0zMKgqGMPMHgryr0YyWPbhVA9IQ&s=10", color:"#ffe066" },
  { num:29, name:"A&E", cat:"CINE", url:"https://datalink-live1.boldmss.com/AE/AE.isml/AE.mpd", type:"dash", logo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs5BNw0FZ4cC2EkfmlKosx_RwH6Tc0FwuBix6VbkZvfg&s=10", color:"#ffe066" },
  { num:30, name:"WARNER CHANNEL", cat:"CINE", url:"https://datalink-live1.boldmss.com/WARNER_CHANNEL/WARNER_CHANNEL.isml/WARNER_CHANNEL.mpd", type:"dash", logo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRD-r1zz_R_5JxT9_K06RAymwed0H8uEcLIzn8HIvV_OQ&s=10", color:"#ffe066" },
  { num:31, name:"AMC", cat:"CINE", url:"https://datalink-live1.boldmss.com/AMC/AMC.isml/AMC.mpd", type:"dash", logo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUtEL3sr0kfYrri1lbGI5LsJs32d5amlqZzXF3k-XBPg&s=10", color:"#ffe066" },
  { num:32, name:"SONY CHANNEL", cat:"CINE", url:"https://datalink-live1.boldmss.com/SONY_CHANNEL/SONY_CHANNEL.isml/SONY_CHANNEL.mpd", type:"dash", logo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYv0oL8jJJQ7gGtoIl6bw-KU93lHsAtE1taIeeChCjew&s=10", color:"#ffe066" },
  { num:33, name:"AXN", cat:"CINE", url:"https://datalink-live1.boldmss.com/AXN/AXN.isml/AXN.mpd", type:"dash", logo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-iO3nUc3o40AXtF8Dl1gvu6bW6t4KKq_PE6vCydqc_g&s=10", color:"#ffe066" },


];

const STORAGE_KEY = 'channels';
let channels = [];

let activeCat = "TODOS";
let currentHls = null;
let currentDash = null;
let currentPlayingNum = null;

const grid = document.getElementById('grid');
const catsEl = document.getElementById('cats');
const searchInput = document.getElementById('searchInput');
const video = document.getElementById('video');
const noSignal = document.getElementById('noSignal');
const heroEl = document.getElementById('hero');
const heroInfo = document.getElementById('heroInfo');
const liveCountText = document.getElementById('liveCountText');
const whatsappBtn = document.getElementById('whatsappBtn');
const muteBtn = document.getElementById('muteBtn');
const volumeSlider = document.getElementById('volumeSlider');
const fullscreenBtn = document.getElementById('fullscreenBtn');

// ---------- Botón de WhatsApp ----------
function setupWhatsappBtn(){
  const text = encodeURIComponent(WHATSAPP_MESSAGE);
  whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

// ---------- Persistencia (window.storage, compartida entre quien abra la web) ----------
async function loadChannels(){
  try{
    const result = await window.storage.get(STORAGE_KEY, true);
    channels = result && result.value ? JSON.parse(result.value) : DEFAULT_CHANNELS;
  } catch(err){
    // No existe todavía (primera vez que se abre la web) -> sembramos los canales por defecto
    channels = DEFAULT_CHANNELS;
  }
}

async function saveChannels(){
  try{
    const result = await window.storage.set(STORAGE_KEY, JSON.stringify(channels), true);
    if(!result){ console.error('No se pudo guardar el directorio de canales.'); }
  } catch(err){
    console.error('Error guardando canales:', err);
  }
}

function initials(name){
  return name.split(' ').map(w=>w[0]).join('').slice(0,3).toUpperCase();
}
function fmtLabel(type){
  return type === 'hls' ? 'HLS' : type === 'dash' ? 'MPD' : 'MP4';
}

function renderCats(){
  const cats = ["TODOS", ...new Set(channels.map(c=>c.cat.toUpperCase()))];
  catsEl.innerHTML = cats.map(c=>{
    const count = c === "TODOS" ? channels.length : channels.filter(ch=>ch.cat.toUpperCase()===c).length;
    return `<button class="cat-pill ${c===activeCat?'active':''}" data-cat="${c}"><span>${c}</span><span class="count">${count}</span></button>`;
  }).join('');
  catsEl.querySelectorAll('.cat-pill').forEach(btn=>{
    btn.addEventListener('click', ()=>{ activeCat = btn.dataset.cat; renderCats(); renderGrid(); });
  });
  liveCountText.textContent = `${channels.length} canal${channels.length===1?'':'es'}`;
}

function renderGrid(){
  const term = searchInput.value.trim().toLowerCase();
  const filtered = channels.filter(c=>{
    const matchCat = activeCat === "TODOS" || c.cat.toUpperCase() === activeCat;
    const matchTerm = c.name.toLowerCase().includes(term) || c.cat.toLowerCase().includes(term);
    return matchCat && matchTerm;
  });

  grid.innerHTML = filtered.map(c=>`
    <div class="card ${currentPlayingNum===c.num?'playing':''}" tabindex="0" data-num="${c.num}">
      <div class="thumb">
        ${ currentPlayingNum===c.num ? '<span class="now-badge">AL AIRE</span>' : '' }
        ${ c.logo
          ? `<img src="${c.logo}" alt="${c.name}">`
          : `<div class="badge" style="background:${c.color}">${initials(c.name)}</div>`
        }
        <span class="fmt-tag">${fmtLabel(c.type)}</span>
      </div>
      <div class="meta">
        <div class="name">${c.name}</div>
        <div class="cat">${c.cat}</div>
      </div>
    </div>
  `).join('') || `<p class="empty">No hay canales para esta búsqueda.</p>`;

  grid.querySelectorAll('.card').forEach(card=>{
    const num = parseInt(card.dataset.num);
    card.addEventListener('click', ()=> playChannel(num));
    card.addEventListener('keydown', (e)=>{ if(e.key==='Enter') playChannel(num); });
  });
}

function playChannel(num){
  const ch = channels.find(c=>c.num===num);
  if(!ch) return;
  currentPlayingNum = num;
  renderGrid();

  heroEl.classList.add('tuning');
  heroEl.classList.remove('live');
  noSignal.style.display = 'flex';
  heroInfo.classList.remove('show');
  video.style.opacity = 0;

  setTimeout(()=>{
    loadStream(ch);
    heroEl.classList.remove('tuning');
    heroEl.classList.add('live');
    noSignal.style.display = 'none';
    video.style.opacity = 1;
    showHeroInfo(ch);
  }, 420);
}

function loadStream(ch){
  if(currentHls){ currentHls.destroy(); currentHls = null; }
  if(currentDash){ currentDash.reset(); currentDash = null; }
  video.removeAttribute('src');

  if(ch.type === 'hls' && window.Hls && Hls.isSupported()){
    currentHls = new Hls();
    currentHls.loadSource(ch.url);
    currentHls.attachMedia(video);
    currentHls.on(Hls.Events.MANIFEST_PARSED, ()=> video.play().catch(()=>{}));
  } else if(ch.type === 'dash' && window.dashjs){
    currentDash = dashjs.MediaPlayer().create();
    currentDash.initialize(video, ch.url, true);
  } else if(ch.type === 'hls' && video.canPlayType('application/vnd.apple.mpegurl')){
    // Safari soporta HLS nativo
    video.src = ch.url;
    video.play().catch(()=>{});
  } else {
    video.src = ch.url;
    video.play().catch(()=>{});
  }
}

function detectType(url){
  if(url.includes('.m3u8')) return 'hls';
  if(url.includes('.mpd')) return 'dash';
  return 'mp4';
}

function showHeroInfo(ch){
  document.getElementById('heroName').textContent = ch.name;
  document.getElementById('heroCat').textContent = ch.cat;
  const thumb = document.getElementById('heroThumb');
  thumb.innerHTML = ch.logo ? `<img src="${ch.logo}">` : initials(ch.name);
  thumb.style.background = ch.logo ? 'transparent' : ch.color;
  heroInfo.classList.add('show');
}

// ---------- Volumen y pantalla completa ----------
const ICONS = {
  volumeHigh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M18.36 5.64a9 9 0 0 1 0 12.72"/></svg>',
  volumeMuted: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
  expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>',
  compress: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/></svg>'
};

function updateVolumeIcon(){
  muteBtn.innerHTML = (video.muted || video.volume === 0) ? ICONS.volumeMuted : ICONS.volumeHigh;
  muteBtn.setAttribute('aria-label', (video.muted || video.volume === 0) ? 'Activar sonido' : 'Silenciar');
}

function updateFullscreenIcon(){
  const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
  fullscreenBtn.innerHTML = isFs ? ICONS.compress : ICONS.expand;
  fullscreenBtn.setAttribute('aria-label', isFs ? 'Salir de pantalla completa' : 'Pantalla completa');
}

video.volume = 0.8;
updateVolumeIcon();
updateFullscreenIcon();

muteBtn.addEventListener('click', ()=>{
  video.muted = !video.muted;
  if(!video.muted && video.volume === 0){
    video.volume = 0.5;
    volumeSlider.value = 50;
  }
  updateVolumeIcon();
});

volumeSlider.addEventListener('input', ()=>{
  const v = parseInt(volumeSlider.value, 10) / 100;
  video.volume = v;
  video.muted = v === 0;
  updateVolumeIcon();
});

fullscreenBtn.addEventListener('click', ()=>{
  const isFs = document.fullscreenElement || document.webkitFullscreenElement;
  if(!isFs){
    const req = heroEl.requestFullscreen || heroEl.webkitRequestFullscreen;
    if(req) req.call(heroEl);
  } else {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if(exit) exit.call(document);
  }
});

document.addEventListener('fullscreenchange', updateFullscreenIcon);
document.addEventListener('webkitfullscreenchange', updateFullscreenIcon);

// ---------- Reloj ----------
function tickClock(){
  const now = new Date();
  document.getElementById('clock').textContent = now.toLocaleTimeString('es-ES', {hour12:false});
}
setInterval(tickClock, 1000); tickClock();

// ---------- Búsqueda ----------
searchInput.addEventListener('input', renderGrid);

// ---------- Inicio ----------
async function init(){
  setupWhatsappBtn();
  grid.innerHTML = '<p class="empty">Cargando canales…</p>';
  await loadChannels();
  renderCats();
  renderGrid();
  // si es la primera vez que se abre (no había nada guardado), sembramos los valores por defecto
  saveChannels();
}
init();
