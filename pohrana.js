import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const DATOTEKA = join(import.meta.dirname, "zadaci.json");

export async function ucitaj() {
    let sadrzaj;
    try {
        sadrzaj = await readFile(DATOTEKA, "utf-8");
    } catch (pogreska) {
        if (pogreska.code === "ENOENT") {
            return [];
        }
        throw new Error(`Ne mogu pročitati datoteku zadaci.json: ${pogreska.message}`);
    }

    if (sadrzaj.trim() === "") {
        return [];
    }

    let zadaci;
    try {
        zadaci = JSON.parse(sadrzaj);
    } catch {
        throw new Error("Datoteka zadaci.json nije ispravan JSON. Popravi je ili obriši pa pokušaj ponovo.");
    }

    if (!Array.isArray(zadaci)) {
        throw new Error("Datoteka zadaci.json mora sadržavati popis (polje) zadataka.");
    }
    return zadaci;
}

export async function spremi(zadaci) {
    try {
        await writeFile(DATOTEKA, JSON.stringify(zadaci, null, 2));
    } catch (pogreska) {
        throw new Error(`Ne mogu spremiti zadatke u zadaci.json: ${pogreska.message}`);
    }
}
