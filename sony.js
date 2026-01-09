
class ProductoSony {
    constructor(nombre, modelo, precio, categoria) {
        this.nombre = nombre;
        this.modelo = modelo;
        this.precio = precio;
        this.categoria = categoria;
    }

    mostrarInfo() {
        console.log(`
Producto: ${this.nombre}
Modelo: ${this.modelo}
Categoría: ${this.categoria}
Precio: $${this.precio}
        `);
    }
}


class Televisor extends ProductoSony {
    constructor(nombre, modelo, precio, pulgadas) {
        super(nombre, modelo, precio, "Televisor");
        this.pulgadas = pulgadas;
    }
}

class Camara extends ProductoSony {
    constructor(nombre, modelo, precio, megapixeles) {
        super(nombre, modelo, precio, "Cámara");
        this.megapixeles = megapixeles;
    }
}

class Consola extends ProductoSony {
    constructor(nombre, modelo, precio) {
        super(nombre, modelo, precio, "Consola");
    }
}

class Audio extends ProductoSony {
    constructor(nombre, modelo, precio) {
        super(nombre, modelo, precio, "Audio");
    }
}
// Pruebas
const tv = new Televisor("Sony Bravia", "XR-55A80L", 999990, 55);
const camara = new Camara("Sony Alpha", "A6400", 849990, 24);
const play = new Consola("PlayStation 5", "PS5 Slim", 649990);

tv.mostrarInfo();
camara.mostrarInfo();
play.mostrarInfo();
