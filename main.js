//Il numero di chilometri da percorrere
//Età del passeggero
//Sulla base di queste informazioni dovrà calcolare il prezzo totale del biglietto di viaggio, secondo le seguenti regole:
//il prezzo del biglietto è definito in base ai km (0.21 € al km)
//va applicato uno sconto del 20% per i minorenni
//va applicato uno sconto del 40% per gli over 65.
function generaBlgletto() {
    const nome = document.getElementById("nome").value.trim ();
    const km = parseFloat(document.getElementById("km").value);
    const eta = parseInt(document.getElementById("eta").value);

    if (nome === "" || isNaN(km) || isNaN(eta) || km <= 0 || eta <= 0) {
        alert("Per favore, inserisci un nome valido, chilometri e età.");
        return;
    }

    // Calcolo del prezzo base
    let prezzoBase = km * 0.21;
    let sconto = 0;
    let tipoBiglietto = "Biglietto Standard";

    // Applicazione degli sconti
    if (eta < 18) {
        sconto = 0.20;
        tipoBiglietto = "Biglietto Minorenne";
    } else if (eta > 65) {
        sconto = 0.40;
        tipoBiglietto = "Biglietto Over 65";
    }
    const prezzoFinale = prezzoBase - (prezzoBase * sconto);

    // Visualizzazione del biglietto
    document.getElementById("biglietto-nome").innerText = nome;
    document.getElementById("biglietto-tipo").innerText = tipoBiglietto;
    document.getElementById("biglietto-prezzo").innerText = prezzoFinale.toFixed(2) + " €";
    document.getElementById("biglietto").style.display = "block";
}
function resetBiglietto() {
    document.getElementById("biglietto").style.display = "none";
    document.getElementById("nome").value = "";
    document.getElementById("km").value = "";
    document.getElementById("eta").value = "";
}

document.getElementById("biglietto").addEventListener("click", generaBlgletto);





