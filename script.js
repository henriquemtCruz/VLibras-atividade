document.addEventListener('DOMContentLoaded', function () {
    // Informática
    var botaoInfo = document.getElementById("infobtn");
    var conteudoInfo = document.getElementById("detalhesInfo");

    botaoInfo.addEventListener("click", function () {
        conteudoInfo.style.display = (conteudoInfo.style.display === "none") ? "block" : "none";
    });

    // ADS
    var botaoAds = document.getElementById("adsbtn");
    var conteudoAds = document.getElementById("detalhesAds");

    botaoAds.addEventListener("click", function () {
        conteudoAds.style.display = (conteudoAds.style.display === "none") ? "block" : "none";
    });
});
