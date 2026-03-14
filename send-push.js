/**
 * SMALL Push PoC — Test-Notification senden
 * 
 * ANLEITUNG:
 * 1. Node.js installieren (https://nodejs.org)
 * 2. In diesem Ordner: npm install web-push
 * 3. Die Subscription aus der App kopieren und unten einfügen
 * 4. Ausführen: node send-push.js
 */

const webpush = require('web-push');

// --- VAPID Keys (bereits generiert) ---
const VAPID_PUBLIC = 'BLbCJlCzciSLxVcA7IA8kJ2atpiwvRPh5KTr_NHlnbO4wiFuxTpgI2vcZbwDBtau_AW4TIymI-pT4ACfVBOr-70';
const VAPID_PRIVATE = 'crOycc3YWNmNBcR77OzdGRIifDOl2TObMVD0OECHnk4';

webpush.setVapidDetails(
  'mailto:test@small-app.de',  // Deine E-Mail (kann Platzhalter sein)
  VAPID_PUBLIC,
  VAPID_PRIVATE
);

// --- HIER SUBSCRIPTION EINFÜGEN ---
// Kopiere den JSON-Block aus der App und ersetze das {} unten:
const subscription = {};

// --- Nachrichten (verschiedene SMALL-Reminder zum Testen) ---
const messages = [
  {
    title: 'SMALL-Reminder',
    body: 'Kurz innehalten. Wie geht es dir gerade? 🦁'
  },
  {
    title: 'Quatschi-Check',
    body: 'Was erzählt der Kerl gerade? Kurz reinhören — und dann entscheiden, ob du mithörst.'
  },
  {
    title: 'SMALL-Moment',
    body: 'Schultern? Kiefer? Atmung? Kurzer Body-Scan. Alles über null ist Gewinn.'
  },
  {
    title: 'Kaffeemaschine an — ach ja',
    body: 'Hast du heute schon innegehalten? Wenn ja: SMALL-Punkt. Wenn nein: jetzt.'
  },
  {
    title: 'Netter Versuch, Quatschi',
    body: '„Du hast heute noch gar nichts geschafft." — Stimmt das? Oder ist das Radio Bullshit?'
  }
];

// --- Senden ---
async function sendTestPush() {
  if (!subscription.endpoint) {
    console.log('\n❌ Keine Subscription eingetragen!');
    console.log('   Kopiere die Subscription aus der App und füge sie in send-push.js ein.');
    console.log('   (Die Variable "subscription" oben im Code)\n');
    process.exit(1);
  }

  // Zufällige Nachricht auswählen
  const msg = messages[Math.floor(Math.random() * messages.length)];
  
  console.log(`\n📤 Sende Push-Notification...`);
  console.log(`   Titel: ${msg.title}`);
  console.log(`   Body:  ${msg.body}\n`);

  try {
    const result = await webpush.sendNotification(subscription, JSON.stringify(msg));
    console.log(`✅ Erfolgreich gesendet! Status: ${result.statusCode}`);
    console.log(`\n🎉 Check dein Handy — die Notification sollte jetzt ankommen.\n`);
  } catch (err) {
    console.log(`❌ Fehler: ${err.message}`);
    if (err.statusCode === 410) {
      console.log('   → Subscription abgelaufen. Neu subscriben in der App.');
    } else if (err.statusCode === 401) {
      console.log('   → VAPID-Key-Problem. Keys stimmen nicht überein.');
    }
    console.log(`   Status: ${err.statusCode || 'unbekannt'}`);
  }
}

sendTestPush();
