/* AQUÍ SE CAMBIA CASI TODO LO DE LA WEB.
   Para activar una descarga, pega el enlace entre las comillas de "enlace".
   Mientras esté vacío, la tarjeta dice "Muy pronto". */
const DATOS = {
  suscribirse: 'https://www.youtube.com/@deoxysn?sub_confirmation=1',
  canal: 'https://www.youtube.com/@deoxysn/videos',
  discord: 'https://discord.gg/N5u9eQ6sTv',
  donar: 'https://streamlabs.com/deoxysn',
  listaVideos: 'https://raw.githubusercontent.com/DeoxysN/deoxysn.github.io/main/videos.json',
  /* Contador: lo cuenta GitHub. En las tarjetas solo se ve a partir de "minimo" descargas.
     Pon 0 para que se vea siempre, o 999999999 para que no lo vea nadie.
     Visitas y descargas juntas: en la dirección de la web acabada en #contadores */
  contador: { repositorio: 'DeoxysN/deox-descargas', minimo: 10 },
  /* Contador de visitas (GoatCounter). Pon aquí tu código, por ejemplo 'deoxysn'. Vacío = no cuenta. */
  visitas: { codigo: 'deoxysn', calculadora: '/calculadora', dominio: 'deoxysn.github.io' },
  catalogo: 'https://raw.githubusercontent.com/DeoxysN/deoxysn.github.io/main/catalogo.json',
  correo: 'deoxysnpruebas@gmail.com',

  /* Segundos entre estelas. Se sortea cada vez. */
  estelas: {
    tamano: 1,  /* 1 = normal, 1.5 = más grandes, 0.5 = la mitad */
    pc:    { minimo: 2.5, normal: [4, 9],  maximo: 15 },
    movil: { minimo: 3,   normal: [5, 12], maximo: 20 }
  },

  /* Pestaña Juegos. El último vídeo de cada uno sale de videos.json. */
  juegos: [
    { clave: 'jjkpp',   es: 'JJK Phantom Parade', en: 'JJK Phantom Parade', mas: 'https://www.youtube.com/playlist?list=PLLvl06pv1jr114opYObGasxvgaTcsxJzK' },
    { clave: 'elsword', es: 'Elsword',            en: 'Elsword',            mas: 'https://www.youtube.com/@deoxysn/search?query=elsword' },
    { clave: 'mlbb',    es: 'Mobile Legends',     en: 'Mobile Legends',     mas: 'https://www.youtube.com/@deoxysn/search?query=mlbb' },
    { clave: 'pokemon', es: 'Pokémon Champions',  en: 'Pokémon Champions',  mas: 'https://www.youtube.com/@deoxysn/search?query=pokemon%20champions' },
    { clave: 'otros',   es: 'Otros juegos',       en: 'Other games',        mas: 'https://www.youtube.com/playlist?list=PLLvl06pv1jr3ANG5SgVUpqW--ewd9fsLV', lista: true }
  ],

  /* tipo: 'programa', 'movil', 'extension' o 'web' */
  proyectos: [
    { nombre: 'Calculadora JJKPP', tipo: 'web', destacado: true, icono: 'calc', imagen: 'img/calculadora.webp',
      enlace: 'https://deoxysn.github.io/jjkpp-calculadora/',
      es: ['Calcula el daño de tus personajes en Jujutsu Kaisen Phantom Parade.', ['Modo simple y modo avanzado', 'Chuleta de buffs incluida', 'Se usa en el navegador, sin descargar nada']],
      en: ['Work out your characters’ damage in Jujutsu Kaisen Phantom Parade.', ['Simple and advanced modes', 'Buff cheat sheet included', 'Runs in your browser, nothing to download']] },
    { nombre: 'Dóblate', tipo: 'programa', destacado: true, logo: 'img/logo-doblate.webp', version: '', enlace: 'https://github.com/DeoxysN/deox-descargas/releases/latest/download/Doblate_instalador.exe',
      es: ['Dobla la voz de tus vídeos a otro idioma.', ['De español a inglés y japonés, y de inglés a español', 'Respeta los tiempos y los silencios', 'Saca también los subtítulos .sbv']],
      en: ['Dub the voice in your videos into another language.', ['Spanish to English and Japanese, and English to Spanish', 'Keeps the original timing and pauses', 'Exports .sbv subtitles too']] },
    { nombre: 'SUBOBS', tipo: 'programa', destacado: true, logo: 'img/logo-subobs.webp', version: '', enlace: 'https://github.com/DeoxysN/deox-descargas/releases/latest/download/SUBOBS_instalador.exe',
      es: ['Subtítulos en directo para OBS, en tu idioma o traducidos.', ['En español, en inglés o en los dos a la vez', 'Hablas en uno y la gente lo lee en el otro', 'Guarda los subtítulos para subirlos a YouTube']],
      en: ['Live subtitles for OBS, in your language or translated.', ['In English, in Spanish or in both at once', 'Speak one and people read it in the other', 'Saves the subtitles so you can upload them to YouTube']] },
    { nombre: 'VidAssist', tipo: 'programa', logo: 'img/logo-vidassist.webp', version: '', enlace: 'https://github.com/DeoxysN/deox-descargas/releases/latest/download/VidAssist_instalador.exe',
      es: ['Revisa tus grabaciones de OBS y saca los mejores momentos.', ['Reproduce todas las pistas de audio', 'Exporta los tramos marcados sin perder calidad']],
      en: ['Go through your OBS recordings and pull out the best moments.', ['Plays every audio track', 'Exports marked sections with no quality loss']] },
    { nombre: 'SmartSoundStream', tipo: 'programa', logo: 'img/logo-smartsoundstream.webp', version: '', enlace: 'https://github.com/DeoxysN/deox-descargas/releases/latest/download/SmartSoundStream_instalador.exe',
      es: ['Tu música en directo, siempre al volumen justo.', ['Iguala el volumen de todas las canciones', 'Baja la música y los juegos cuando hablas']],
      en: ['Your stream music, always at the right volume.', ['Evens out the volume of every song', 'Lowers music and games while you talk']] },
    { nombre: 'DEOX recorder', tipo: 'programa', logo: 'img/logo-deox-recorder.webp', version: '', enlace: 'https://github.com/DeoxysN/deox-descargas/releases/latest/download/DEOXRecorder_instalador.exe',
      es: ['Graba tu pantalla sin complicaciones.', ['Ventanita flotante que no sale en el vídeo', 'Pausa y reanuda cuando quieras']],
      en: ['Record your screen without the hassle.', ['Small floating window that stays out of the video', 'Pause and resume whenever you like']] },
    /* Apps de Android: con "busca" la web encuentra sola el .apk en deox-descargas. Si aún no lo ha leído, usa "enlace". */
    { nombre: 'DEOX Lector', tipo: 'movil', logo: 'img/logo-deox-lector.webp', version: '', enlace: 'https://github.com/DeoxysN/deox-descargas/releases/latest/download/DEOX-Lector.apk', busca: 'lector.*\\.apk$',
      es: ['Abre tus PDF y otros textos sin anuncios.', ['Sin esperas: lo abres y ya está', 'Guarda a mano tus archivos recientes', 'Tres botones: descargar, compartir y exportar']],
      en: ['Opens your PDFs and other text files with no ads.', ['No waiting: open it and read', 'Keeps your recent files at hand', 'Three buttons: download, share and export']] },
    { nombre: 'DEOX Sleep', tipo: 'movil', pruebas: true, logo: 'img/logo-deox-sueno.webp', version: '', enlace: 'https://github.com/DeoxysN/deox-descargas/releases/latest/download/DEOX_SLEEP.apk', busca: '(sleep|sue).*\\.apk$',
      es: ['App de sueño porque sí.', ['Sonidos y ejercicios para dormirte', 'Mide tu noche por el movimiento del colchón', 'Detecta ronquidos, si lo activas', 'Alarma que solo vibra, para no despertar a nadie', 'Sin internet: nada sale de tu móvil']],
      en: ['A sleep app, just because.', ['Sounds and exercises to help you fall asleep', 'Tracks your night by mattress movement', 'Detects snoring, if you turn it on', 'Vibrate-only alarm that won’t wake anyone else', 'No internet: nothing leaves your phone', 'The app is in Spanish and appears as DEOX Sueño on your phone']] },
    { nombre: 'Pestañas Dormidas', tipo: 'extension', logo: 'img/logo-pestanas-dormidas.webp', version: '', enlace: 'https://github.com/DeoxysN/deox-descargas/releases/latest/download/PestanasDormidas_1.zip',
      es: ['Duerme las pestañas que no usas para gastar menos memoria.', ['Actúa a los 5 minutos sin usarlas', 'Hecha para Opera GX']],
      en: ['Puts unused tabs to sleep to save memory.', ['Kicks in after 5 minutes without use', 'Made for Opera GX']] },
    { nombre: 'Música Sin Pausa', tipo: 'extension', logo: 'img/logo-musica-sin-pausa.webp', version: '', enlace: 'https://github.com/DeoxysN/deox-descargas/releases/latest/download/MusicaSinPausa_1.zip',
      es: ['Evita que YouTube Music se pare solo.', ['Funciona en pestaña y en la barra lateral', 'Hecha para Opera GX']],
      en: ['Stops YouTube Music from pausing by itself.', ['Works in a tab and in the sidebar', 'Made for Opera GX']] }
  ],

  /* Anuncio de lo que viene. Se quita solo después del día "hasta". */
  aviso: null,
  /* Ejemplo:
  aviso: { hasta: '2027-02-03', es: ['Título', ['Punto 1', 'Punto 2']], en: ['Title', ['Point 1', 'Point 2']] },
  */

  /* Pestaña Novedades. Para añadir una, copia un bloque y ponlo el primero.
     tipo: 'programa', 'movil', 'extension' o 'web'. fecha: año-mes-día. */
  actualizaciones: [
    { fecha: '2027-01-01', tipo: 'programa',
      es: ['SUBOBS 1.3, VidAssist 1.1, Dóblate 1.1 y DEOX recorder 1.1', ['Una carpeta común para lo que guardan los programas', 'Nombres de archivo más cortos y claros', 'VidAssist encuentra solo los subtítulos que hizo SUBOBS, y te deja elegir dónde guardar', 'Dóblate reconoce sus propios doblajes y escribe mejor los nombres en los subtítulos', 'Te avisan cuando hay una versión nueva y te dicen qué trae']],
      en: ['SUBOBS 1.3, VidAssist 1.1, Dóblate 1.1 and DEOX recorder 1.1', ['One shared folder for everything the programs save', 'Shorter, clearer file names', 'VidAssist finds the subtitles SUBOBS made by itself, and lets you choose where to save', 'Dóblate recognises its own dubs and spells names better in subtitles', 'They tell you when there’s a new version and what’s in it']] },
    { fecha: '2026-12-30', tipo: 'movil',
      es: ['DEOX Lector 1.8', ['Ya puedes volver a abrir tus archivos recientes']],
      en: ['DEOX Lector 1.8', ['You can now reopen your recent files']] },
    { fecha: '2026-12-29', tipo: 'programa',
      es: ['SmartSoundStream 1.0', ['Primera versión pública: tu música en directo, siempre al volumen justo', 'Gratis y en español e inglés']],
      en: ['SmartSoundStream 1.0', ['First public version: your stream music, always at the right volume', 'Free, in English and Spanish']] },
    { fecha: '2026-12-29', tipo: 'movil',
      es: ['DEOX Sleep 1.2', ['Nueva opción para detectar ronquidos, sin grabar nada', 'La alarma enciende la pantalla en más móviles']],
      en: ['DEOX Sleep 1.2', ['New option to detect snoring, without recording anything', 'The alarm lights up the screen on more phones']] },
    { fecha: '2026-12-28', tipo: 'movil',
      es: ['DEOX Lector y DEOX Sleep', ['Mis dos primeras apps para Android, gratis y sin anuncios']],
      en: ['DEOX Lector and DEOX Sleep', ['My first two Android apps, free and with no ads']] },
    { fecha: '2026-12-28', tipo: 'programa',
      es: ['SUBOBS 1.2', ['Subtítulos también en el idioma que hablas, o en los dos a la vez', 'Se puede cambiar en pleno directo']],
      en: ['SUBOBS 1.2', ['Subtitles in the language you speak too, or in both at once', 'You can switch while you’re live']] },
    { fecha: '2026-12-28', tipo: 'web',
      es: ['Estreno de la web', ['Últimos vídeos y lo último de cada juego', 'Buscador de vídeos y guías en español e inglés', 'Todos los programas en un solo sitio, con su descarga']],
      en: ['The site is live', ['Latest videos and the newest one for each game', 'Video and guide search in English and Spanish', 'Every program in one place, with its download']] },
    { fecha: '2026-12-26', tipo: 'extension',
      es: ['Pestañas Dormidas y Música Sin Pausa', ['Primera versión pública de las dos extensiones para Opera GX']],
      en: ['Pestañas Dormidas and Música Sin Pausa', ['First public version of both Opera GX extensions']] },
    { fecha: '2026-12-26', tipo: 'programa',
      es: ['Dóblate, SUBOBS, VidAssist y DEOX recorder 1.0', ['Primera versión pública de los cuatro programas', 'Gratis y en español e inglés']],
      en: ['Dóblate, SUBOBS, VidAssist and DEOX recorder 1.0', ['First public version of all four programs', 'Free, in English and Spanish']] }
  ],

  ayuda: [
    { es: ['¿Cuánto cuestan los programas?', 'Nada. Son gratis y sin límites. Si te sirven y quieres apoyar el canal, puedes hacerlo con el botón «Apoyar».'],
      en: ['How much do the programs cost?', 'Nothing. They are free, with no limits. If they help you and you want to support the channel, use the “Support me” button.'] },
    { es: ['Windows me saca un aviso azul al instalar', 'Windows lo muestra con programas nuevos de creadores pequeños que no pagan un certificado. Si lo has descargado desde esta web, pulsa «Más información» y luego «Ejecutar de todas formas». Si lo has sacado de otro sitio, no lo abras.'],
      en: ['Windows shows a blue warning when I install', 'Windows shows it for new programs from small creators who don’t pay for a certificate. If you downloaded it from this site, click “More info” and then “Run anyway”. If you got it anywhere else, don’t open it.'] },
    { es: ['¿Funcionan en Mac o en el móvil?', 'Los programas son solo para Windows. Para móvil hay dos apps de Android: DEOX Lector y DEOX Sleep. Las herramientas web sí funcionan en cualquier dispositivo.'],
      en: ['Do they work on Mac or on phones?', 'The programs are Windows only. For phones there are two Android apps: DEOX Lector and DEOX Sleep. The web tools work on any device.'] },
    { es: ['¿Cómo instalo una extensión en Opera GX?', 'Descomprime el archivo en una carpeta que no vayas a borrar. Abre opera://extensions, activa el modo de desarrollador (modo autor), pulsa «Cargar descomprimida» y elige esa carpeta.'],
      en: ['How do I install an extension in Opera GX?', 'Unzip the file into a folder you won’t delete. Open opera://extensions, turn on developer mode, click “Load unpacked” and pick that folder.'] },
    { es: ['¿En qué idiomas están?', 'Los programas están en español e inglés. Las extensiones, de momento, solo en español.'],
      en: ['Which languages are they in?', 'The programs are in Spanish and English. The extensions are Spanish only for now.'] }
  ]
};
