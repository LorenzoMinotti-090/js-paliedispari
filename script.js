//Palidroma
//Chiedere all’utente di inserire una parola
//Creare una funzione per capire se la parola inserita è palindroma (NON usare split, reverse e join)

//Pari e Dispari
//L’utente sceglie pari o dispari e inserisce un numero da 1 a 5.
//Generiamo un numero random (sempre da 1 a 5) per il computer (usando una funzione).
//Sommiamo i due numeri
//Stabiliamo se la somma dei due numeri è pari o dispari (usando una funzione)
//Dichiariamo chi ha vinto.

//Consigli del giorno
//Scriviamo sempre in italiano i passaggi che vogliamo fare,
//Scriviamo sempre solo un pezzetto di codice alla volta, se funziona allora andiamo avanti.,

//Domande da  farsi quando si crea una funzione:
//Come dovrebbe chiamarsi?,
//Ho bisogno di parametri?,
//Devo restituire un valore?,
//Se sì, di che tipo?,

//Buon lavoro e buon divertimento! 


// Bonus:
// Creare una funzione che data una frase restituisce questa frase, capitalizzano tutte le parole

// "pippo studia sviluppo web" --->  "Pippo Studia Sviluppo Web"






//Chiedo all’utente di inserire una parola.
//Creo una funzione che riceve la parola come parametro.
//All’interno della funzione, confronto le lettere della parola:
//la prima con l’ultima, la seconda con la penultima, e così via.
//Se tutte le coppie di lettere non corrispondono, significa che la parola non è palindroma e si interrompe,
// Altrimenti, è palindroma e continua.
//Stampo il risultato.



const parolaUtente = prompt("Inserisci una parola:"); function èPalindroma(parola) {

    const lunghezza = parola.length;
    for (let i = 0; i < lunghezza / 2; i++) {

        if (parola[i] !== parola[lunghezza - 1 - i]) {
            return false;
        }
    } return true;

}

if (!èPalindroma(parolaUtente)) {
    console.log("Non è palindroma.");
} else {
    console.log("è palindroma.");
}



//Chiedo all’utente di scegliere tra "pari" o "dispari".
//Chiedo all’utente di inserire un numero da 1 a 5.
//Creo una funzione che genera un numero casuale da 1 a 5 per il computer.
//Sommo il numero scelto dall’utente e quello generato dal computer.
//Creo una funzione che verifica se la somma è pari o dispari.
//Se il risultato corrisponde alla scelta dell’utente, l’utente vince. Altrimenti, vince il computer.
//Stampo il risultato.


const sceltaUtente = prompt("Scegli Pari o Dispari").toLowerCase();
const numeroUtente = parseInt(prompt("Inserisci un numero da 1 a 5"));

function generaNumeroRandom() {
    return Math.floor(Math.random() * 5) + 1;
}

const numeroComputer = generaNumeroRandom();
console.log("Numero del computer:", numeroComputer);

const somma = numeroUtente + numeroComputer;
console.log("Somma:", somma);

function pariODispari(numero) {
    if (numero % 2 === 0) {
        return "pari";
    } else {
        return "dispari";
    }
}

const risultato = pariODispari(somma);
console.log("risultato", risultato);

if (risultato === sceltaUtente) {
    console.log("Hai vinto");
} else {
    console.log("Vince il computer");
}