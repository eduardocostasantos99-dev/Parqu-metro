class Estacionamento {
    constructor(valor) {
        this.valor = valor;
    }

    calcularTempo() {

        if (isNaN(this.valor) || this.valor < 1) {
            return "Valor insuficiente.";
        }

        if (this.valor >= 3) {
            let troco = this.valor - 3;
            return `Tempo: 120 minutos | Troco: R$ ${troco.toFixed(2)}`;
        } 
        
        else if (this.valor >= 1.75) {
            let troco = this.valor - 1.75;
            return `Tempo: 60 minutos | Troco: R$ ${troco.toFixed(2)}`;
        } 
        
        else {
            let troco = this.valor - 1;
            return `Tempo: 30 minutos | Troco: R$ ${troco.toFixed(2)}`;
        }
    }
}

function calcular() {

    let valorInput = document.getElementById("valor").value;
    let valor = parseFloat(valorInput);

    let estacionamento = new Estacionamento(valor);

    let resultado = estacionamento.calcularTempo();

    document.getElementById("resultado").innerText = resultado;
}