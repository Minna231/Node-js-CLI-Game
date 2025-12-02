// Datei: zahlenraten.js

const readline = require('readline');

// Konfigurieren Sie die Eingabe/Ausgabe
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Generiert eine zufällige Zahl zwischen 1 und 10
const zufallsZahl = Math.floor(Math.random() * 10) + 1;
let versuche = 0; // Zähler für Versuche

console.log("-----------------------------------------");
console.log("Willkommen beim Zahlenratespiel!");
console.log("Errate eine Zahl zwischen 1 und 10.");
console.log("-----------------------------------------");

// Funktion, um die Eingabe des Benutzers zu verarbeiten
function rateZahl() {
    versuche++; // Erhöht den Zähler 
    
    rl.question('Ihre Rate (Zahl eingeben): ', (eingabe) => {
        // Konvertiere die Eingabe in eine Ganzzahl
        const rate = parseInt(eingabe);

        if (isNaN(rate)) {
            console.log("Das ist keine gültige Zahl. Versuchen Sie es erneut.");
            rateZahl(); // Frage erneut stellen
            return;
        }

        if (rate === zufallsZahl) {
            console.log(`🎉 Korrekt! Die Zahl war ${zufallsZahl}.`);
            console.log(`Sie haben ${versuche} Versuche benötigt.`);
            rl.close(); // Spiel beenden 
        } else if (rate < zufallsZahl) {
            console.log("Zu niedrig! Versuchen Sie eine höhere Zahl.");
            rateZahl();
        } else {
            console.log("Zu hoch! Versuchen Sie eine niedrigere Zahl.");
            rateZahl();
        }
    });
}

// Starten Sie das Spiel
rateZahl();
