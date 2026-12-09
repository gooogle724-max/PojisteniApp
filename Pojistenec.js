/** Představuje jednu pojištěnou osobu a ověřuje její údaje. */
class Pojistenec {
    /** Nastaví a ověří údaje jedné osoby. */
    constructor(jmeno, prijmeni, vek, telefon) {
        this.jmeno = jmeno.trim();
        this.prijmeni = prijmeni.trim();
        this.vek = Number(vek);
        this.telefon = telefon.trim();
        if (!this.jmeno || !this.prijmeni || this.jmeno.length > 60 || this.prijmeni.length > 60) {
            throw new Error('Zadejte jméno a příjmení (nejvýše 60 znaků).');
        }
        if (String(vek).trim() === '' || !Number.isInteger(this.vek) || this.vek < 0 || this.vek > 120) {
            throw new Error('Věk musí být celé číslo od 0 do 120.');
        }
        const pocetCislic = this.telefon.replace(/\D/g, '').length;
        if (!/^\+?[\d ()-]+$/.test(this.telefon) || pocetCislic < 9 || pocetCislic > 15 || this.telefon.length > 30) {
            throw new Error('Zadejte telefon s 9 až 15 číslicemi.');
        }
    }

    /** Textová reprezentace osoby pro zobrazení v seznamu. */
    toString() {
        return `${this.jmeno} ${this.prijmeni}`;
    }
}
