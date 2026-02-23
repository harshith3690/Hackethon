// app.js - edited: panel occupies 50% (or full on small screens), backdrop blur, login logo restored
(() => {
  // vendor & city images
  const IMAGES = {
    rapido: "https://play-lh.googleusercontent.com/9HyDHKMpf6qa6EPhUbX3qgVmdbCQnkYtQxjoM_GgAaQCBlGY0XJcgYiu5jpnm0nZP6Q",
    ola: "https://static.businessworld.in/OLA_20240808175023_original_image_16.webp",
    uber: "https://logospng.org/download/uber/logo-uber-preta-4096.png",
    quickride: "https://quickride.in/assets/images/logo200x200.png",
    metro: "https://images.seeklogo.com/logo-png/50/2/namma-metro-logo-png_seeklogo-507199.png",
    bus_image: "https://i.ytimg.com/vi/gBOaSlteoVA/maxresdefault.jpg"
  };

  // Translations object
  const translations = {
    en: {
      appTitle: 'Urban Commute',
      signIn: 'Sign In',
      emailAddress: 'Email Address',
      password: 'Password',
      continueWithoutAccount: 'Continue without account',
      editProfile: 'Edit Profile',
      womenSafetySettings: 'Women Safety Settings',
      logout: 'Logout',
      sendFeedback: 'Send Feedback',
      preferences: 'Preferences',
      preferredMode: 'Preferred mode',
      sosQuickDial: 'SOS Quick Dial',
      callEmergencyContacts: 'Call emergency contacts instantly',
      autoShareLocation: 'Auto Share Location',
      shareLiveLocation: 'Share live location when SOS is triggered',
      addEmergencyContacts: 'Add emergency contacts',
      phoneNumber: 'Phone number (eg +9198...)',
      add: 'Add',
      testSOS: 'Test SOS',
      enableLocation: '📍 Enable location for more accurate routes',
      enable: 'Enable',
      from: 'From (Starting Point)',
      to: 'To (Destination)',
      findRoute: 'Find Route',
      results: 'Results',
      preferred: 'Preferred',
      alternatives: 'Alternatives',
      changeLanguage: 'Change language',
      bus: 'Bus',
      metro: 'Metro',
      bike: 'Bike',
      auto: 'Auto',
      carpool: 'Carpool'
    },
    hi: {
      appTitle: 'शहरी यात्रा',
      signIn: 'साइन इन करें',
      emailAddress: 'ईमेल पता',
      password: 'पासवर्ड',
      continueWithoutAccount: 'बिना खाते के जारी रखें',
      editProfile: 'प्रोफ़ाइल संपादित करें',
      womenSafetySettings: 'महिला सुरक्षा सेटिंग्स',
      logout: 'लॉगआउट',
      sendFeedback: 'प्रतिक्रिया भेजें',
      preferences: 'प्राथमिकताएं',
      preferredMode: 'पसंदीदा मोड',
      sosQuickDial: 'SOS त्वरित डायल',
      callEmergencyContacts: 'आपातकालीन संपर्कों को तुरंत कॉल करें',
      autoShareLocation: 'स्वचालित स्थान साझा करें',
      shareLiveLocation: 'SOS ट्रिगर होने पर लाइव स्थान साझा करें',
      addEmergencyContacts: 'आपातकालीन संपर्क जोड़ें',
      phoneNumber: 'फ़ोन नंबर (जैसे +9198...)',
      add: 'जोड़ें',
      testSOS: 'SOS परीक्षण',
      enableLocation: '📍 अधिक सटीक मार्गों के लिए स्थान सक्षम करें',
      enable: 'सक्षम करें',
      from: 'से (प्रारंभिक बिंदु)',
      to: 'तक (गंतव्य)',
      findRoute: 'मार्ग खोजें',
      results: 'परिणाम',
      preferred: 'पसंदीदा',
      alternatives: 'विकल्प',
      changeLanguage: 'भाषा बदलें',
      bus: 'बस',
      metro: 'मेट्रो',
      bike: 'बाइक',
      auto: 'ऑटो',
      carpool: 'कारपूल'
    },
    kn: {
      appTitle: 'ನಗರ ಪ್ರಯಾಣ',
      signIn: 'ಸೈನ್ ಇನ್',
      emailAddress: 'ಇಮೇಲ್ ವಿಳಾಸ',
      password: 'ಪಾಸ್ವರ್ಡ್',
      continueWithoutAccount: 'ಖಾತೆಯಿಲ್ಲದೆ ಮುಂದುವರಿಸಿ',
      editProfile: 'ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ',
      womenSafetySettings: 'ಮಹಿಳಾ ಸುರಕ್ಷತೆ ಸೆಟ್ಟಿಂಗ್ಗಳು',
      logout: 'ಲಾಗ್ ಔಟ್',
      sendFeedback: 'ಪ್ರತಿಕ್ರಿಯೆ ಕಳುಹಿಸಿ',
      preferences: 'ಆದ್ಯತೆಗಳು',
      preferredMode: 'ಆದ್ಯತೆಯ ಮೋಡ್',
      sosQuickDial: 'SOS ತ್ವರಿತ ಡಯಲ್',
      callEmergencyContacts: 'ತುರ್ತು ಸಂಪರ್ಕಗಳಿಗೆ ತಕ್ಷಣ ಕರೆ ಮಾಡಿ',
      autoShareLocation: 'ಸ್ವಯಂ ಸ್ಥಳ ಹಂಚಿಕೆ',
      shareLiveLocation: 'SOS ಪ್ರಚೋದಿಸಿದಾಗ ಲೈವ್ ಸ್ಥಳವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ',
      addEmergencyContacts: 'ತುರ್ತು ಸಂಪರ್ಕಗಳನ್ನು ಸೇರಿಸಿ',
      phoneNumber: 'ಫೋನ್ ಸಂಖ್ಯೆ (ಉದಾ +9198...)',
      add: 'ಸೇರಿಸಿ',
      testSOS: 'SOS ಪರೀಕ್ಷೆ',
      enableLocation: '📍 ಹೆಚ್ಚು ನಿಖರವಾದ ಮಾರ್ಗಗಳಿಗಾಗಿ ಸ್ಥಳವನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ',
      enable: 'ಸಕ್ರಿಯಗೊಳಿಸಿ',
      from: 'ಇಂದ (ಪ್ರಾರಂಭದ ಬಿಂದು)',
      to: 'ಗೆ (ಗಮ್ಯಸ್ಥಾನ)',
      findRoute: 'ಮಾರ್ಗ ಹುಡುಕಿ',
      results: 'ಫಲಿತಾಂಶಗಳು',
      preferred: 'ಆದ್ಯತೆ',
      alternatives: 'ಪರ್ಯಾಯಗಳು',
      changeLanguage: 'ಭಾಷೆ ಬದಲಾಯಿಸಿ',
      bus: 'ಬಸ್',
      metro: 'ಮೆಟ್ರೋ',
      bike: 'ಬೈಕ್',
      auto: 'ಆಟೋ',
      carpool: 'ಕಾರ್ಪೂಲ್'
    }
  };

  // Translation function
  function translatePage(lang) {
    const t = translations[lang] || translations.en;
    const langCode = lang || 'en';
    
    // Update document language
    document.documentElement.lang = langCode;
    
    // Update text elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) {
        if (el.tagName === 'INPUT' && el.type !== 'submit' && el.type !== 'button') {
          el.placeholder = t[key];
        } else if (el.tagName === 'OPTION') {
          el.textContent = t[key];
        } else {
          el.textContent = t[key];
        }
      }
    });
    
    // Update specific elements by ID
    const updates = {
      'locBannerText': t.enableLocation,
      'enableLoc': t.enable,
      'findBtn': t.findRoute,
      'results': t.results,
      'prefDisplay': capitalize(t[state.preferred] || state.preferred),
      'altContent': t.alternatives
    };
    
    Object.keys(updates).forEach(id => {
      const el = document.getElementById(id);
      if (el && updates[id]) {
        if (id === 'prefDisplay') {
          el.textContent = capitalize(t[state.preferred] || state.preferred);
        } else if (id === 'altContent') {
          // This is a container, update the header
          const header = el.previousElementSibling;
          if (header && header.tagName === 'H4') header.textContent = t.alternatives;
        } else {
          el.textContent = updates[id];
        }
      }
    });
    
    // Update mode buttons
    qa('.mode').forEach(btn => {
      const mode = btn.dataset.mode;
      if (t[mode]) {
        const emoji = btn.textContent.match(/[\u{1F300}-\u{1F9FF}]/u)?.[0] || '';
        btn.textContent = `${emoji} ${t[mode]}`;
      }
    });
    
    // Update mode select options
    if (modeSelect) {
      Array.from(modeSelect.options).forEach(opt => {
        const mode = opt.value;
        if (t[mode]) {
          const emoji = opt.textContent.match(/[\u{1F300}-\u{1F9FF}]/u)?.[0] || '';
          opt.textContent = `${emoji} ${t[mode]}`;
        }
      });
    }
  }

  function updateCityData(cityName) {
    const city = cityName || citySelect.value;
    const data = CITY_DATA[city] || CITY_DATA.Bangalore;
    if (!data) return;
    const timeStamp = new Date();
    const weatherHints = ['UV high at noon', 'Light breeze expected', 'Humidity rising'];
    const trafficHints = ['Peak near CBD', 'Smooth on ORR', 'Watch for school rush'];
    const loadHints = ['Live demand +3%', 'Seat availability improving', 'Peak tapering'];
    insightCity && (insightCity.textContent = `City pulse — ${city}`);
    insightUpdated && (insightUpdated.textContent = `Updated ${timeStamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`);
    insightWeather && (insightWeather.textContent = addNoise(data.weather, weatherHints));
    insightTraffic && (insightTraffic.textContent = addNoise(data.traffic, trafficHints));
    insightLoad && (insightLoad.textContent = addNoise(data.load, loadHints));
    insightAlerts && (insightAlerts.textContent = data.alerts || 'None');
  }

  function detectLocation(opts = {}) {
    if (!navigator.geolocation) {
      if (!opts.initial) alert('Geolocation not supported in this browser');
      return;
    }
    locBannerText && (locBannerText.textContent = '📍 Detecting your live location...');
    navigator.geolocation.getCurrentPosition(position => {
      state.coords = { lat: position.coords.latitude, lng: position.coords.longitude };
      locBannerText && (locBannerText.textContent = '📍 Location detected — showing nearby options');
      if (enableLoc) {
        enableLoc.textContent = 'Detected';
        enableLoc.disabled = true;
      }
      if (startInput && !startInput.value) startInput.value = 'My current location';
      if (mapFrame) mapFrame.src = `https://www.google.com/maps?q=${state.coords.lat},${state.coords.lng}&output=embed`;
      const nearestCity = findNearestCity(state.coords);
      if (nearestCity) {
        citySelect.value = nearestCity;
        updateCityImage(nearestCity);
        updateCityData(nearestCity);
      }
    }, err => {
      locBannerText && (locBannerText.textContent = '📍 Enable location for more accurate routes');
      if (!opts.initial) alert('Unable to fetch location — please allow permission.');
      console.warn('geo error', err);
    });
  }

  function findNearestCity(coords) {
    if (!coords) return null;
    let winner = citySelect.value;
    let minDist = Infinity;
    Object.entries(CITY_DATA).forEach(([city, data]) => {
      const dist = haversine(coords.lat, coords.lng, data.coords.lat, data.coords.lng);
      if (dist < minDist) {
        minDist = dist;
        winner = city;
      }
    });
    return winner;
  }

  function haversine(lat1, lon1, lat2, lon2) {
    const toRad = deg => (deg * Math.PI) / 180;
    const R = 6371; // km
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  function addNoise(base, hints = []) {
    if (!hints.length) return base;
    const hint = hints[Math.floor(Math.random() * hints.length)];
    return `${base} • ${hint}`;
  }

  const CITY_DATA = {
    Bangalore: { weather: '28°C • Partly cloudy', traffic: 'Moderate', load: 'Metro 65% • Bus 52%', alerts: 'Green Line slow near MG Road', coords: { lat: 12.9716, lng: 77.5946 } },
    Chennai: { weather: '33°C • Humid', traffic: 'Heavy', load: 'Bus 71% • Metro 48%', alerts: 'Heat advisory after 2PM', coords: { lat: 13.0827, lng: 80.2707 } },
    Hyderabad: { weather: '30°C • Clear sky', traffic: 'Light', load: 'Metro 58% • Bus 40%', alerts: 'Necklace Road closed 6-9AM (marathon)', coords: { lat: 17.385, lng: 78.4867 } },
    Mumbai: { weather: '29°C • Showers', traffic: 'Very heavy', load: 'Local 88% • Bus 66%', alerts: 'Harbour line 10 min delay', coords: { lat: 19.076, lng: 72.8777 } },
    Delhi: { weather: '26°C • Haze', traffic: 'Moderate', load: 'Metro 62% • Bus 44%', alerts: 'Odd-even advisory till weekend', coords: { lat: 28.7041, lng: 77.1025 } }
  };

  const VENDORS = {
    rapido: { name: 'Rapido', url: 'https://www.rapido.bike/', logo: IMAGES.rapido },
    ola: { name: 'Ola', url: 'https://www.olacabs.com/', logo: IMAGES.ola },
    uber: { name: 'Uber', url: 'https://www.uber.com/', logo: IMAGES.uber },
    quickride: { name: 'QuickRide', url: 'https://quickride.in/', logo: IMAGES.quickride },
    metro: { name: 'Namma Metro', url: 'https://english.bmrc.co.in/', logo: IMAGES.metro }
  };

  // DOM shortcuts
  const $ = id => document.getElementById(id);
  const q = sel => document.querySelector(sel);
  const qa = sel => Array.from(document.querySelectorAll(sel));

  // Elements
  const splash = $('splash');
  const loginModal = $('loginModal');
  const signinBtn = $('signinBtn');
  const continueBtn = $('continueBtn');
  const hamburger = $('hamburger');
  const panel = $('panel');
  const panelClose = $('panelClose');
  const backdrop = $('backdrop');
  const womenSafetyBtn = $('womenSafetyBtn');
  const womenSafetyPanel = $('safetySection');
  const citySelect = $('citySelect');
  const cityImg = $('cityImg');
  const mapFrame = $('mapFrame');
  const modeSelect = $('modeSelect');
  const findBtn = $('findBtn');
  const startInput = $('start');
  const destInput = $('dest');
  const resultsEl = $('results');
  const altContent = $('altContent');
  const prefDisplay = $('prefDisplay');
  const modal = $('detailsModal');
  const detailsInner = $('detailsInner');
  const appsList = $('appsList');
  const closeDetails = $('closeDetails');
  const micBtn = $('micBtn');
  const voiceStatus = $('voiceStatus');
  const themeToggles = qa('[data-theme-toggle]');
  const langQuick = $('langQuick');
  const langDropdown = $('langDropdown');
  const langItems = Array.from(document.querySelectorAll('.lang-item'));
  const langLabel = $('langLabel');
  const langFlag = $('langFlag');
  const modesRow = $('modesRow');
  const chatPopup = $('chatPopup');
  const chatSend = $('chatSend');
  const chatInput = $('chatInput');
  const chatMessages = $('chatMessages');
  const sosQuick = $('sosQuick');
  const enableLoc = $('enableLoc');
  const locBannerText = $('locBannerText');
  const sosModal = $('sosModal');
  const closeSosModal = $('closeSosModal');
  const womenSafetyTemplate = $('womenSafetyTemplate');
  const womenSafetyContainer = $('womenSafetyContainer');
  const sosModalContent = $('sosModalContent');
  const accordionButtons = qa('[data-target]');
  const insightCity = $('insightCity');
  const insightUpdated = $('insightUpdated');
  const insightWeather = $('insightWeather');
  const insightTraffic = $('insightTraffic');
  const insightLoad = $('insightLoad');
  const insightAlerts = $('insightAlerts');

  // App state
  const state = {
    preferred: localStorage.getItem('preferredMode') || 'bus',
    contacts: JSON.parse(localStorage.getItem('emergencyContacts') || '[]'),
    lang: localStorage.getItem('lang') || 'en',
    themeDark: localStorage.getItem('themeDark') === 'true',
    coords: null
  };

  const forms = {
    profileName: $('profileName'),
    profileEmail: $('profileEmail'),
    profilePhone: $('profilePhone'),
    saveProfile: $('saveProfile'),
    currentPass: $('currentPass'),
    newPass: $('newPass'),
    confirmPass: $('confirmPass'),
    changePassBtn: $('changePassBtn'),
    feedbackInput: $('feedbackInput'),
    feedbackBtn: $('feedbackBtn')
  };

  const profileState = JSON.parse(localStorage.getItem('profile') || '{"name":"","email":"","phone":""}');
  const securityState = JSON.parse(localStorage.getItem('securityMeta') || '{"lastChanged":null}');
  const womenSections = [];

  // Sample routes
  const ROUTES = [
    { id: 1, kind: 'bus', title: '⚡ Fastest Bus', time: '25m', cost: '₹40', details: 'Fast route with 1 transfer', vendors: [{ id: 'rapido', cost: '₹35', eta: '2m' },{ id: 'ola', cost: '₹45', eta: '4m' }] },
    { id: 2, kind: 'metro', title: '👥 Least Crowded Metro', time: '32m', cost: '₹50', details: 'Mostly metro with short auto ride', vendors: [{ id: 'metro', cost: '₹50', eta: '3m' }] },
    { id: 3, kind: 'bus', title: '💰 Budget Bus', time: '45m', cost: '₹30', details: 'All bus - may be crowded', vendors: [{ id: 'rapido', cost: '₹30', eta: '8m' }] },
    { id: 4, kind: 'bike', title: '🏍 Quick Bike Taxi', time: '12m', cost: '₹60', details: 'Bike taxi ETA 2-3m', vendors: [{ id: 'rapido', cost: '₹58', eta: '3m' }, { id: 'uber', cost: '₹65', eta: '5m' }] },
    { id: 5, kind: 'auto', title: '🚕 Smart Auto Connect', time: '24m', cost: '₹120', details: 'Guaranteed pickup within 4 minutes', vendors: [{ id: 'rapido', cost: '₹110', eta: '3m' }, { id: 'ola', cost: '₹125', eta: '5m' }, { id: 'uber', cost: '₹130', eta: '6m' }] },
    { id: 6, kind: 'carpool', title: '🤝 Office Pool', time: '30m', cost: '₹95', details: 'Ride-share with verified professionals', vendors: [{ id: 'quickride', cost: '₹90', eta: '5m' }] },
    { id: 7, kind: 'carpool', title: '🚙 Ola Share Comfort', time: '28m', cost: '₹140', details: 'AC carpool with max two co-riders', vendors: [{ id: 'ola', cost: '₹140', eta: '7m' }, { id: 'uber', cost: '₹150', eta: '6m' }] }
  ];

  // initialization
  document.addEventListener('DOMContentLoaded', () => {
    // apply saved theme
    if (state.themeDark) document.documentElement.classList.add('dark');

    // set preferred UI
    prefDisplay && (prefDisplay.textContent = capitalize(state.preferred));
    if ($('preferredMode')) $('preferredMode').value = state.preferred;
    if (modeSelect) modeSelect.value = state.preferred;

    // set language UI
    langLabel && (langLabel.textContent = (state.lang || 'en').toUpperCase());
    langFlag && (langFlag.src = flagFor(state.lang));
    
    // Apply translations
    translatePage(state.lang);

    // update city image & map on startup
    updateCityImage();

    // hydrate reusable women safety UI
    mountWomenSafetySection(womenSafetyContainer);
    mountWomenSafetySection(sosModalContent);

    // render contacts & results
    renderContacts();
    renderResults(ROUTES, state.preferred);
    updateCityData(citySelect.value);
    setupAccordions();
    detectLocation({ initial: true });

    // show sign-in modal AFTER splash (only once per page load)
    setTimeout(() => {
      if (splash) { splash.style.opacity = '0'; setTimeout(()=>splash.style.display='none',350); }
      loginModal.classList.remove('hidden');
      loginModal.setAttribute('aria-hidden','false');
    }, 1000);

    if (forms.profileName) {
      forms.profileName.value = profileState.name || 'Harshith G Reddy';
      forms.profileEmail.value = profileState.email || 'harshith@example.com';
      forms.profilePhone.value = profileState.phone || '';
    }
  });

  // Sign-in handlers
  signinBtn && signinBtn.addEventListener('click', () => {
    loginModal.classList.add('hidden');
    loginModal.setAttribute('aria-hidden','true');
  });
  continueBtn && continueBtn.addEventListener('click', () => {
    loginModal.classList.add('hidden');
    loginModal.setAttribute('aria-hidden','true');
  });

  // Panel open/close (hamburger)
  function openPanel() {
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    backdrop.classList.remove('hidden');
    backdrop.classList.add('visible');
  }
  function closePanel() {
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    backdrop.classList.remove('visible');
    backdrop.classList.add('hidden');
  }
  hamburger && hamburger.addEventListener('click', ()=> {
    if (panel.classList.contains('open')) closePanel();
    else openPanel();
  });
  panelClose && panelClose.addEventListener('click', closePanel);
  backdrop && backdrop.addEventListener('click', closePanel);

  // Women safety accordion toggle shortcut
  womenSafetyBtn && womenSafetyBtn.addEventListener('click', ()=> {
    openPanel(); // keep panel open
  });

  // SOS modal mirrors panel UI
  function openSosModal() {
    if (!sosModal) return;
    sosModal.classList.add('active');
    sosModal.setAttribute('aria-hidden','false');
  }
  function closeSosModalView() {
    if (!sosModal) return;
    sosModal.classList.remove('active');
    sosModal.setAttribute('aria-hidden','true');
  }
  sosQuick && sosQuick.addEventListener('click', () => {
    toggleSection(womenSafetyPanel, false);
    openSosModal();
  });
  closeSosModal && closeSosModal.addEventListener('click', closeSosModalView);
  sosModal && sosModal.addEventListener('click', e => { if (e.target === sosModal) closeSosModalView(); });

  forms.saveProfile && forms.saveProfile.addEventListener('click', () => {
    const nextProfile = {
      name: forms.profileName.value.trim(),
      email: forms.profileEmail.value.trim(),
      phone: forms.profilePhone.value.trim()
    };
    localStorage.setItem('profile', JSON.stringify(nextProfile));
    alert('Profile saved locally. Sync with backend later.');
  });

  forms.changePassBtn && forms.changePassBtn.addEventListener('click', () => {
    const curr = forms.currentPass.value.trim();
    const next = forms.newPass.value.trim();
    const confirm = forms.confirmPass.value.trim();
    if (!curr || !next || !confirm) return alert('Fill all password fields.');
    if (next.length < 6) return alert('New password must be at least 6 characters.');
    if (next !== confirm) return alert('Passwords do not match.');
    securityState.lastChanged = Date.now();
    localStorage.setItem('securityMeta', JSON.stringify(securityState));
    forms.currentPass.value = forms.newPass.value = forms.confirmPass.value = '';
    alert('Password updated locally (mock). Link backend later.');
  });

  forms.feedbackBtn && forms.feedbackBtn.addEventListener('click', () => {
    const text = (forms.feedbackInput.value || '').trim();
    if (!text) return alert('Please enter feedback first.');
    const feedback = JSON.parse(localStorage.getItem('userFeedback') || '[]');
    feedback.push({ text, ts: Date.now() });
    localStorage.setItem('userFeedback', JSON.stringify(feedback));
    forms.feedbackInput.value = '';
    alert('Thanks! Feedback stored locally for later sync.');
  });

  $('logoutBtn')?.addEventListener('click', () => {
    alert('You have been logged out (mock). Replace with real auth later.');
  });

  function renderContacts() {
    womenSections.forEach(section => {
      const list = section.contactsList;
      if (!list) return;
      list.innerHTML = '';
      if (!state.contacts.length) {
        list.innerHTML = '<div class="muted small">No contacts added</div>';
      } else {
        state.contacts.forEach(c => {
          const row = document.createElement('div');
          row.className = 'contact-row';
          row.innerHTML = `<a href="tel:${c}">${c}</a><div><a href="sms:${c}">SMS</a> <button class="remove" data-phone="${c}">Remove</button></div>`;
          list.appendChild(row);
        });
        list.querySelectorAll('.remove').forEach(btn => btn.addEventListener('click', handleRemoveContact));
      }
    });
  }

  function mountWomenSafetySection(target) {
    if (!target || !womenSafetyTemplate) return;
    target.innerHTML = '';
    const fragment = document.importNode(womenSafetyTemplate.content, true);
    target.appendChild(fragment);
    const section = {
      root: target,
      contactInput: target.querySelector('[data-role="contact-input"]'),
      addBtn: target.querySelector('[data-role="add-contact"]'),
      contactsList: target.querySelector('[data-role="contacts-list"]'),
      testBtn: target.querySelector('[data-role="test-sos"]')
    };
    section.addBtn && section.addBtn.addEventListener('click', () => {
      const value = (section.contactInput?.value || '').trim();
      if (!value) return alert('Enter phone number');
      state.contacts.push(value);
      localStorage.setItem('emergencyContacts', JSON.stringify(state.contacts));
      womenSections.forEach(sec => { if (sec.contactInput) sec.contactInput.value = ''; });
      renderContacts();
    });
    section.testBtn && section.testBtn.addEventListener('click', testSosAction);
    womenSections.push(section);
  }

  function setupAccordions() {
    accordionButtons.forEach(btn => {
      const targetId = btn.dataset.target;
      const section = $(targetId);
      if (!section) return;
      btn.classList.toggle('active', !section.classList.contains('collapsed'));
      btn.addEventListener('click', () => toggleSection(section));
    });
  }

  function toggleSection(section, toggle = true) {
    if (!section) return;
    const btn = accordionButtons.find(b => b.dataset.target === section.id);
    if (toggle) section.classList.toggle('collapsed');
    else section.classList.remove('collapsed');
    btn && btn.classList.toggle('active', !section.classList.contains('collapsed'));
  }

  function handleRemoveContact(e) {
    const phone = e.currentTarget.dataset.phone;
    state.contacts = state.contacts.filter(x => x !== phone);
    localStorage.setItem('emergencyContacts', JSON.stringify(state.contacts));
    renderContacts();
  }

  function testSosAction() {
    if (!state.contacts.length) return alert('Add emergency contacts first');
    if (!navigator.geolocation) return alert('Geolocation not supported');
    navigator.geolocation.getCurrentPosition(pos => {
      const msg = `SOS! My location: https://maps.google.com/?q=${pos.coords.latitude},${pos.coords.longitude}`;
      alert('Simulated SOS: would send to contacts. See console for simulated messages.');
      state.contacts.forEach(c => console.log(`SMS ${c}: ${msg}`));
    }, ()=>alert('Permission denied for location'));
  }

  // City selection updates city image + map
  citySelect && citySelect.addEventListener('change', ()=> {
    const cityName = citySelect.value;
    updateCityImage(cityName);
    mapFrame.src = `https://www.google.com/maps?q=${encodeURIComponent(cityName)}&output=embed`;
    updateCityData(cityName);
  });
  function updateCityImage(cityName) {
    const opt = citySelect.querySelector(`option[value="${cityName || citySelect.value}"]`);
    if (opt && opt.dataset.img) cityImg.src = opt.dataset.img;
  }

  enableLoc && enableLoc.addEventListener('click', () => detectLocation());

  // Theme toggle
  themeToggles.forEach(btn => btn.addEventListener('click', ()=> {
    document.documentElement.classList.toggle('dark');
    state.themeDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('themeDark', state.themeDark);
  }));

  // Language menu
  langQuick && langQuick.addEventListener('click', (e)=> {
    e.stopPropagation();
    langDropdown.style.display = langDropdown.style.display === 'block' ? 'none' : 'block';
  });
  langItems.forEach(b => b.addEventListener('click', e => {
    const code = e.currentTarget.dataset.lang;
    state.lang = code;
    localStorage.setItem('lang', code);
    translatePage(code);
    langLabel && (langLabel.textContent = code.toUpperCase());
    langFlag && (langFlag.src = flagFor(code));
    langDropdown.style.display = 'none';
  }));
  window.addEventListener('click', e => {
    if (langDropdown && !langDropdown.contains(e.target) && !langQuick.contains(e.target)) langDropdown.style.display = 'none';
  });
  function flagFor(code){ 
    if(code==='en') return 'https://flagcdn.com/w20/gb.png'; 
    if(code==='hi') return 'https://flagcdn.com/w20/in.png';
    if(code==='kn') return 'https://flagcdn.com/w20/in.png';
    return 'https://flagcdn.com/w20/gb.png';
  }

  // Modes (chips)
  qa('.mode').forEach(b => b.addEventListener('click', e => {
    qa('.mode').forEach(x=>x.classList.remove('active'));
    e.currentTarget.classList.add('active');
    const mode = e.currentTarget.dataset.mode;
    if (modeSelect) modeSelect.value = mode;
    state.preferred = mode;
    localStorage.setItem('preferredMode', mode);
    prefDisplay.textContent = capitalize(mode);
    renderResults(ROUTES, mode);
  }));

  // Find button
  findBtn && findBtn.addEventListener('click', ()=> {
    const mode = modeSelect ? modeSelect.value : state.preferred;
    const s = startInput.value || citySelect.value;
    const d = destInput.value || '';
    mapFrame.src = `https://www.google.com/maps?q=${encodeURIComponent(s + ' to ' + d)}&output=embed`;
    renderResults(ROUTES, mode);
  });

  // Render results & alternatives
  function renderResults(list, mode) {
    resultsEl.innerHTML = '';
    altContent.innerHTML = '';
    const selectedMode = mode || state.preferred;

    const mainItems = list.filter(r => r.kind === selectedMode);
    const altItems = list.filter(r => r.kind !== selectedMode);

    if (mainItems.length === 0) {
      resultsEl.innerHTML = `<div class="route-card"><div class="route-top"><div class="route-meta">No ${selectedMode} routes available</div></div></div>`;
    } else {
      mainItems.forEach(r => {
        const vendorHtml = buildVendorRow(r.vendors);
        const card = document.createElement('div'); card.className='route-card';
        card.innerHTML = `
          <div class="route-top">
            <div><div class="route-meta">${r.title}</div><div class="route-sub">${r.time} • ${r.cost}</div></div>
            <div class="route-kind">${r.kind.toUpperCase()}</div>
          </div>
          <div class="route-body muted">${r.details}</div>
          ${vendorHtml}
          <div style="margin-top:10px;text-align:right"><button class="cta-small view-details" data-id="${r.id}">👆 Click to view details & book</button></div>
        `;
        resultsEl.appendChild(card);
      });
    }

    altItems.forEach(a => {
      const alt = document.createElement('div'); alt.className='alt-item';
      alt.innerHTML = `<div style="display:flex;gap:10px;align-items:center"><div style="width:56px;height:56px;background:#f2f2f2;border-radius:8px;display:flex;align-items:center;justify-content:center">${a.kind.toUpperCase()}</div><div><div style="font-weight:700">${a.title}</div><div class="muted">${a.time} • ${a.cost}</div><div style="margin-top:6px"><button class="btn-small promote" data-id="${a.id}">Show</button></div></div></div>`;
      altContent.appendChild(alt);
    });

    qa('.view-details').forEach(btn => btn.addEventListener('click', e => openDetails(Number(e.currentTarget.dataset.id), selectedMode)));
    qa('.promote').forEach(btn => btn.addEventListener('click', e => {
      const id = Number(e.currentTarget.dataset.id);
      const item = ROUTES.find(r => r.id === id);
      if (item) {
        state.preferred = item.kind;
        localStorage.setItem('preferredMode', item.kind);
        if (modeSelect) modeSelect.value = item.kind;
        prefDisplay.textContent = capitalize(item.kind);
        renderResults(ROUTES, item.kind);
      }
    }));
  }

  function buildVendorRow(vendors = []) {
    if (!vendors || !vendors.length) return '';
    return `<div class="vendor-row">${vendors.slice(0,3).map(v => {
      const meta = VENDORS[v.id] || { name: v.id.toUpperCase(), logo: IMAGES.rapido, url: '#' };
      return `
        <div class="vendor-pill">
          <img src="${meta.logo}" alt="${meta.name}">
          <div class="meta"><strong>${meta.name}</strong><span>${v.cost} • ETA ${v.eta}</span></div>
          <button type="button" onclick="window.open('${meta.url}','_blank')">Book</button>
        </div>
      `;
    }).join('')}</div>`;
  }

  // open details
  function openDetails(id, mode) {
    const route = ROUTES.find(r=>r.id===id); if(!route) return;
    detailsInner.innerHTML = `<h3 style="margin:0">${route.title}</h3><p class="muted">${route.details}</p><div style="margin-top:12px"><strong>Stops</strong><ol class="muted"><li>Start</li><li>Transfer</li><li>End</li></ol></div>`;
    appsList.innerHTML = '';

    if (mode === 'bus') {
      const busHtml = `
        <div class="app-card"><img src="${IMAGES.bus_image}" alt="bus"><div style="flex:1"><div style="font-weight:700">Bus 356D <span style="background:#e8f7ff;padding:4px;border-radius:8px;font-size:12px">First bus</span></div><div class="muted">In 11 min • Express</div></div><div><button class="btn-small" onclick="window.open('#')">Open</button></div></div>
        <div class="app-card"><img src="${IMAGES.bus_image}" alt="bus"><div style="flex:1"><div style="font-weight:700">Bus 500C</div><div class="muted">In 14 min • Metro Feeder</div></div><div><button class="btn-small" onclick="window.open('#')">Open</button></div></div>
      `;
      appsList.innerHTML = `<div style="margin-top:10px"><strong>Available Buses (Demo)</strong></div>` + busHtml;
    } else if (mode === 'metro') {
      const meta = VENDORS.metro;
      appsList.innerHTML = `<div class="app-card"><img src="${meta.logo}" alt="${meta.name}"><div style="flex:1"><div style="font-weight:700">${meta.name} — Blue Line</div><div class="muted">Next: 3 min • Platform 1</div></div><div><button class="btn-small" onclick="window.open('${meta.url}','_blank')">Open site</button></div></div>`;
    } else {
      const vendors = route.vendors || [];
      appsList.innerHTML = vendors.map(v=>{
        const meta = VENDORS[v.id] || { name: v.id.toUpperCase(), url: '#', logo: IMAGES.rapido };
        return `<div class="app-card"><img src="${meta.logo}" alt="${meta.name}"><div style="flex:1"><div style="font-weight:700">${meta.name}</div><div class="muted">${v.cost} • ETA ${v.eta}</div></div><div><button class="btn-small" onclick="window.open('${meta.url}','_blank')">Open</button></div></div>`;
      }).join('');
    }

    modal.classList.add('active');
    modal.setAttribute('aria-hidden','false');
  }
  closeDetails && closeDetails.addEventListener('click', ()=>{ modal.classList.remove('active'); });

  // Voice recognition
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.lang = (localStorage.getItem('lang') === 'hi') ? 'hi-IN' : ((localStorage.getItem('lang')==='kn')? 'kn-IN':'en-US');
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => { micBtn.classList.add('listening'); voiceStatus.textContent = 'Listening... say "From X to Y"'; };
    recognition.onresult = (ev) => {
      const t = ev.results[0][0].transcript;
      voiceStatus.textContent = `Heard: "${t}"`;
      parseVoice(t);
    };
    recognition.onend = () => { micBtn.classList.remove('listening'); setTimeout(()=>voiceStatus.textContent='',900); };
    recognition.onerror = (e) => {
      micBtn.classList.remove('listening');
      if (e.error === 'network') voiceStatus.textContent = 'Voice service network error — please try again or use manual input.';
      else if (e.error === 'not-allowed' || e.error === 'permission-denied') voiceStatus.textContent = 'Microphone permission denied. Allow mic in browser settings.';
      else voiceStatus.textContent = `Voice error: ${e.error || 'unknown'}`;
    };

    micBtn.addEventListener('click', ()=> {
      try {
        if (micBtn.classList.contains('listening')) recognition.stop();
        else recognition.start();
      } catch (err) {
        console.warn('Speech error', err);
        voiceStatus.textContent = 'Voice not available in this browser';
      }
    });
  } else {
    micBtn && (micBtn.style.display='none');
    voiceStatus && (voiceStatus.textContent = 'Voice not supported in this browser');
  }

  function parseVoice(text) {
    if (!text) return;
    const lower = text.toLowerCase();
    if (lower.includes(' to ')) {
      const parts = text.split(/ to /i);
      if (parts.length >= 2) {
        startInput.value = capitalize(parts[0].trim());
        destInput.value = capitalize(parts[1].trim());
        findBtn.click();
      }
    } else {
      startInput.value = capitalize(text);
      voiceStatus.textContent = "Didn't detect 'to' — try: 'Majestic to Whitefield'";
    }
  }

  // Chat popup bottom-right
  const chatBubble = document.createElement('button');
  chatBubble.className = 'chat-bubble';
  chatBubble.innerText = '💬';
  chatBubble.title = 'Open assistant';
  chatBubble.style.position = 'fixed';
  chatBubble.style.right = '24px';
  chatBubble.style.bottom = '24px';
  chatBubble.style.zIndex = '1200';
  chatBubble.style.width = '56px';
  chatBubble.style.height = '56px';
  chatBubble.style.borderRadius = '999px';
  chatBubble.style.border = '0';
  chatBubble.style.cursor = 'pointer';
  chatBubble.style.fontSize = '20px';
  document.body.appendChild(chatBubble);
  const chatPopupEl = $('chatPopup');
  const chatClose = $('closeChat');
  const chatSendBtn = $('chatSend');
  chatBubble.addEventListener('click', ()=> chatPopupEl.classList.toggle('active'));
  chatClose.addEventListener('click', ()=> chatPopupEl.classList.remove('active'));
  chatSendBtn.addEventListener('click', ()=> {
    const v = chatInput.value.trim(); if(!v) return;
    const m = document.createElement('div'); m.className='user-msg'; m.textContent = v; chatMessages.appendChild(m);
    chatInput.value = '';
    setTimeout(()=> {
      const bot = document.createElement('div'); bot.className='bot-msg'; bot.textContent = `(Mock) I can help with routes, safety and vendors. You asked: "${v}"`; chatMessages.appendChild(bot);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    },600);
  });

  // utilities
  function capitalize(s){ return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }

  // initial render
  renderContacts();
  renderResults(ROUTES, state.preferred);

})();
