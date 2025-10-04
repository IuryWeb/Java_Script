document.getElementById("demo").innerHTML = "Pedão";

function aumentar() {
    document.getElementById("demo").style.fontSize = "35px";
}

function diminuir() {
    document.getElementById("demo").style.fontSize = "15px";
}

function desligar() {
    document.getElementById("lampada").src = "img/lamapda_apagada.png";
}

function ligar() {
    document.getElementById("lampada").src = "img/lamapda_acessa.png";
}