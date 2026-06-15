const firebaseConfig = {
  apiKey: "AIzaSyDBTubOAyWGMzPe20-VI4fjURZwqCSFdF4",
  authDomain: "safeher-6584b.firebaseapp.com",
  databaseURL: "https://safeher-6584b-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "safeher-6584b",
  storageBucket: "safeher-6584b.firebasestorage.app",
  messagingSenderId: "743241472839",
  appId: "1:743241472839:web:c068e844f7fa324015ca62"
};

let db = null;
let firebaseSpremna = false;

function inicijalizujFirebase() {
  const sdk1 = document.createElement('script');
  sdk1.src = 'https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js';
  document.head.appendChild(sdk1);

  sdk1.onload = () => {
    const sdk2 = document.createElement('script');
    sdk2.src = 'https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore-compat.js';
    document.head.appendChild(sdk2);

    sdk2.onload = () => {
      try {
        firebase.initializeApp(firebaseConfig);
        db = firebase.firestore();
        firebaseSpremna = true;
        console.log('%c[SafeHer] ✅ Firebase uspješno spojen!', 'color: green; font-weight: bold');
      } catch (e) {
        console.error('[SafeHer] Greška pri spajanju:', e.message);
      }
    };
  };
}

function sacuvajUFirebase(rezultat) {
  const korisnikId = dohvatiKorisnikId();

  const zapis = {
    korisnikId,
    odgovori:   rezultat.odgovori,
    ocjena:     rezultat.ocjena,
    nivoRizika: rezultat.nivoRizika,
    vrieme:     rezultat.vrieme,
    platforma:  navigator.userAgent.includes('Mobile') ? 'mobile' : 'desktop',
  };

  if (!firebaseSpremna || !db) {
    console.log('%c[SafeHer] Firebase još se inicijalizira, čuvam lokalno...', 'color: orange');
    console.table(zapis);
    return;
  }

  db.collection('rezultati_kviza').add(zapis)
    .then(ref => {
      console.log('%c[SafeHer] ✅ Rezultat sačuvan! ID:', 'color: green', ref.id);
    })
    .catch(err => {
      console.warn('[SafeHer] Nije uspjelo čuvanje:', err.message);
    });
}

function dohvatiKorisnikId() {
  let id = null;
  try { id = localStorage.getItem('safeher_uid'); } catch {}
  if (!id) {
    id = 'k_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
    try { localStorage.setItem('safeher_uid', id); } catch {}
  }
  return id;
}

inicijalizujFirebase();
