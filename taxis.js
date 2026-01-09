
class Taxi {
    constructor(tipoVehiculo, licenciaConductor) {
        this.tipoVehiculo = tipoVehiculo;
        this.licenciaConductor = licenciaConductor;
    }

    mostrarInfo() {
        console.log(`Vehículo: ${this.tipoVehiculo}`);
        console.log(`Licencia del conductor: ${this.licenciaConductor}`);
    }
}


class TaxiTradicional extends Taxi {
    constructor() {
        super("Auto con techo amarillo", "Licencia A1");
    }
}


class TaxiParticular extends Taxi {
    constructor(tipoAuto) {
        super(tipoAuto, "Licencia Clase B");
    }
}


class TaxiExpress extends TaxiParticular {
    constructor() {
        super("Auto típico");
    }
}


class TaxiPremium extends TaxiParticular {
    constructor() {
        super("Auto de alta gama");
    }
}


class TaxiCargo extends Taxi {
    constructor() {
        super("Vehículo de carga", "Licencia A1");
    }
}


const tradicional = new TaxiTradicional();
const express = new TaxiExpress();
const premium = new TaxiPremium();
const cargo = new TaxiCargo();

tradicional.mostrarInfo();
express.mostrarInfo();
premium.mostrarInfo();
cargo.mostrarInfo();
