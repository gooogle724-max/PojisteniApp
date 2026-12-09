/** Propojuje formulář, evidenci a výpis v HTML. */
class Aplikace {
    /** Připraví prvky rozhraní a obsluhu událostí formuláře. */
    constructor(evidence) {
        this.evidence = evidence;
        this.formular = document.getElementById('formular');
        this.tabulka = document.getElementById('pojistenci');
        this.zprava = document.getElementById('zprava');
        this.formular.addEventListener('submit', (udalost) => this.uloz(udalost));
        this.formular.addEventListener('input', () => this.zobrazZpravu(''));
        // Událost invalid nebublá; zachytíme ji na formuláři.
        this.formular.addEventListener('invalid', () => this.zobrazZpravu(''), true);
        this.vykresli();
    }

    /** Zpracuje formulář bez obnovení stránky. */
    uloz(udalost) {
        udalost.preventDefault();
        const hodnota = (id) => document.getElementById(id).value;
        try {
            this.evidence.pridej(hodnota('jmeno'), hodnota('prijmeni'), hodnota('vek'), hodnota('telefon'));
        } catch (chyba) {
            this.zobrazZpravu(chyba.message, true);
            return;
        }
        this.vykresli();
        this.formular.reset();
        this.zobrazZpravu('Pojištěnec byl uložen.');
        document.getElementById('jmeno').focus();
    }

    /** Zobrazí aktuální seznam. textContent neinterpretuje vstupy jako HTML. */
    vykresli() {
        const pojistenci = this.evidence.vratVsechny();
        this.tabulka.replaceChildren();
        document.getElementById('prazdny').hidden = pojistenci.length > 0;
        for (const pojistenec of pojistenci) {
            const radek = document.createElement('tr');
            for (const hodnota of [pojistenec.toString(), pojistenec.telefon, pojistenec.vek]) {
                const bunka = document.createElement('td');
                bunka.textContent = hodnota;
                radek.append(bunka);
            }
            this.tabulka.append(radek);
        }
    }

    /** Vypíše výsledek uložení nebo chybu. */
    zobrazZpravu(text, chyba = false) {
        this.zprava.textContent = text;
        this.zprava.classList.toggle('chyba', chyba);
    }
}

new Aplikace(new Evidence());
