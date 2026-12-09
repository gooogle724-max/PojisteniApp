/** Spravuje kolekci pojištěných nezávisle na uživatelském rozhraní. */
class Evidence {
    /** Inicializuje prázdnou kolekci pojištěných. */
    constructor() {
        this.pojistenci = [];
    }

    /** Vytvoří a uloží validního pojištěnce. */
    pridej(jmeno, prijmeni, vek, telefon) {
        const pojistenec = new Pojistenec(jmeno, prijmeni, vek, telefon);
        this.pojistenci.push(pojistenec);
        return pojistenec;
    }

    /** Vrací kopii pole, aby jej volající nemohl přímo měnit. */
    vratVsechny() {
        return [...this.pojistenci];
    }
}
