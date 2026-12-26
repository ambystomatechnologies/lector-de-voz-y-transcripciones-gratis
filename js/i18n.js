/**
 * Sistema Bilingüe (Español por defecto / Inglés) y Modal de Donaciones
 * Lector de voz & transcripciones · Ambystoma Technologies
 */

const VOICE_I18N = {
  es: {
    pageTitle: "Lector de voz & transcripciones Ambystoma Technologies · Totalmente Gratuito",
    brandTitle: "Lector de voz &amp; transcripciones<br>Ambystoma Technologies",
    navTTS: "Texto a Voz",
    navTranscribe: "Transcribir Audio",
    btnDonate: "Donar",
    btnDict: "Diccionario",
    btnAbout: "Acerca de",
    btnHelp: "Ayuda",
    adLabel: "Publicidad",
    // TTS View
    ttsStep1Title: "1 · Cargar Libro o Documento",
    ttsStep1Sub: "Formatos: TXT, EPUB, PDF, DOCX, HTML, MD, CSV, SRT, RTF",
    ttsDropText: "<strong>Arrastra y suelta tu archivo aquí</strong> o haz clic para examinar",
    ttsDropFormats: "PDF · EPUB · DOCX (Word) · TXT · HTML · Markdown · Subtítulos",
    ttsStep2Title: "2 · Texto y Vista Previa",
    ttsStep2Sub: "Edita o sigue la lectura en tiempo real",
    tabEditor: "✏️ Editor",
    tabReading: "📖 Modo Lectura",
    textareaPlaceholder: "Escribe o pega aquí el texto que deseas escuchar en voz alta...\nTambién puedes arrastrar o abrir cualquier archivo PDF, EPUB o Word arriba.",
    btnSampleText: "✨ Ejemplo",
    btnCleanText: "🧹 Limpiar Formato",
    btnClearText: "🗑️ Vaciar",
    ttsStep3Title: "3 · Reproducción de Voz",
    ttsStep3Sub: "Control en tiempo real con Web Speech API",
    btnBigPlay: "Escuchar Texto Ahora",
    btnPause: "Pausar",
    btnResume: "Reanudar",
    btnPrev: "Anterior",
    btnNext: "Siguiente",
    btnStop: "Detener por Completo",
    statusReady: "Listo para reproducir.",
    ttsStep4Title: "4 · Ajustes de Voz",
    ttsStep4Sub: "Personaliza acento, velocidad y entonación",
    lblLocale: "Acento o País:",
    optAllLocales: "Todos los acentos",
    lblVoice: "Voz:",
    lblRate: "Velocidad de Lectura:",
    lblPitch: "Tono de Voz:",
    lblVolume: "Volumen:",
    ttsStep5Title: "5 · Diccionario Fonético",
    ttsStep5Sub: "Corrige nombres y palabras (ej. apple → apel)",
    lblActiveRules: "Reglas activas:",
    btnManageDict: "Administrar",
    lblAudioFilename: "Nombre del archivo de audio:",
    lblAudioFilenameHint: "(Editable antes de descargar)",
    btnDownloadAudio: "Descargar Archivo de Audio",
    downloadSubtext: "Guarda el audio sintetizado (.mp3 / .wav) con los ajustes y pronunciación actual",
    // Transcribe View
    trStep1Title: "1 · Cargar Archivo de Audio",
    trStep1Sub: "Formatos: MP3, WAV, M4A, OGG, FLAC, WEBM, AAC",
    trDropText: "<strong>Arrastra tus archivos de audio aquí</strong> o haz clic para examinar",
    trDropFormats: "MP3 · WAV · M4A · OGG · FLAC · AAC · WMA (Sube múltiples archivos a la vez)",
    btnClearAudioFiles: "Vaciar lista",
    lblAudioPreview: "Reproductor previo:",
    btnTranscribeFile: "Proceder a Transcribir Archivos",
    trStep2Title: "2 · Dictado / Grabación en Vivo",
    trStep2Sub: "Transcribe reuniones, notas de voz o dictados al instante",
    btnRecordStart: "Iniciar Grabación y Transcripción",
    lblActiveSpeaker: "Hablante Activo:",
    btnSpeaker1: "🗣️ Hablante 1",
    btnSpeaker2: "🗣️ Hablante 2",
    speakerTip: "💡 Puedes alternar entre Hablante 1 y Hablante 2 mientras hablas para clasificar el diálogo.",
    trStep3Title: "3 · Configuración de Transcripción",
    trStep3Sub: "Formato de salida y diferenciación",
    lblAudioLang: "Idioma del Audio:",
    chkSpeakers: "Diferenciar Hablantes",
    chkTimestamps: "Marcas de tiempo [MM:SS]",
    trStep4Title: "4 · Texto Transcrito",
    trStep4Sub: "Resultado generado en tiempo real",
    transcriptPlaceholder: "Aquí aparecerá el texto transcrito de tu audio o dictado...\n\nEjemplo con formato:\n[00:03] Hablante 1: Buenos días, comenzamos la sesión.\n[00:07] Hablante 2: Perfecto, revisemos los puntos acordados.",
    btnExportTxt: "Guardar en .TXT",
    btnCopyTranscript: "Copiar",
    btnSendToTTS: "Enviar a Texto a Voz ➔",
    // Modals
    dictModalTitle: "Diccionario de Pronunciación Personalizada",
    dictModalSub: "Evita deletreos en nombres extraños de libros y fantasía",
    inputWrittenPh: "Texto en el libro (ej. apple)",
    inputSpokenPh: "Cómo debe sonar (ej. apel)",
    btnAddRule: "+ Agregar",
    dictSearchPh: "🔍 Buscar regla en el diccionario...",
    thWritten: "Texto en el Libro",
    thSpoken: "Cómo debe sonar (Fonética)",
    thAction: "Acción",
    btnImportExcel: "📥 Importar Excel",
    btnExportExcel: "📤 Exportar Excel",
    btnExportJSON: "💾 Exportar JSON",
    btnResetDict: "Restablecer",
    helpModalTitle: "LectorVoz Pro · Guía de Uso",
    helpModalSub: "Instrucciones rápidas y atajos de teclado",
    aboutModalTitle: "Acerca de Ambystoma Pro",
    aboutBuiltBy: "Herramienta desarrollada por <strong>Ambystoma Technologies</strong>.",
    aboutFreeTitle: "Herramienta y Sitio Web 100% Totalmente Gratuito",
    aboutFreeDesc: "El uso de esta plataforma es <strong>completamente gratuito y de libre acceso</strong>. No requiere ningún tipo de registro, no contiene suscripciones de pago ni tarifas ocultas. Puedes leer libros, novelas y documentos ilimitados, transcribir tus audios o dictados y descargar tus archivos de audio de forma totalmente gratuita.",
    aboutPrivTitle: "100% Privado y Procesamiento Local en tu Dispositivo",
    aboutPrivDesc: "Esta herramienta opera de manera <strong>estrictamente local</strong> en el navegador de tu computadora o teléfono celular. Todos los archivos (documentos PDF, libros EPUB, archivos Word DOCX, audios o dictados de voz) se procesan directamente en la memoria de tu dispositivo mediante las APIs nativas del navegador (Web Speech API, PDF.js, Mammoth.js, JSZip). <strong>Ningún archivo, texto o audio se envía, recopila, transmite o almacena en servidores externos</strong>.",
    aboutLegalTitle: "Exención y Descargo de Responsabilidad por Derechos de Autor",
    aboutLegalDesc1: "<strong>Ambystoma Technologies</strong> pone a disposición esta plataforma como una herramienta neutra de asistencia tecnológica, lectura y transcripción. <strong>Ambystoma Technologies no se hace responsable por el contenido, procedencia o posibles infracciones a las leyes de propiedad intelectual o derechos de autor</strong> derivadas de los archivos, libros, textos o audios que los usuarios decidan cargar, procesar o sintetizar.",
    aboutLegalDesc2: "El usuario asume toda la responsabilidad legal respecto al material que utiliza en esta aplicación y declara contar con los derechos, permisos o excepciones de uso personal necesarias para su utilización.",
    btnGotIt: "Entendido",
    footerLine1: "🔊 <strong>Lector de voz &amp; transcripciones Ambystoma Pro</strong> · Desarrollado por <strong>Ambystoma Technologies</strong>.",
    footerLine2: "Contacto: <a href=\"mailto:contact@ambystomatechnologies.com\" style=\"color: #64748b; text-decoration: underline;\">contact@ambystomatechnologies.com</a> · 100% procesamiento local en el navegador · Privado y seguro.",
    // Donate Modal
    donateModalBadge: "COMUNIDAD Y OPEN SOURCE",
    donateModalTitle: "Apoyar a Ambystoma Technologies",
    donateModalSubtitle: "Impulsando la ciencia abierta, herramientas gratuitas y tecnología de vanguardia",
    donateModalIntro: "En <strong>Ambystoma Technologies</strong>, además de desarrollar soluciones tecnológicas y científicas a medida, creemos firmemente en democratizar el acceso al conocimiento y la computación. Por ello, dedicamos gran parte de nuestro esfuerzo a crear y mantener <strong>herramientas 100% gratuitas y de código abierto (Open Source)</strong> para estudiantes, investigadores y laboratorios de todo el mundo.<br><br>Las donaciones nos permiten costear servidores, acelerar nuevas utilidades públicas y mantener vivas y actualizadas las herramientas disponibles. ¡Tu aporte voluntario hace una gran diferencia en la comunidad!",
    donateGlobalRegion: "De cualquier parte del mundo",
    donateGlobalTitle: "PayPal Internacional",
    donateGlobalLabel: "Cuenta / Correo de PayPal:",
    donateCopyEmail: "Copiar Correo",
    donateCopied: "¡Copiado! ✓",
    donateOpenPaypal: "Ir a PayPal ↗",
    donateArgRegion: "Desde Argentina",
    donateArgTitle: "Mercado Pago",
    donateArgSubLabel: "Aporte mensual automático:",
    donateArgSubDesc: "Apoya mes a mes de forma automática el desarrollo de herramientas científicas gratuitas y Open Source de Ambystoma Technologies. Puedes pausar o cancelar cuando quieras.",
    donateMpBtn: "💙 Aportar mensualmente con Mercado Pago ↗",
    donateArgOnceLabel: "O donación por única vez (Alias):",
    donateCopyAlias: "Copiar Alias",
    donateFooterNote: "💡 Muchas gracias por apoyar la investigación científica independiente y el desarrollo tecnológico latinoamericano.",
    donateCryptoRegion: "Descentralizado / Web3",
    donateCryptoTitle: "Criptomonedas",
    donateCryptoTabBtc: "Bitcoin (BTC)",
    donateCryptoTabEth: "Ethereum (ETH)",
    donateCryptoBtcLabel: "Dirección BTC (Native SegWit · BIP-84):",
    donateCryptoEthLabel: "Dirección ETH (Red Ethereum · ERC-20):",
    donateCopyBtc: "Copiar Dirección BTC",
    donateCopyEth: "Copiar Dirección ETH",
    donateCryptoBtcWarn: "<strong>AVISO DE SEGURIDAD:</strong> Envía únicamente Bitcoin (BTC) a esta dirección (formato Native SegWit BIP-84). Si no envías con la configuración exacta, los fondos jamás llegarán a destino y se perderán.",
    donateCryptoEthWarn: "<strong>AVISO DE SEGURIDAD:</strong> Envía únicamente Ethereum (ETH) a esta dirección (red Ethereum ERC-20). Si no envías con la configuración exacta, los fondos jamás llegarán a destino y se perderán."
  },
  en: {
    pageTitle: "Voice Reader & Transcriptions · Ambystoma Technologies · 100% Free",
    brandTitle: "Voice Reader &amp; Transcriptions<br>Ambystoma Technologies",
    navTTS: "Text to Speech",
    navTranscribe: "Transcribe Audio",
    btnDonate: "Donate",
    btnDict: "Dictionary",
    btnAbout: "About",
    btnHelp: "Help",
    adLabel: "Advertisement",
    // TTS View
    ttsStep1Title: "1 · Load Book or Document",
    ttsStep1Sub: "Formats: TXT, EPUB, PDF, DOCX, HTML, MD, CSV, SRT, RTF",
    ttsDropText: "<strong>Drag and drop your file here</strong> or click to browse",
    ttsDropFormats: "PDF · EPUB · DOCX (Word) · TXT · HTML · Markdown · Subtitles",
    ttsStep2Title: "2 · Text & Preview",
    ttsStep2Sub: "Edit or follow real-time highlighted reading",
    tabEditor: "✏️ Editor",
    tabReading: "📖 Reading Mode",
    textareaPlaceholder: "Type or paste the text you want to listen to...\nYou can also drag or open any PDF, EPUB, or Word file above.",
    btnSampleText: "✨ Sample",
    btnCleanText: "🧹 Clean Format",
    btnClearText: "🗑️ Clear",
    ttsStep3Title: "3 · Voice Playback",
    ttsStep3Sub: "Real-time control powered by Web Speech API",
    btnBigPlay: "Listen to Text Now",
    btnPause: "Pause",
    btnResume: "Resume",
    btnPrev: "Previous",
    btnNext: "Next",
    btnStop: "Stop Completely",
    statusReady: "Ready to play.",
    ttsStep4Title: "4 · Voice Settings",
    ttsStep4Sub: "Customize accent, speed, and pitch",
    lblLocale: "Accent or Country:",
    optAllLocales: "All accents",
    lblVoice: "Voice:",
    lblRate: "Reading Speed:",
    lblPitch: "Voice Pitch:",
    lblVolume: "Volume:",
    ttsStep5Title: "5 · Phonetic Dictionary",
    ttsStep5Sub: "Fix names and custom pronunciations (e.g. apple → apel)",
    lblActiveRules: "Active rules:",
    btnManageDict: "Manage",
    lblAudioFilename: "Audio filename:",
    lblAudioFilenameHint: "(Editable before download)",
    btnDownloadAudio: "Download Audio File",
    downloadSubtext: "Saves synthesized audio (.mp3 / .wav) with your current voice & dictionary settings",
    // Transcribe View
    trStep1Title: "1 · Load Audio File",
    trStep1Sub: "Formats: MP3, WAV, M4A, OGG, FLAC, WEBM, AAC",
    trDropText: "<strong>Drag your audio files here</strong> or click to browse",
    trDropFormats: "MP3 · WAV · M4A · OGG · FLAC · AAC · WMA (Upload multiple files at once)",
    btnClearAudioFiles: "Clear list",
    lblAudioPreview: "Audio preview:",
    btnTranscribeFile: "Proceed to Transcribe Files",
    trStep2Title: "2 · Live Dictation / Recording",
    trStep2Sub: "Transcribe meetings, voice notes, or dictation instantly",
    btnRecordStart: "Start Recording & Transcription",
    lblActiveSpeaker: "Active Speaker:",
    btnSpeaker1: "🗣️ Speaker 1",
    btnSpeaker2: "🗣️ Speaker 2",
    speakerTip: "💡 Switch between Speaker 1 and Speaker 2 while speaking to label dialogue.",
    trStep3Title: "3 · Transcription Settings",
    trStep3Sub: "Output format & speaker differentiation",
    lblAudioLang: "Audio Language:",
    chkSpeakers: "Differentiate Speakers",
    chkTimestamps: "Timestamps [MM:SS]",
    trStep4Title: "4 · Transcribed Text",
    trStep4Sub: "Real-time generated result",
    transcriptPlaceholder: "Your transcribed audio or live dictation will appear here...\n\nFormatted example:\n[00:03] Speaker 1: Good morning, let's begin.\n[00:07] Speaker 2: Great, let's review the agenda.",
    btnExportTxt: "Save as .TXT",
    btnCopyTranscript: "Copy",
    btnSendToTTS: "Send to Text-to-Speech ➔",
    // Modals
    dictModalTitle: "Custom Pronunciation Dictionary",
    dictModalSub: "Fix spelling and pronunciation of uncommon names and terms",
    inputWrittenPh: "Text in document (e.g. apple)",
    inputSpokenPh: "How it should sound (e.g. apel)",
    btnAddRule: "+ Add",
    dictSearchPh: "🔍 Search rule in dictionary...",
    thWritten: "Written Text",
    thSpoken: "Phonetic Pronunciation",
    thAction: "Action",
    btnImportExcel: "📥 Import Excel",
    btnExportExcel: "📤 Export Excel",
    btnExportJSON: "💾 Export JSON",
    btnResetDict: "Reset",
    helpModalTitle: "Voice Reader Pro · User Guide",
    helpModalSub: "Quick guide & keyboard shortcuts",
    aboutModalTitle: "About Ambystoma Pro",
    aboutBuiltBy: "Tool developed by <strong>Ambystoma Technologies</strong>.",
    aboutFreeTitle: "100% Free Tool & Platform",
    aboutFreeDesc: "This platform is <strong>completely free and open-access</strong>. No registration required, no paid subscriptions, and no hidden fees. Read unlimited books and documents, transcribe audio files or live speech, and download audio freely.",
    aboutPrivTitle: "100% Private · Client-Side Local Processing",
    aboutPrivDesc: "This tool runs <strong>strictly locally</strong> inside your browser. All files (PDF, EPUB, DOCX, audio, and dictation) are processed directly in your device memory using native browser APIs. <strong>No files, text, or audio are ever sent to or stored on external servers</strong>.",
    aboutLegalTitle: "Copyright & Legal Disclaimer",
    aboutLegalDesc1: "<strong>Ambystoma Technologies</strong> provides this platform as a neutral assistive reading and transcription tool. <strong>Ambystoma Technologies is not responsible for the content, origin, or potential intellectual property or copyright infringements</strong> related to user-uploaded files.",
    aboutLegalDesc2: "The user assumes full legal responsibility for all material processed with this application.",
    btnGotIt: "Got it",
    footerLine1: "🔊 <strong>Ambystoma Pro Voice Reader &amp; Transcriptions</strong> · Developed by <strong>Ambystoma Technologies</strong>.",
    footerLine2: "Contact: <a href=\"mailto:contact@ambystomatechnologies.com\" style=\"color: #64748b; text-decoration: underline;\">contact@ambystomatechnologies.com</a> · 100% local in-browser processing · Private &amp; secure.",
    // Donate Modal
    donateModalBadge: "COMMUNITY & OPEN SOURCE",
    donateModalTitle: "Support Ambystoma Technologies",
    donateModalSubtitle: "Empowering open science, free tools, and tailored deep-tech solutions",
    donateModalIntro: "At <strong>Ambystoma Technologies</strong>, alongside developing custom hardware and software solutions, we believe in democratizing access to science and computing. That is why we actively build and maintain <strong>100% free and Open Source tools</strong> for researchers, students, and lab professionals worldwide.<br><br>Donations directly fund infrastructure, ensure continuous maintenance, and empower us to keep creating public tools for everyone. Every contribution drives open science forward!",
    donateGlobalRegion: "Anywhere in the world",
    donateGlobalTitle: "PayPal International",
    donateGlobalLabel: "PayPal Account / Email:",
    donateCopyEmail: "Copy Email",
    donateCopied: "Copied! ✓",
    donateOpenPaypal: "Open PayPal ↗",
    donateArgRegion: "From Argentina",
    donateArgTitle: "Mercado Pago",
    donateArgSubLabel: "Automatic monthly contribution:",
    donateArgSubDesc: "Automatically support the development of free & Open Source scientific tools by Ambystoma Technologies every month. Pause or cancel anytime.",
    donateMpBtn: "💙 Support Monthly via Mercado Pago ↗",
    donateArgOnceLabel: "Or one-time donation (Alias):",
    donateCopyAlias: "Copy Alias",
    donateFooterNote: "💡 Thank you for empowering Latin American deep tech and open scientific research.",
    donateCryptoRegion: "Decentralized / Web3",
    donateCryptoTitle: "Cryptocurrency",
    donateCryptoTabBtc: "Bitcoin (BTC)",
    donateCryptoTabEth: "Ethereum (ETH)",
    donateCryptoBtcLabel: "BTC Address (Native SegWit · BIP-84):",
    donateCryptoEthLabel: "ETH Address (Ethereum Network · ERC-20):",
    donateCopyBtc: "Copy BTC Address",
    donateCopyEth: "Copy ETH Address",
    donateCryptoBtcWarn: "<strong>SECURITY WARNING:</strong> Send only Bitcoin (BTC) to this address (Native SegWit BIP-84 format). If you do not send using the exact configuration, the funds will never reach their destination and will be lost.",
    donateCryptoEthWarn: "<strong>SECURITY WARNING:</strong> Send only Ethereum (ETH) to this address (Ethereum ERC-20 network). If you do not send using the exact configuration, the funds will never reach their destination and will be lost."
  }
};

let currentLang = 'es';

function t(key) {
  return (VOICE_I18N[currentLang] && VOICE_I18N[currentLang][key]) || VOICE_I18N.es[key] || key;
}

function setLanguage(lang, savePreference = false) {
  if (!VOICE_I18N[lang]) lang = 'es';
  currentLang = lang;
  window.currentLang = lang;
  document.documentElement.lang = lang;
  if (savePreference) {
    localStorage.setItem('lector_voz_lang_v2', lang);
  }

  const dict = VOICE_I18N[lang];
  if (dict.pageTitle) document.title = dict.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) {
      el.placeholder = dict[key];
    }
  });

  const btnEn = document.getElementById('btn-lang-en');
  const btnEs = document.getElementById('btn-lang-es');
  if (btnEn && btnEs) {
    btnEn.classList.toggle('active', lang === 'en');
    btnEs.classList.toggle('active', lang === 'es');
  }
}

function openDonateModal() {
  const modal = document.getElementById('donate-modal');
  if (modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closeDonateModal() {
  const modal = document.getElementById('donate-modal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }
}

function closeDonateModalOnBackdrop(event) {
  if (event.target.id === 'donate-modal') {
    closeDonateModal();
  }
}

function switchCryptoTab(crypto) {
  const modal = document.getElementById('donate-modal');
  if (!modal) return;
  modal.querySelectorAll('.donate-crypto-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-crypto') === crypto);
  });
  modal.querySelectorAll('.donate-crypto-panel').forEach(panel => {
    panel.classList.toggle('active', panel.getAttribute('data-crypto-panel') === crypto);
  });
}

function copyToClipboard(text, btnElement, successMsg, originalMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(showSuccess).catch(fallback);
  } else {
    fallback();
  }
  function fallback() {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try { document.execCommand('copy'); showSuccess(); } catch (err) { alert('Error: ' + text); }
    document.body.removeChild(textarea);
  }
  function showSuccess() {
    if (!btnElement) return;
    btnElement.classList.add('copied');
    const textSpan = btnElement.querySelector('span');
    const okText = t('donateCopied') || (currentLang === 'en' ? 'Copied! ✓' : '¡Copiado! ✓');
    if (textSpan) textSpan.textContent = okText;
    setTimeout(() => {
      btnElement.classList.remove('copied');
      if (textSpan) {
        const key = textSpan.getAttribute('data-i18n');
        if (key && VOICE_I18N[currentLang] && VOICE_I18N[currentLang][key]) {
          textSpan.innerHTML = VOICE_I18N[currentLang][key];
        } else {
          textSpan.textContent = originalMsg;
        }
      }
    }, 2200);
  }
}

window.t = t;
window.setLanguage = setLanguage;
window.currentLang = currentLang;
window.openDonateModal = openDonateModal;
window.closeDonateModal = closeDonateModal;
window.closeDonateModalOnBackdrop = closeDonateModalOnBackdrop;
window.switchCryptoTab = switchCryptoTab;
window.copyToClipboard = copyToClipboard;

document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('lector_voz_lang_v2');
  setLanguage(saved === 'en' ? 'en' : 'es', false);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDonateModal();
  }
});
