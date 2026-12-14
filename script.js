let codiceVerificato = false;
document.getElementById("verifica").addEventListener("click", function() {
    const codiceInserito = document.getElementById("codice").value;
    
    if (codiceInserito === "1234") {
        codiceVerificato = true;
        alert("Codice corretto! Ora puoi cliccare su Vai alla pagina successiva.");
    } else {
        codiceVerificato = false;
        window.location.href = "perso.html";
    }
});
document.getElementById("successivo").addEventListener("click", function() {
    if (codiceVerificato === true) {
        window.location.href = "vinto.html";
    } else {
        alert("Devi prima verificare il codice!");
    }
});