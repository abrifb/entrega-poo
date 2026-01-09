class Sumatoria {
    constructor(base) {
        this.base = base;
        this.acumulado = 0;
        this.contador = 1;

        this.mostrar(`Número base generado: ${this.base}`);
    }

    sumar() {
        this.acumulado += this.base;
        this.mostrar(`Ejecución ${this.contador}: Sumatoria = ${this.acumulado}`);
        this.contador++;
    }

    mostrar(texto) {
        const salida = document.getElementById("salida");
        const p = document.createElement("p");
        p.textContent = texto;
        salida.appendChild(p);
    }
}


const baseAleatoria = Math.floor(Math.random() * 10) + 1;
const sumatoria = new Sumatoria(baseAleatoria);


function ejecutarSumatoria() {
    sumatoria.sumar();
}
