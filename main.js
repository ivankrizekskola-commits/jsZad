import { ucitaj, spremi } from "./pohrana.js";

const UPUTA = 'Korištenje: npm start -- dodaj "<naslov>" | popis | gotovo <id>';

function greska(poruka) {
    console.error(poruka);
    process.exit(1);
}

function popis(zadaci) {
    if (zadaci.length === 0) {
        console.log("Nema zadataka.");
        return;
    }
    for (const zadatak of zadaci) {
        const oznaka = zadatak.gotovo ? "[x]" : "[ ]";
        console.log(`${zadatak.id}. ${oznaka} ${zadatak.naslov}`);
    }
}

async function dodaj(zadaci, naslov) {
    if (!naslov) {
        greska(`Nedostaje naslov zadatka.\n${UPUTA}`);
    }
    const id = Math.max(0, ...zadaci.map((z) => z.id)) + 1;
    zadaci.push({ id, naslov, gotovo: false });
    await spremi(zadaci);
    console.log(`Dodan zadatak ${id}: ${naslov}`);
}

async function gotovo(zadaci, idTekst) {
    if (idTekst === undefined) {
        greska(`Nedostaje broj zadatka.\n${UPUTA}`);
    }
    if (!/^\d+$/.test(idTekst)) {
        greska(`"${idTekst}" nije ispravan broj zadatka.`);
    }
    const id = Number(idTekst);
    const zadatak = zadaci.find((z) => z.id === id);
    if (!zadatak) {
        greska(`Zadatak s brojem ${id} ne postoji.`);
    }
    if (zadatak.gotovo) {
        console.log(`Zadatak ${id} je već označen kao gotov.`);
        return;
    }
    zadatak.gotovo = true;
    await spremi(zadaci);
    console.log(`Zadatak ${id} označen je kao gotov.`);
}

const [naredba, ...ostalo] = process.argv.slice(2);

try {
    const zadaci = await ucitaj();

    switch (naredba) {
        case "dodaj":
            await dodaj(zadaci, ostalo.join(" ").trim());
            break;
        case "popis":
            popis(zadaci);
            break;
        case "gotovo":
            await gotovo(zadaci, ostalo[0]);
            break;
        default:
            greska(naredba ? `Nepoznata naredba "${naredba}".\n${UPUTA}` : UPUTA);
    }
} catch (pogreska) {
    greska(pogreska.message);
}
