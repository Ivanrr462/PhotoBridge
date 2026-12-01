// Todos los textos de la web en español e inglés. La versión española vive en "/" y la inglesa en "/en/".

export type Lang = "es" | "en";
export const LANGS: Lang[] = ["es", "en"];
export const homePath = (lang: Lang) => (lang === "es" ? "/" : "/en/");

const es = {
  meta: {
    title: "PhotoBridge · Pasa las fotos del móvil al ordenador",
    description:
      "Pasa las fotos y vídeos del móvil al ordenador por tu wifi. Sin cables, sin cuentas y sin subir nada a internet.",
    locale: "es_ES",
  },
  nav: {
    how: "Cómo funciona",
    features: "Ventajas",
    help: "Ayuda",
    download: "Descargar",
    home: "PhotoBridge, inicio",
    sections: "Secciones",
    language: "Idioma",
    suggestion: "Esta página también está en español.",
    suggestionAction: "Ver en español",
  },
  hero: {
    eyebrow: "100 % local · tus fotos no salen de casa",
    titleHtml: 'Tus fotos, del móvil <span class="gradient-text">al ordenador</span> en segundos',
    lead: "Escanea un código QR, elige las fotos y listo. Sin cables, sin cuentas y sin subir nada a internet: todo viaja por la wifi de tu casa.",
    download: "Descargar para Windows",
    how: "Cómo funciona",
    trust: ["Gratis", "Sin cuenta", "Android y iPhone", "Windows 10 y 11"],
    size: (size: string) => `Descarga de ${size}. No necesita instalación.`,
  },
  showcase: {
    folder: "Imágenes › PhotoBridge",
    received: "18 fotos recibidas",
    saved: "Guardadas en Imágenes",
    wifi: "Por tu wifi",
    connected: "Conectado a TU-PC",
    sending: "Enviando",
    sendingCount: "18 de 24",
    note: "Deja esta página abierta",
  },
  steps: {
    eyebrow: "Cómo funciona",
    titleHtml: 'Tres pasos. <span class="gradient-text">Cero complicaciones.</span>',
    subtitle: "Si sabes hacer una foto con el móvil, sabes usar PhotoBridge.",
    scanWithPhone: "Escanea con tu móvil",
    openPill: "Abrir PhotoBridge",
    sendPill: "Enviar al ordenador",
    items: [
      {
        title: "Abre PhotoBridge en el ordenador",
        textHtml: "Descárgalo y haz doble clic. Aparece una ventana con un código QR. No hay que instalar ni configurar nada.",
      },
      {
        title: "Escanea el QR con la cámara",
        textHtml:
          "Apunta con la cámara del móvil y toca el aviso que aparece. PhotoBridge se abre en el navegador, sin instalar ninguna app.",
      },
      {
        title: "Elige tus fotos y pulsa «Enviar»",
        textHtml:
          "Selecciona fotos y vídeos. En unos segundos estarán en la carpeta <strong>Imágenes › PhotoBridge</strong>.",
      },
    ],
    requirementHtml:
      "<strong>Solo una condición:</strong> el móvil y el ordenador tienen que estar conectados a la <strong>misma wifi</strong> (el ordenador también puede ir por cable al mismo router).",
  },
  features: {
    eyebrow: "Ventajas",
    titleHtml: 'Pensado para que <span class="gradient-text">cualquiera</span> pueda usarlo',
    subtitle: "Sin menús raros ni ajustes complicados: solo pasar tus fotos, rápido y en privado.",
    privacyTitle: "Tus fotos no salen de casa",
    privacyText:
      "Van directas del móvil al ordenador por tu wifi. No pasan por ningún servidor, no se suben a la nube y nadie más puede verlas.",
    yourWifi: "Tu wifi",
    internet: "Internet",
    accountsTitle: "Sin cuentas ni contraseñas",
    accountsText: "No te registras en nada ni das tu correo. Escaneas y listo.",
    qualityTitle: "Calidad original",
    qualityText: "PhotoBridge no comprime nada y conserva la fecha en que se hizo cada foto o vídeo, también en el iPhone.",
    speedTitle: "A la velocidad de tu wifi",
    speedText:
      "Envía varias fotos a la vez y los vídeos grandes por partes. Si se corta, sigue donde se quedó y nunca duplica lo que ya está en el ordenador.",
    secureTitle: "Solo tu móvil puede enviar",
    secureText: "El QR lleva una clave secreta única. Sin ella, tu ordenador rechaza cualquier envío.",
  },
  compare: {
    eyebrow: "Antes y después",
    titleHtml: 'Olvídate de los <span class="gradient-text">apaños de siempre</span>',
    beforeTitle: "Hasta ahora",
    before: [
      "Buscar el cable y el adaptador, y esperar a que el ordenador reconozca el móvil",
      "Enviarte las fotos por WhatsApp y que lleguen comprimidas",
      "Mandártelas por correo de cinco en cinco",
      "Subirlas a la nube para volver a descargarlas",
    ],
    afterTitle: "Con PhotoBridge",
    after: [
      "Escaneas un QR y ya estás conectado",
      "Fotos y vídeos en calidad original",
      "Cientos de fotos de una vez",
      "Todo se queda en tu casa",
    ],
  },
  faq: {
    eyebrow: "Ayuda",
    title: "Preguntas frecuentes",
    subtitle: "Las dudas más habituales la primera vez que usas PhotoBridge.",
    items: [
      {
        q: "El navegador dice que el archivo «no se descarga habitualmente»",
        a: "Chrome y Edge lo avisan con los programas nuevos que aún tienen pocas descargas. Abre el menú de la descarga (los tres puntos) y elige <strong>«Conservar»</strong>.",
      },
      {
        q: "Al abrirlo, Windows dice «Windows protegió su PC»",
        a: "Es normal con programas nuevos que todavía no son muy conocidos. Pulsa <strong>«Más información»</strong> y después <strong>«Ejecutar de todas formas»</strong>. Solo pasa la primera vez.",
      },
      {
        q: "Aparece un aviso del Firewall de Windows",
        a: "PhotoBridge necesita permiso para que el móvil pueda conectarse. Marca <strong>«Redes privadas»</strong> y pulsa <strong>«Permitir acceso»</strong>.",
      },
      {
        q: "Escaneo el QR pero la página no carga",
        a: `Casi siempre es cosa de la red. Comprueba esto:
      <ul>
        <li>El móvil está conectado a la <strong>misma wifi</strong> que el ordenador y no está usando datos móviles (4G/5G).</li>
        <li>No estás en una red de <strong>invitados</strong>: suelen impedir que los dispositivos se vean entre sí.</li>
        <li>En Windows la red tiene que ser <strong>privada</strong>: ve a <em>Configuración › Red e Internet › Wi-Fi</em> (o Ethernet), entra en tu red y elige <strong>«Red privada»</strong>.</li>
        <li>PhotoBridge sigue abierto en el ordenador.</li>
      </ul>`,
      },
      {
        q: "¿Dónde se guardan las fotos?",
        a: "En la carpeta <strong>Imágenes › PhotoBridge</strong>. Puedes abrirla o elegir otra con los botones de la ventana de PhotoBridge.",
      },
      {
        q: "¿Qué pasa si se bloquea el móvil o se corta la wifi?",
        a: "Nada grave: los archivos se envían por trozos y PhotoBridge recuerda por dónde iba. Al volver a la página, <strong>sigue donde se quedó</strong>, incluso a mitad de un vídeo grande. Aun así, lo más rápido es dejar la pantalla encendida mientras se envía.",
      },
      {
        q: "¿Funciona con las Live Photos del iPhone?",
        a: `Sí, pero desde el navegador el iPhone solo entrega la <strong>foto</strong>, no el movimiento (es una limitación de iOS). Para guardar también el movimiento:
      <ul>
        <li>En <em>Fotos</em>, abre la Live Photo y toca <strong>Compartir › Guardar como vídeo</strong>.</li>
        <li>Envía ese vídeo con PhotoBridge junto con la foto.</li>
      </ul>`,
      },
      {
        q: "Los vídeos del iPhone llegan con menos calidad",
        a: `Al elegirlos desde la fototeca, el iPhone puede comprimirlos antes de enviarlos. Para mandarlos en calidad original:
      <ul>
        <li>En <em>Fotos</em>, selecciónalos y toca <strong>Compartir › Guardar en Archivos</strong>.</li>
        <li>En PhotoBridge, pulsa <strong>Elegir desde Archivos</strong>, entra en la app Archivos y selecciónalos.</li>
      </ul>`,
      },
      {
        q: "Si envío la misma foto dos veces, ¿se duplica?",
        a: "No. PhotoBridge reconoce las fotos y vídeos que ya tiene el ordenador y no los vuelve a copiar, así que puedes enviar el carrete entero sin miedo.",
      },
      {
        q: "¿Se mantiene la fecha de las fotos?",
        a: "Sí. PhotoBridge lee la fecha real en que se hizo cada foto o vídeo (también en los HEIC y MOV del iPhone) y la aplica al archivo, así que en el ordenador se ordenan bien.",
      },
      {
        q: "¿Puedo ver en el ordenador las fotos que voy recibiendo?",
        a: "Sí. En cuanto el móvil escanea el código, la ventana de PhotoBridge cambia el QR por una galería en directo: verás qué se está recibiendo y las miniaturas de todo lo que llega. Haz clic en cualquiera para abrirla, o pulsa <strong>«Abrir carpeta»</strong> para verlas todas.",
      },
      {
        q: "¿Puedo ver y borrar las fotos desde PhotoBridge?",
        a: "Sí. Haz clic en cualquier miniatura para verla a pantalla completa dentro de PhotoBridge (los vídeos se reproducen ahí mismo). Para borrar, usa la papelera de cada foto o <strong>«Seleccionar»</strong> para borrar varias a la vez. Van a la <strong>Papelera de reciclaje</strong> de Windows, así que puedes recuperarlas si te equivocas.",
      },
      {
        q: "¿Cómo actualizo PhotoBridge?",
        a: "No tienes que hacer nada especial: cuando hay una versión nueva, PhotoBridge te avisa al abrirlo. Pulsa <strong>«Sí»</strong> y en unos segundos se descarga, se instala y se vuelve a abrir solo.",
      },
      {
        q: "¿Funciona si no estoy en casa?",
        a: "No, y es a propósito: el móvil y el ordenador tienen que estar en la misma red. Así tus fotos nunca viajan por internet.",
      },
      {
        q: "¿Alguien de mi wifi podría enviarme fotos?",
        a: "No. El código QR incluye una clave secreta única de tu ordenador y PhotoBridge rechaza cualquier envío que no la tenga.",
      },
    ],
  },
  final: {
    title: "¿Listo para pasar tus fotos?",
    text: "Descárgalo gratis, ábrelo y en un minuto tendrás tus fotos en el ordenador.",
    download: "Descargar para Windows",
    fine: (size: string) => `Gratis · ${size} · Windows 10 y 11`,
  },
  footer: {
    tagline: "Tus fotos, del móvil al ordenador, sin salir de casa.",
    nav: "Pie de página",
    releaseNotes: "Notas de la versión",
  },
};

type Strings = typeof es;

const en: Strings = {
  meta: {
    title: "PhotoBridge · Send photos from your phone to your PC",
    description:
      "Send photos and videos from your phone to your computer over your Wi-Fi. No cables, no accounts and nothing uploaded to the internet.",
    locale: "en_US",
  },
  nav: {
    how: "How it works",
    features: "Features",
    help: "Help",
    download: "Download",
    home: "PhotoBridge, home",
    sections: "Sections",
    language: "Language",
    suggestion: "This page is also available in English.",
    suggestionAction: "View in English",
  },
  hero: {
    eyebrow: "100% local · your photos never leave home",
    titleHtml: 'Your photos, from phone <span class="gradient-text">to computer</span> in seconds',
    lead: "Scan a QR code, pick your photos and you're done. No cables, no accounts and nothing uploaded to the internet: everything travels over your home Wi-Fi.",
    download: "Download for Windows",
    how: "How it works",
    trust: ["Free", "No account", "Android and iPhone", "Windows 10 and 11"],
    size: (size: string) => `${size} download. No installation needed.`,
  },
  showcase: {
    folder: "Pictures › PhotoBridge",
    received: "18 photos received",
    saved: "Saved to Pictures",
    wifi: "Over your Wi-Fi",
    connected: "Connected to YOUR-PC",
    sending: "Sending",
    sendingCount: "18 of 24",
    note: "Keep this page open",
  },
  steps: {
    eyebrow: "How it works",
    titleHtml: 'Three steps. <span class="gradient-text">Zero hassle.</span>',
    subtitle: "If you can take a photo with your phone, you can use PhotoBridge.",
    scanWithPhone: "Scan with your phone",
    openPill: "Open PhotoBridge",
    sendPill: "Send to computer",
    items: [
      {
        title: "Open PhotoBridge on your computer",
        textHtml: "Download it and double-click. A window with a QR code appears. Nothing to install or set up.",
      },
      {
        title: "Scan the QR with your camera",
        textHtml:
          "Point your phone's camera at it and tap the link that pops up. PhotoBridge opens in the browser, no app to install.",
      },
      {
        title: "Pick your photos and tap “Send”",
        textHtml: "Choose photos and videos. In a few seconds they'll be in the <strong>Pictures › PhotoBridge</strong> folder.",
      },
    ],
    requirementHtml:
      "<strong>Just one requirement:</strong> your phone and computer must be connected to the <strong>same Wi-Fi</strong> (the computer can also be wired to the same router).",
  },
  features: {
    eyebrow: "Features",
    titleHtml: 'Designed so <span class="gradient-text">anyone</span> can use it',
    subtitle: "No confusing menus or settings: just move your photos, quickly and privately.",
    privacyTitle: "Your photos never leave home",
    privacyText:
      "They go straight from your phone to your computer over your Wi-Fi. No servers, no cloud uploads, and nobody else can see them.",
    yourWifi: "Your Wi-Fi",
    internet: "Internet",
    accountsTitle: "No accounts, no passwords",
    accountsText: "No sign-up, no email address. Just scan and go.",
    qualityTitle: "Original quality",
    qualityText:
      "PhotoBridge never compresses anything and keeps the date each photo or video was taken, iPhone included.",
    speedTitle: "As fast as your Wi-Fi",
    speedText:
      "Sends several photos at once and big videos in chunks. If it gets cut off, it picks up where it left off and never duplicates what's already on your computer.",
    secureTitle: "Only your phone can send",
    secureText: "The QR code carries a unique secret key. Without it, your computer rejects any upload.",
  },
  compare: {
    eyebrow: "Before and after",
    titleHtml: 'Forget the <span class="gradient-text">usual workarounds</span>',
    beforeTitle: "Until now",
    before: [
      "Hunting for the cable and adapter, then waiting for the computer to recognize the phone",
      "Sending photos to yourself on WhatsApp and getting them compressed",
      "Emailing them to yourself five at a time",
      "Uploading them to the cloud just to download them again",
    ],
    afterTitle: "With PhotoBridge",
    after: [
      "Scan a QR and you're connected",
      "Photos and videos in original quality",
      "Hundreds of photos in one go",
      "Everything stays at home",
    ],
  },
  faq: {
    eyebrow: "Help",
    title: "Frequently asked questions",
    subtitle: "The most common questions the first time you use PhotoBridge.",
    items: [
      {
        q: "My browser says the file “isn't commonly downloaded”",
        a: "Chrome and Edge show this for new programs that don't have many downloads yet. Open the download's menu (the three dots) and choose <strong>“Keep”</strong>.",
      },
      {
        q: "When I open it, Windows says “Windows protected your PC”",
        a: "That's normal for new programs that aren't widely known yet. Click <strong>“More info”</strong> and then <strong>“Run anyway”</strong>. It only happens the first time.",
      },
      {
        q: "A Windows Firewall prompt appears",
        a: "PhotoBridge needs permission so your phone can connect. Tick <strong>“Private networks”</strong> and click <strong>“Allow access”</strong>.",
      },
      {
        q: "I scan the QR but the page doesn't load",
        a: `It's almost always the network. Check that:
      <ul>
        <li>Your phone is on the <strong>same Wi-Fi</strong> as your computer and isn't using mobile data (4G/5G).</li>
        <li>You're not on a <strong>guest</strong> network: they usually stop devices from seeing each other.</li>
        <li>On Windows the network must be <strong>private</strong>: go to <em>Settings › Network &amp; internet › Wi-Fi</em> (or Ethernet), open your network and choose <strong>“Private network”</strong>.</li>
        <li>PhotoBridge is still open on your computer.</li>
      </ul>`,
      },
      {
        q: "Where are the photos saved?",
        a: "In the <strong>Pictures › PhotoBridge</strong> folder. You can open it or choose another one with the buttons in the PhotoBridge window.",
      },
      {
        q: "What if my phone locks or the Wi-Fi drops?",
        a: "Nothing bad happens: files are sent in chunks and PhotoBridge remembers where it was. When you go back to the page, it <strong>picks up where it left off</strong>, even halfway through a big video. Still, keeping the screen on while sending is fastest.",
      },
      {
        q: "Does it work with iPhone Live Photos?",
        a: `Yes, but from the browser the iPhone only hands over the <strong>photo</strong>, not the motion (an iOS limitation). To keep the motion too:
      <ul>
        <li>In <em>Photos</em>, open the Live Photo and tap <strong>Share › Save as Video</strong>.</li>
        <li>Send that video with PhotoBridge along with the photo.</li>
      </ul>`,
      },
      {
        q: "iPhone videos arrive in lower quality",
        a: `When picked from the photo library, the iPhone may compress them before sending. To send them in original quality:
      <ul>
        <li>In <em>Photos</em>, select them and tap <strong>Share › Save to Files</strong>.</li>
        <li>In PhotoBridge, tap <strong>Choose from Files</strong>, open the Files app and select them.</li>
      </ul>`,
      },
      {
        q: "If I send the same photo twice, is it duplicated?",
        a: "No. PhotoBridge recognizes the photos and videos already on your computer and doesn't copy them again, so you can send your whole camera roll without worrying.",
      },
      {
        q: "Do photos keep their date?",
        a: "Yes. PhotoBridge reads the real date each photo or video was taken (including iPhone HEIC and MOV files) and applies it to the file, so they sort correctly on your computer.",
      },
      {
        q: "Can I see the photos on my computer as they arrive?",
        a: "Yes. As soon as your phone scans the code, the PhotoBridge window swaps the QR for a live gallery: you'll see what's being received and thumbnails of everything that arrives. Click any of them to open it, or click <strong>“Open folder”</strong> to see them all.",
      },
      {
        q: "Can I view and delete photos from PhotoBridge?",
        a: "Yes. Click any thumbnail to view it full screen inside PhotoBridge (videos play right there). To delete, use the trash icon on each photo or <strong>“Select”</strong> to delete several at once. They go to the Windows <strong>Recycle Bin</strong>, so you can restore them if you make a mistake.",
      },
      {
        q: "How do I update PhotoBridge?",
        a: "You don't need to do anything special: when there's a new version, PhotoBridge tells you when you open it. Click <strong>“Update now”</strong> and in a few seconds it downloads, installs and reopens by itself.",
      },
      {
        q: "Does it work when I'm away from home?",
        a: "No, and that's on purpose: your phone and computer must be on the same network. That way your photos never travel over the internet.",
      },
      {
        q: "Could someone on my Wi-Fi send me photos?",
        a: "No. The QR code includes a secret key unique to your computer, and PhotoBridge rejects any upload without it.",
      },
    ],
  },
  final: {
    title: "Ready to move your photos?",
    text: "Download it for free, open it, and in a minute your photos will be on your computer.",
    download: "Download for Windows",
    fine: (size: string) => `Free · ${size} · Windows 10 and 11`,
  },
  footer: {
    tagline: "Your photos, from phone to computer, without leaving home.",
    nav: "Footer",
    releaseNotes: "Release notes",
  },
};

export const strings: Record<Lang, Strings> = { es, en };

/** Idioma de la página según su ruta: todo lo que cuelga de /en/ está en inglés. */
export function getLang(url: URL): Lang {
  return url.pathname === "/en" || url.pathname.startsWith("/en/") ? "en" : "es";
}

export const t = (url: URL) => strings[getLang(url)];
