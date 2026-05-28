let domande = [

    {
        domanda: "Che cos'è il gaming disorder?",
        risposte: ["Una dipendenza", "Uno sport", "Una console", "Un videogioco"],
        corretta: 0
    },

    {
        domanda: "Cosa sono le loot box?",
        risposte: ["Premi casuali", "Console", "Controller", "Mappe"],
        corretta: 0
    },

    {
        domanda: "Gli eSport sono:",
        risposte: ["Competizioni videoludiche", "Film", "Console", "Carte"],
        corretta: 0
    },

    {
        domanda: "Il gioco d'azzardo può causare:",
        risposte: ["Dipendenza", "Forza", "Velocità", "Sonno"],
        corretta: 0
    },

    {
        domanda: "Il GAP è:",
        risposte: ["Gioco d'azzardo patologico", "Un torneo", "Un gioco", "Una console"],
        corretta: 0
    },

    {
        domanda: "Le loot box assomigliano:",
        risposte: ["Al gioco d'azzardo", "Ai puzzle", "Ai quiz", "Ai film"],
        corretta: 0
    },

    {
        domanda: "Il vantaggio della casa favorisce:",
        risposte: ["Il gestore", "Il giocatore", "Nessuno", "Entrambi"],
        corretta: 0
    },

    {
        domanda: "I videogiochi possono essere:",
        risposte: ["Un fenomeno culturale", "Solo inutili", "Solo violenti", "Solo per bambini"],
        corretta: 0
    },

    {
        domanda: "La legge italiana regola:",
        risposte: ["Il gioco d'azzardo", "I libri", "Le scuole", "I telefoni"],
        corretta: 0
    },

    {
        domanda: "Giocare troppo può causare:",
        risposte: ["Problemi sociali", "Superpoteri", "Ricchezza", "Velocità"],
        corretta: 0
    }

];

let numero = 0;

let punti = 0;

function iniziaQuiz() {

    document.getElementById("start").style.display = "none";

    document.getElementById("quiz").style.display = "block";

    mostraDomanda();
}

function mostraDomanda() {

    document.getElementById("numero").innerHTML =
        "Domanda " + (numero + 1) + " di 10";

    document.getElementById("domanda").innerHTML =
        domande[numero].domanda;

    document.getElementById("a").innerHTML =
        domande[numero].risposte[0];

    document.getElementById("b").innerHTML =
        domande[numero].risposte[1];

    document.getElementById("c").innerHTML =
        domande[numero].risposte[2];

    document.getElementById("d").innerHTML =
        domande[numero].risposte[3];
}

function risposta(scelta) {

    if (scelta == domande[numero].corretta) {

        alert("Risposta corretta");

        punti++;
    }
    else {

        alert("Risposta sbagliata");
    }

    numero++;

    if (numero < domande.length) {

        mostraDomanda();
    }
    else {

        document.getElementById("quiz").innerHTML =
            "<h2>Quiz finito</h2>" +
            "<p>Hai fatto " +
            punti +
            " punti su 10</p>";
    }
}