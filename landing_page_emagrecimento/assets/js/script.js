// assets/js/script.js
// Ativar modo escuro
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

// Cronômetro regressivo 24h
var countDownDate = new Date().getTime() + (24 * 60 * 60 * 1000);
var x = setInterval(function() {
    var now = new Date().getTime();
    var distance = countDownDate - now;

    var hours = Math.floor((distance % (24 * 60 * 60 * 1000)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (60 * 60 * 1000)) / (1000 * 60));
    var seconds = Math.floor((distance % (60 * 1000)) / 1000);

    var el = document.getElementById("countdown");
    if (el) {
        el.innerHTML = hours + "h " + minutes + "m " + seconds + "s";
    }

    if (distance < 0) {
        clearInterval(x);
        if (el) el.innerHTML = "EXPIRADO";
    }
}, 1000);
