# Piano di Implementazione Strategico: Vibe Gym 2.0 🚀

Questo documento rappresenta la roadmap definitiva per l'evoluzione di Vibe Gym in una piattaforma di coaching d'élite. Ogni punto include la logica tecnica e scientifica concordata.

---

## 1. Compliance Legale & Onboarding Professionale 🛡️
L'obiettivo è proteggere il PT e l'asset digitale, garantendo al contempo che l'utente sappia usare ogni funzione avanzata.

*   **Modulo di Consenso Integrato:** Inserimento nel flusso di login/registrazione di checkbox obbligatori e vincolanti per:
    *   Privacy Policy & GDPR (Trattamento dati sulla salute).
    *   Disclaimer Medico (Esonero responsabilità per infortuni).
    *   Accettazione termini di servizio.
*   **Guided Tour (Tutorial Interattivo):** Sistema bilingue (IT/EN) che accompagna l'utente alla prima apertura o al rilascio di nuove funzioni:
    *   **Modalità:** Overlay scuro con focus sugli elementi UI (es: "Ecco come usare il Plate Calculator").
    *   **Trigger:** Si attiva automaticamente per i nuovi utenti o tramite un'icona "Aiuto" nelle impostazioni.

---

## 2. Architettura dei Dati & Performance (Velocità Percepite ⚙️)
Ottimizzazione per garantire un'app scattante anche con anni di storico log.

*   ✅ **Strategia di Archivio Ibrido (Hot/Cold Storage):** [COMPLETATO]
    *   **Hot Data (Live):** Gli ultimi 30 giorni di log restano come documenti singoli per permettere modifiche granulari e sincronizzazione offline perfetta.
    *   **Cold Data (Archive):** I log vecchi vengono compressi in blob mensili (`YYYY-MM`). *Aggiornamento applicato:* Lettura sbloccata sull'intero storico per PT e Cliente senza limiti mensili, abbattendo i costi Firebase del ~95% e garantendo visibilità totale sui massimali storici.
    *   **Sicurezza e Integrità:** App Check (reCAPTCHA v3) implementato per proteggere le query. Meccanismi di anti-concorrenza e transazioni `dryRun` per l'archiviazione.
*   **Skeleton Screens UI:** Sostituzione di tutti i "Loading Spinners" con sagome placeholder animate. Questo aumenta la velocità percepita: l'utente vede la struttura della pagina (grafici, history) prima che i dati siano effettivamente pronti.

---

## 3. Esperienza Utente (UX) "Da Battaglia" ✨
Ottimizzazione per l'uso reale in palestra (sudore, fatica, precisione).

*   ✅ **Plate Calculator Dinamico:** [COMPLETATO]
    *   **Interfaccia:** Visualizzazione grafica del bilanciere con dischi divisi per lato e totale complessivo.
    *   **Bilanciere Variabile:** Possibilità di modificare il peso del bilanciere istantaneamente nel calcolatore (es: passare dai 20kg olimpici ai 8-10kg di un bilanciere curvo/EZ per il curl).
    *   **Personalizzazione:** Sezione impostazioni per definire quali dischi (1.25, 2.5, 5, 10, 15, 20kg) sono effettivamente disponibili in palestra.
*   ✅ **Dynamic Warm-Up Generator (Metodo RAMP):** [COMPLETATO]
    *   **Logica:** Calcolo automatico di 3 serie di avvicinamento basate sul peso della prima serie allenante (es: 20kg x 15, 55% x 8, 85% x 2).
    *   **Obiettivo:** Attivazione neurale senza accumulo di acido lattico o fatica prematura.
*   ✅ **Rimozione Navigazione Swipe:** [COMPLETATO] Blocco totale dei gesti laterali (Sinistra/Destra) per cambiare esercizio. La navigazione sarà solo via pulsanti per evitare errori causati da mani sudate o scrolling durante l'inserimento dell'RPE.

---

## 4. Scienza & Automazione del Coaching 🤖
Trasformazione dei dati grezzi in consigli attivi basati su standard scientifici.

*   ✅ **Progressive Overload Assistant (AI Coach):** [COMPLETATO]
    *   **Motore di Calcolo:** Se l'utente raggiunge il target di reps con RPE ≤ 8, l'app suggerisce un incremento.
    *   **UX Dinamica:** Badge che compare all'inizio dell'esercizio, mostra il consiglio con una **Caption Educativa** (es: *"Hai chiuso 12 rep con margine, prova +2.5kg"*) e si riduce a icona dopo 5 secondi per non ingombrare.
    *   **Tasto Applica:** Inserimento istantaneo del peso suggerito con un solo tocco.
*   ✅ **Internal Workload (sRPE - Metodo Foster):** [COMPLETATO] Calcolo dello stress fisiologico totale (Durata sessione x RPE medio). Visualizzazione tramite grafico e caption informative che aiutano a capire il carico interno reale.
*   ✅ **Strength Levels (Badge):** [COMPLETATO] Calcolo del livello atletico (Beginner to Elite) basato sui multipli del peso corporeo (BW) secondo gli standard NSCA.

---

## 5. Bio-Sync: Intelligent Recovery (Safety-First) 🌙
Sistema di notifiche push proattive finalizzate al recupero, senza interferenze mediche.

*   **Post-Workout Reminder:** Invio a 30 minuti dalla fine sessione. Promemoria generico di idratazione e inizio routine di recupero.
*   **Nightly Sleep Awareness:** Notifica serale (ore 21.30, solo giorni di allenamento) che ricorda l'importanza delle 8 ore di sonno per la riparazione dei tessuti dopo lo stress rilevato (sRPE).
*   **Weekly Recap:** Notifica domenicale per visualizzare i progressi della settimana ed i record abbattuti.
*   *Nota: Il sistema è attivabile dal PT, che può scegliere se usare i template standard di Vibe o scriverne di nuovi.*

---

## 6. Standard Internazionale (i18n) 🌍
*   Garantire che ogni singola stringa, tutorial, caption scientifica, messaggio di errore e notifica Bio-Sync sia perfettamente tradotta e contestualizzata in **Italiano** e **Inglese**.

---

## Evoluzioni Future (In Sospeso ⏳)
*   **Periodization View:** Grafico a lungo termine del macrociclo (fasi di forza, ipertrofia, scarico).

---

## Prossimi Passi
1. Implementazione Onboarding Legale (Consenso Privacy & Medico) al Login.
2. Sviluppo degli Skeleton Screens UI (per la home e la history).
3. Sviluppo sistema Bio-Sync (Notifiche push di recupero).
