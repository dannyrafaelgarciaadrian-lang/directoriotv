# SEÑAL — Directorio de Canales

Web completa lista para publicar. Estructura:

```
directorio-tv/
├── index.html   → estructura de la página
├── style.css    → todos los estilos
├── script.js    → lógica, datos de canales y configuración
└── README.md    → este archivo
```

## 1. Configurar tu WhatsApp

Abrí `script.js` y editá estas dos líneas, arriba del todo:

```js
const WHATSAPP_NUMBER = "5491122334455"; // tu número, sin "+", sin espacios
const WHATSAPP_MESSAGE = "Hola! Quiero sugerir un canal...";
```

El botón "Sugerí tu canal" del menú lateral abre WhatsApp con ese número y ese
mensaje pre-cargado, para que cualquiera te pueda mandar el link de su canal.

## 2. Agregar o editar canales (con logo)

También en `script.js`, en el arreglo `DEFAULT_CHANNELS`, cada canal es un
objeto así:

```js
{ num:7, name:"Mi Canal", cat:"Noticias", url:"https://.../stream.m3u8", type:"hls", logo:"https://.../logo.png", color:"#f4c400" }
```

- `url`: soporta `.m3u8` (HLS), `.mpd` (DASH) o `.mp4` directo.
- `logo`: opcional. Si lo dejás vacío (`""`), se genera automáticamente un
  distintivo con las iniciales del canal y el color que elijas en `color`.
- Estos valores solo se usan la **primera vez** que se abre la web en un
  navegador nuevo — después la lista queda guardada en el almacenamiento
  persistente compartido (`window.storage`), así que los cambios que hagas acá
  no van a pisar canales que ya se hayan guardado. Si querés resetear todo,
  borrá la clave `channels` del storage.

## 3. Publicar

Es una web 100% estática: subí los 3 archivos (`index.html`, `style.css`,
`script.js`) a cualquier hosting (GitHub Pages, Netlify, Vercel, un hosting
tradicional, etc.) y ya funciona — no necesita backend ni build.

## Qué cambió respecto al archivo original

- El botón **"+ Agregar canal"** (con PIN y formulario) fue reemplazado por
  un botón de **WhatsApp**: ahora la gente te sugiere canales por chat en vez
  de agregarlos ellos mismos desde el navegador. Vos seguís siendo quien
  decide qué canales entran, editando `DEFAULT_CHANNELS`.
- El HTML, CSS y JS que antes estaban en un solo archivo ahora están
  separados en `index.html`, `style.css` y `script.js`.
