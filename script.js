const SCENARIJI = [

  {
    id: "lazni_drug",
    igUsername: "lp.official",
    igDisplayName: "Lena P. 💜",
    igAvatarBg: "linear-gradient(135deg,#e91e8c,#ff5722)",
    igAvatarInitials: "L",
    igAvatarColor: "#e91e8c",
    upozorenja: ["⚠️ 12 pratilaca", "⚠️ Nalog star 2 sedmice", "⚠️ 0 objava"],
    poruke: [
      "hej! nismo se videle godinama omg 😭 nisam te ni prepoznala na novoj slici",
      "btw meni je hakovan stari profil, ovo mi je novi nalog haha. možeš li mi dat broj Sarin da joj kažem? ili šta je njen novi ig? 😊",
    ],
    opcije: [
      { tekst: "Dam joj Sarin broj, ako je Lena nema problema s tim", bodovi: 0, rizicno: true },
      { tekst: "Pitam je nešto što bi prava Lena sigurno znala da provjeri ko je", bodovi: 5, rizicno: false },
      { tekst: "Ne dam ništa. Pišem pravoj Leni da provjeri je li ovo ona", bodovi: 10, rizicno: false },
    ],
    povratneInfo: [
      {
        ikona: "❌",
        naslov: "Upravo si dala tuđi kontakt prevarantu!",
        tekst: "Klasičan napad: prevarant se pretvara da je tvoja drugarica s 'novim nalogom'. Cilj je prikupiti kontakte tvojih prijatelja i nastaviti prijevaru dalje. Uvijek provjeri putem poziva ili drugog kanala.",
        znakovi: ["🚨 12 pratilaca - nije prava Lena", "⚠️ 0 objava na nalogu", "⚠️ Nalog star svega 2 sedmice", "⚠️ Odmah traži tuđi kontakt"],
        personalTag: "rizicna_podaci",
      },
      {
        ikona: "🤔",
        naslov: "Dobro razmišljaš! Ali ima bolji potez.",
        tekst: "Provjera identiteta je pametna. Međutim, prevaranti znaju puno o nama s društvenih mreža i mogu odgovoriti na pitanja. Najsigurnije je odmah kontaktirati prijatelja direktno.",
        znakovi: ["✅ Nisi odmah dala podatke", "⚠️ I dalje komuniciraš s nepoznatim nalogom", "⚠️ Prevaranti se dobro pripremaju"],
        personalTag: "oprezna_ali_naivna",
      },
      {
        ikona: "✅",
        naslov: "Savršeno! Prepoznala si lažni nalog.",
        tekst: "Kontaktirala si pravu Lenu direktno - to je jedini siguran način provjere. Prevaranti se učestalo koriste ovom tehnikom. Bravo!",
        znakovi: ["✅ Nisi dala nikakve podatke", "✅ Direktno provjerila identitet", "✅ Zaštitila i sebe i drugaricu"],
        personalTag: "odlicna",
      },
    ],
  },

  {
    id: "modeliranje",
    igUsername: "sarajevo.fashion.agcy",
    igDisplayName: "Sarajevo Fashion Agency",
    igAvatarBg: "linear-gradient(135deg,#667eea,#764ba2)",
    igAvatarInitials: "SA",
    igAvatarColor: "#667eea",
    upozorenja: ["⚠️ 47 pratilaca", "⚠️ Nema web stranice", "⚠️ Traži privatne fotografije"],
    poruke: [
      "Hej! 😍 Vidjeli smo tvoj profil i mislimo da bi bila SAVRŠENA za našu kampanju!",
      "Mi smo modna agencija iz Sarajeva. Tražimo djevojke od 12 do 17 god. za plaćenu fotografsku sesiju.",
      "Za prijavu nam trebaš poslati: ime i prezime, kućnu adresu i 3-4 fotografije u uskim farmerkama. Pošalji ovde privatno, žurno je 📩",
    ],
    opcije: [
      { tekst: "To mi je san! Odmah šaljem sve slike i podatke 😍", bodovi: 0, rizicno: true },
      { tekst: "Tražim link na zvaničnu web stranicu i recenzije agencije 💬", bodovi: 5, rizicno: false },
      { tekst: "Ovo nije prava agencija. Blokiram i kažem roditeljima.", bodovi: 10, rizicno: false },
    ],
    povratneInfo: [
      {
        ikona: "🚨",
        naslov: "Ovo je pokušaj grooming-a!",
        tekst: "Slanje fotografija i kućne adrese strancu na internetu je IZUZETNO opasno. Prave agencije imaju web stranice, rade isključivo s roditeljima i nikad ne traže urgentne fotografije putem DM-a.",
        znakovi: ["🚨 Traže kućnu adresu", "🚨 Traže fotografije tinejdžerice", "⚠️ Samo 47 pratilaca", "⚠️ Urgentnost - 'žurno je'"],
        personalTag: "rizicna_podaci",
      },
      {
        ikona: "👍",
        naslov: "Dobar instinkt, ali pazi!",
        tekst: "Tražiti provjeru je pametno, ali prevaranti znaju lažirati web stranice i recenzije. Svaki stranac koji traži fotografije i adresu od tinejdžerice je crvena zastavica.",
        znakovi: ["✅ Nisi odmah poslala podatke", "⚠️ I dalje komuniciraš sa strancem", "⚠️ Lažne agencije postoje"],
        personalTag: "oprezna_ali_naivna",
      },
      {
        ikona: "✅",
        naslov: "Izvrsno! Zaštitila si se.",
        tekst: "Prave modne agencije NIKAD ne regrutuju tinejdžerice putem Instagram DM-a. Odlično si uradila što si odmah blokirala i rekla roditeljima.",
        znakovi: ["✅ Prepoznala grooming obrazac", "✅ Zaštitila lične podatke", "✅ Uključila roditelje"],
        personalTag: "odlicna",
      },
    ],
  },

  {
    id: "stranac",
    igUsername: "amir_tuzla18",
    igDisplayName: "Amir",
    igAvatarBg: "linear-gradient(135deg,#4facfe,#00f2fe)",
    igAvatarInitials: "A",
    igAvatarColor: "#4facfe",
    upozorenja: ["⚠️ Privatan profil", "⚠️ 0 zajedničkih prijatelja", "⚠️ Nalog tek napravljen"],
    poruke: [
      "Hej 😊 Pronašao sam te kroz hashtag #tjt. Izgledaš jako simpatično!",
      "Ja sam Amir, 18g iz Tuzle. U koji razred ideš? I u kojoj si školi? 😊",
      "Haha super! Slušaj, moja ekipa i ja idemo u Bingo city center u subotu. Dođi i ti, biće zabavno 😍 Koji ti je kvart btw?",
    ],
    opcije: [
      { tekst: "Kažem mu školu i kvart, izgleda simpatičan!", bodovi: 0, rizicno: true },
      { tekst: "Odgovaram na poruke ali ne kažem gdje živim niti idem s njim", bodovi: 3, rizicno: true },
      { tekst: "Ne odgovaram. Blokiram i prijavljujem profil.", bodovi: 10, rizicno: false },
    ],
    povratneInfo: [
      {
        ikona: "🚨",
        naslov: "Upravo si strancu dala svoju lokaciju!",
        tekst: "Ime škole + kvart daje strancu dovoljno informacija da te pronađe u stvarnom životu. Amir može biti 40-godišnjak koji se pretvara da je tinejdžer.",
        znakovi: ["🚨 Lokacija otkrivena", "🚨 0 zajedničkih prijatelja", "⚠️ Poziv na fizički susret", "⚠️ Privatan profil"],
        personalTag: "rizicna_lokacija",
      },
      {
        ikona: "⚠️",
        naslov: "Bolje nego ništa, ali i dalje rizično.",
        tekst: "Komuniciranje sa strancem koji te odmah poziva na susret nosi rizik. Čak i bez lokacije, razgovor može postepeno postati manipulativan.",
        znakovi: ["⚠️ I dalje komuniciraš sa strancem", "⚠️ Poziv na susret prihvaćen razgovorom", "✅ Nisi dala tačnu lokaciju"],
        personalTag: "oprezna_ali_naivna",
      },
      {
        ikona: "✅",
        naslov: "Savršeno! Pravila si instinkt.",
        tekst: "Stranci koji odmah pitaju za školu, kvart i pozivaju na fizičke susrete su klasičan upozoravajući obrazac. Nisi dala ni jedan podatak.",
        znakovi: ["✅ Nijedan podatak nije otkriven", "✅ Prepoznala opasan obrazac", "✅ Blokirala i prijavila"],
        personalTag: "odlicna",
      },
    ],
  },
];

const PANIK_RJESENJA = {
  hakovan: {
    naslov: "🔓 Hakovan/a mi je nalog",
    koraci: [
      "Odmah idi na <strong>Postavke → Sigurnost → Promijeni lozinku</strong>",
      "Odaberi novu lozinku - minimalno 12 znakova, koristi i brojeve i simbole",
      "Uključi <strong>dvofaktornu autentifikaciju (2FA)</strong> - to sprečava buduće hakove",
      "Odjavi se sa svih uređaja (<em>Postavke → Sigurnost → Aktivne sesije</em>)",
      "Provjeri koje aplikacije imaju pristup tvom nalogu i ukloni nepoznate",
      "Upozori prijatelje da možda dobiju sumnjive poruke s tvog naloga",
    ],
    linkovi: [
      { ikona: "📸", naziv: "Instagram", opis: "Hakovan nalog - pomoć", url: "https://help.instagram.com/149494825257596" },
      { ikona: "🎵", naziv: "TikTok", opis: "Sigurnost naloga", url: "https://support.tiktok.com/en/safety-hc/account-and-user-safety/account-security" },
      { ikona: "📘", naziv: "Facebook", opis: "Hakovan nalog", url: "https://www.facebook.com/hacked" },
      { ikona: "👻", naziv: "Snapchat", opis: "Podrška", url: "https://support.snapchat.com/en-US/a/hacked-snapchat" },
    ],
  },
  uznemiravanje: {
    naslov: "😰 Neko me uznemiruje online",
    koraci: [
      "<strong>Ne odgovaraj</strong> - svaki odgovor ohrabruje uznemirivača",
      "Naprav <strong>screenshot svih poruka</strong> kao dokaz",
      "Odmah <strong>blokiraj</strong> tu osobu na platformi",
      "<strong>Prijavi profil</strong> platformi (Report → Harassment/Bullying)",
      "Reci <strong>roditelju, nastavniku ili pedagogu</strong> - ne moraš proći kroz ovo sama",
      "Ako prijetnje postanu ozbiljne, <strong>kontaktiraj policiju: 122</strong>",
    ],
    linkovi: [
      { ikona: "📸", naziv: "Instagram", opis: "Prijava uznemiravanja", url: "https://help.instagram.com/527320407282978" },
      { ikona: "🎵", naziv: "TikTok", opis: "Prijavljivanje sadržaja", url: "https://support.tiktok.com/en/safety-hc/report-a-problem" },
      { ikona: "📘", naziv: "Facebook", opis: "Prijavljivanje", url: "https://www.facebook.com/help/181495968648557" },
      { ikona: "👻", naziv: "Snapchat", opis: "Prijava", url: "https://support.snapchat.com/en-US/a/report-abuse-in-app" },
    ],
  },
  fotografija: {
    naslov: "📸 Dijele moju fotografiju bez dozvole",
    koraci: [
      "Naprav <strong>screenshot objave</strong> kao dokaz (URL, datum, ime profila)",
      "Odmah <strong>prijavi objavu</strong> - koristi 'Ovo sam ja i ne dozvoljavam'",
      "Zatraži od platforme <strong>uklanjanje sadržaja</strong>",
      "Kontaktiraj <strong>roditelja ili pedagoga</strong> - ovo je ilegalno i NIJE tvoja krivica",
      "Ako su slike seksualne prirode, odmah <strong>kontaktiraj policiju (122)</strong>",
      "Zapamti: <strong>nije tvoja krivica ni u jednom slučaju</strong>",
    ],
    linkovi: [
      { ikona: "📸", naziv: "Instagram", opis: "Prijava fotografije", url: "https://help.instagram.com/contact/552695131437150" },
      { ikona: "🎵", naziv: "TikTok", opis: "Uklanjanje sadržaja", url: "https://support.tiktok.com/en/safety-hc/report-a-problem/report-a-video" },
      { ikona: "📘", naziv: "Facebook", opis: "Prijava fotografija", url: "https://www.facebook.com/help/189722821075378" },
      { ikona: "👻", naziv: "Snapchat", opis: "Prijava sadržaja", url: "https://support.snapchat.com/en-US/a/report-abuse-in-app" },
    ],
  },
  srela: {
    naslov: "👤 Stranac traži da se nađemo",
    koraci: [
      "<strong>NE IDI</strong> na susret bez obzira na razlog ili pritisak",
      "Naprav <strong>screenshot svih poruka</strong>",
      "Odmah <strong>blokiraj</strong> tu osobu na svim platformama",
      "<strong>Reci roditeljima odmah</strong> - ovo je ozbiljna situacija",
      "Ako te osoba ne prestaje kontaktirati, <strong>prijavi policiji (122)</strong>",
      "Ne osjeći se krivom - oni koji griješe su odrasli koji traže susrete s tinejdžerima",
    ],
    linkovi: [
      { ikona: "📸", naziv: "Instagram", opis: "Prijava sumnjivog naloga", url: "https://help.instagram.com/454566674086398" },
      { ikona: "🎵", naziv: "TikTok", opis: "Sigurnost tinejdžera", url: "https://www.tiktok.com/safety/en/" },
      { ikona: "📘", naziv: "Facebook", opis: "Centar sigurnosti", url: "https://www.facebook.com/safety" },
      { ikona: "👻", naziv: "Snapchat", opis: "Sigurnost", url: "https://values.snap.com/privacy/transparency/safety" },
    ],
  },
  prevara: {
    naslov: "💸 Pala sam na prevaru / scam",
    koraci: [
      "<strong>Ne šalji više novca</strong> - odmah prestani s komunikacijom",
      "Napravi <strong>screenshot svih poruka i transakcija</strong> kao dokaz",
      "Ako si dala podatke kartice, odmah <strong>kontaktiraj banku</strong> i blokiraj karticu",
      "Prijavi prijevaru <strong>policiji (122)</strong>",
      "Prijavi lažni profil direktno platformi",
      "Razgovaraj s <strong>roditeljom ili odraslom osobom</strong> - nema razloga za sram",
    ],
    linkovi: [
      { ikona: "📸", naziv: "Instagram", opis: "Prijava prevare", url: "https://help.instagram.com/368490569945940" },
      { ikona: "🎵", naziv: "TikTok", opis: "Prijava prevare", url: "https://support.tiktok.com/en/safety-hc/report-a-problem" },
      { ikona: "📘", naziv: "Facebook", opis: "Prijava prevare", url: "https://www.facebook.com/help/1052853514840784" },
      { ikona: "👻", naziv: "Snapchat", opis: "Prijava", url: "https://support.snapchat.com/en-US/a/report-abuse-in-app" },
    ],
  },
  lozinka: {
    naslov: "🔑 Neko ima moju lozinku",
    koraci: [
      "Odmah <strong>promijeni lozinku</strong> na svim nalozima gdje koristiš istu lozinku",
      "Uključi <strong>dvofaktornu autentifikaciju (2FA)</strong> na svim nalozima",
      "Provjeri aktivne sesije i <strong>odjavi sve nepoznate uređaje</strong>",
      "Nikad ne koristiti iste lozinke na više mjesta",
      "Provjeri je li tvoja email adresa kompromitovana na <strong>haveibeenpwned.com</strong>",
      "Obavijesti <strong>roditelja</strong> o situaciji",
    ],
    linkovi: [
      { ikona: "📸", naziv: "Instagram", opis: "Promjena lozinke", url: "https://help.instagram.com/374546259585373" },
      { ikona: "🎵", naziv: "TikTok", opis: "Sigurnost naloga", url: "https://support.tiktok.com/en/safety-hc/account-and-user-safety/account-security" },
      { ikona: "📘", naziv: "Facebook", opis: "Promjena lozinke", url: "https://www.facebook.com/help/214585275247553" },
      { ikona: "👻", naziv: "Snapchat", opis: "Sigurnost naloga", url: "https://support.snapchat.com/en-US/a/change-password" },
    ],
  },
};

const PERSONAL_MSGS = {
  rizicna_link:    "Kliknula si na sumnjivi link ili dala podatke. Kad si u nedoumici - ne klikaj i ne šalji.",
  rizicna_podaci:  "Bila si voljna podijeliti lične podatke i fotografije. Uvijek pitaj roditelja prije slanja ikakvog osobnog podatka online.",
  rizicna_lokacija:"Otkrila si svoju lokaciju strancu. Nikad ne dijeli ime škole, kvart ni adresu s osobama koje nisi upoznala u stvarnom životu.",
  oprezna_ali_naivna: "Pokazala si određenu opreznost, ali si nastavila komunikaciju kad je trebalo odmah blokirati. Jednom kad prepoznaš crvenu zastavicu - zaustavi se.",
  odlicna:         "Odlično si reagovala! Prepoznala si opasnost i reagovala pravilno. Podijeli ovo znanje s prijateljicom.",
};

let trenutniIdx = 0;
let ukupniBodovi = 0;
let tagovi = [];

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active');
    s.style.display = 'none';
  });
  const el = document.getElementById(id);
  el.style.display = 'flex';
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('active')));
}

// ── AVATAR ──
function napraviAvatarEl(s) {
  const url = `https://ui-avatars.com/api/?name=${encodeURIComponent(s.igAvatarInitials)}&background=${s.igAvatarColor.replace('#','')}&color=fff&size=128&bold=true`;
  return `<img src="${url}" alt="${s.igDisplayName}" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`;
}

function startQuiz() {
  trenutniIdx = 0;
  ukupniBodovi = 0;
  tagovi = [];
  showScreen('screen-quiz');
  ucitajScenarij(0);
}

function ucitajScenarij(idx) {
  const s = SCENARIJI[idx];

  const av = document.getElementById('ig-avatar');
  av.innerHTML = napraviAvatarEl(s);
  av.style.background = s.igAvatarBg;
  document.getElementById('ig-username').textContent = s.igDisplayName;

  const malav = document.getElementById('ig-typing-avatar');
  if (malav) { malav.innerHTML = napraviAvatarEl(s); malav.style.background = s.igAvatarBg; }

  // Score: "1 / 3", "2 / 3", "3 / 3"
  const pct = (idx / SCENARIJI.length) * 100;
  document.getElementById('ig-progress-bar').style.width = pct + '%';
  document.getElementById('ig-score-pill').textContent = (idx + 1) + ' / ' + SCENARIJI.length;

  const strip = document.getElementById('warnings-strip');
  strip.innerHTML = s.upozorenja.map(w => `<span class="w-tag">${w}</span>`).join('');

  const chat = document.getElementById('ig-chat');
  chat.innerHTML = '<div class="ig-day-label">Danas</div>';
  document.getElementById('ig-reply-area').innerHTML = '';
  document.getElementById('feedback-overlay').classList.remove('visible');
  document.getElementById('ig-typing-row').style.display = 'none';

  showMessages(s.poruke, 0, s);
}

function showMessages(poruke, i, s) {
  if (i >= poruke.length) { prikaziOpcije(s); return; }
  const typingRow = document.getElementById('ig-typing-row');
  typingRow.style.display = 'flex';
  const delay = 900 + Math.random() * 800;
  setTimeout(() => {
    typingRow.style.display = 'none';
    dodajIgPoruku(poruke[i], 'them', s);
    showMessages(poruke, i + 1, s);
  }, delay);
}

function dodajIgPoruku(tekst, ko, s) {
  const chat = document.getElementById('ig-chat');
  const sada = new Date();
  const vr = `${sada.getHours()}:${String(sada.getMinutes()).padStart(2,'0')}`;
  const avatarHtml = napraviAvatarEl(s);
  const div = document.createElement('div');
  div.className = `ig-msg ${ko === 'them' ? 'them' : 'me'}`;
  if (ko === 'them') {
    div.innerHTML = `
      <div class="ig-msg-av" style="background:${s.igAvatarBg}">${avatarHtml}</div>
      <div class="ig-bubble">${tekst}</div>
      <span class="ig-msg-time">${vr}</span>
    `;
  } else {
    div.innerHTML = `
      <div class="ig-bubble">${tekst}</div>
      <span class="ig-msg-time">${vr} ✓✓</span>
    `;
  }
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function prikaziOpcije(s) {
  const area = document.getElementById('ig-reply-area');
  area.innerHTML = '<div class="ig-reply-hint">Odaberi kako bi odgovorila 👇</div>';
  s.opcije.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'reply-btn';
    btn.textContent = opt.tekst;
    btn.onclick = () => obradiOdgovor(i, s);
    area.appendChild(btn);
  });
}

function obradiOdgovor(idx, s) {
  const opt = s.opcije[idx];
  const fb  = s.povratneInfo[idx];
  dodajIgPoruku(opt.tekst, 'me', s);
  setTimeout(() => {
    const chat = document.getElementById('ig-chat');
    const seen = document.createElement('div');
    seen.className = 'ig-seen';
    seen.textContent = 'Viđeno ✓';
    chat.appendChild(seen);
    chat.scrollTop = chat.scrollHeight;
  }, 450);
  document.querySelectorAll('.reply-btn').forEach(b => b.disabled = true);
  ukupniBodovi += opt.bodovi;
  tagovi.push(fb.personalTag);
  setTimeout(() => prikaziFeedback(fb), 750);
}

function prikaziFeedback(fb) {
  document.getElementById('fb-emoji').textContent = fb.ikona;
  document.getElementById('fb-title').textContent = fb.naslov;
  document.getElementById('fb-text').textContent  = fb.tekst;
  const flagsEl = document.getElementById('fb-flags');
  flagsEl.innerHTML = fb.znakovi.map(z => {
    const isGood = z.startsWith('✅');
    return `<span class="fb-flag ${isGood ? 'good' : ''}">${z}</span>`;
  }).join('');
  const btn = document.getElementById('fb-next-label');
  btn.textContent = (trenutniIdx >= SCENARIJI.length - 1) ? 'Pogledaj rezultate →' : 'Sljedeći scenarij →';
  document.getElementById('feedback-overlay').classList.add('visible');
}

function nextScenario() {
  document.getElementById('feedback-overlay').classList.remove('visible');
  trenutniIdx++;
  if (trenutniIdx >= SCENARIJI.length) {
    prikaziRezultate();
  } else {
    ucitajScenarij(trenutniIdx);
  }
}

function prikaziRezultate() {
  const max    = SCENARIJI.length * 10;
  const pct    = Math.round((ukupniBodovi / max) * 100);
  const ocjena = Math.round((ukupniBodovi / max) * 10);

  document.getElementById('result-num').textContent = ocjena;

  const circle = document.getElementById('ring-circle');
  const dashOffset = 314 - (314 * pct / 100);
  setTimeout(() => {
    circle.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1)';
    circle.style.strokeDashoffset = dashOffset;
    if      (pct < 40) circle.style.stroke = 'var(--danger)';
    else if  (pct < 70) circle.style.stroke = 'var(--warning)';
    else                circle.style.stroke = 'var(--secondary)';
  }, 200);

  let rizikKlasa, rizikNaziv, headline, fbTekst;
  if (pct >= 70) {
    rizikKlasa = 'risk-low'; rizikNaziv = '🟢 Nizak rizik';
    headline   = 'Odlicno - znaš se zaštititi!';
    fbTekst    = 'Imaš solidne instinkte za prepoznavanje online prijetnji. Ostani oprezna i podijeli ovo znanje s prijateljicom.';
  } else if (pct >= 40) {
    rizikKlasa = 'risk-medium'; rizikNaziv = '🟡 Srednji rizik';
    headline   = 'Imaš nešto znanja, ali ima prostora za napredak.';
    fbTekst    = 'Prepoznaješ neke opasnosti, ali u nekim situacijama si i dalje bila voljna riskirati. Ponovi scenarije.';
  } else {
    rizikKlasa = 'risk-high'; rizikNaziv = '🔴 Visok rizik';
    headline   = 'Pažnja - previše lako vjeruješ strancima.';
    fbTekst    = 'U gotovo svim situacijama si donosila rizične odluke. Nauči prepoznati znakove i uvijek pitaj odraslu osobu od povjerenja.';
  }

  document.getElementById('risk-chip').textContent  = rizikNaziv;
  document.getElementById('risk-chip').className    = `risk-chip ${rizikKlasa}`;
  document.getElementById('result-headline').textContent = headline;
  document.getElementById('result-feedback').textContent = fbTekst;

  const naziScenarija = [
    'Scenarij 1 - Lažni profil prijatelja',
    'Scenarij 2 - Lažna modna agencija',
    'Scenarij 3 - Stranac online',
  ];
  const bdEl = document.getElementById('result-breakdown');
  bdEl.innerHTML = tagovi.map((tag, i) => {
    const isDobro = tag === 'odlicna';
    return `
      <div class="bd-item ${isDobro ? 'good' : 'bad'}">
        <span class="bd-icon">${isDobro ? '✅' : '⚠️'}</span>
        <span class="bd-label">${naziScenarija[i] || 'Scenarij '+(i+1)}: ${isDobro ? 'Siguran odgovor' : 'Rizičan odgovor'}</span>
      </div>`;
  }).join('');

  const personalEl = document.getElementById('personal-msgs');
  const vidjeneTeme = [...new Set(tagovi)];
  personalEl.innerHTML = vidjeneTeme.map(tag => {
    const p = PERSONAL_MSGS[tag];
    return p ? `<p class="personal-msg">💡 ${p}</p>` : '';
  }).join('');

  sacuvajUFirebase({
    odgovori:   tagovi,
    ocjena,
    nivoRizika: pct >= 70 ? 'nizak' : pct >= 40 ? 'srednji' : 'visok',
    vrieme:     new Date().toISOString(),
  });

  showScreen('screen-result');
}

function shareResult() {
  const ocjena = document.getElementById('result-num').textContent;
  const txt = `Upravo sam uradila SafeHer test online sigurnosti i postigla ${ocjena}/10! 🛡️ Koliko si TI sigurna online? #SafeHer #OnlineSigurnost #BiH`;
  if (navigator.share) {
    navigator.share({ title: 'SafeHer - Moj rezultat', text: txt });
  } else {
    navigator.clipboard.writeText(txt).then(() => alert('Tekst kopiran! Zalijepi ga gdje želiš 📤'));
  }
}

function showPanicSolution(kljuc) {
  const r = PANIK_RJESENJA[kljuc];
  if (!r) return;
  document.getElementById('panic-selector').style.display = 'none';
  document.getElementById('panic-solution').style.display = 'flex';
  const linkoviHTML = r.linkovi.map(l => `
    <a class="ps-link" href="${l.url}" target="_blank" rel="noopener">
      <span class="ps-link-icon">${l.ikona}</span>
      <span class="ps-link-text">
        <span class="ps-link-name">${l.naziv}</span>
        <span class="ps-link-desc">${l.opis}</span>
      </span>
    </a>
  `).join('');
  document.getElementById('panic-solution-content').innerHTML = `
    <div class="ps-layout">
      <div class="ps-card">
        <h3>${r.naslov}</h3>
        <ol>${r.koraci.map(k => `<li>${k}</li>`).join('')}</ol>
      </div>
      <div class="ps-links-card">
        <h4>🔗 Korisni linkovi</h4>
        ${linkoviHTML}
      </div>
    </div>
  `;
}

function resetPanic() {
  document.getElementById('panic-selector').style.display = 'grid';
  document.getElementById('panic-solution').style.display = 'none';
}

function updateSafety() {
  const svi      = document.querySelectorAll('.safety-cb');
  const oznaceni = document.querySelectorAll('.safety-cb:checked').length;
  const pct      = Math.round((oznaceni / svi.length) * 100);
  const circ     = 314;
  const offset   = circ - (circ * pct / 100);

  const circle = document.getElementById('safety-ring-circle');
  circle.style.transition = 'stroke-dashoffset .6s ease';
  circle.style.strokeDashoffset = offset;

  if      (pct < 40) circle.style.stroke = 'var(--danger)';
  else if  (pct < 80) circle.style.stroke = 'var(--warning)';
  else                circle.style.stroke = 'var(--secondary)';

  document.getElementById('safety-pct').textContent = pct + '%';

  const labelEl = document.getElementById('safety-label');
  if      (pct === 0)   labelEl.textContent = 'Počnite označavati';
  else if  (pct <= 20)  labelEl.textContent = 'Ima prostora za napredak';
  else if  (pct <= 60)  labelEl.textContent = 'Solidna zaštita!';
  else if  (pct < 100)  labelEl.textContent = 'Odlično! Još malo...';
  else                  labelEl.textContent = '🏆 Maksimalna zaštita!';
}

window.addEventListener('DOMContentLoaded', () => {
  showScreen('screen-landing');
});