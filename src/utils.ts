import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { GroupDAO } from "./types";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const DATA_FILE = path.join(__dirname, 'data.json');

export function readData(): GroupDAO[] {
    try {
        if (!fs.existsSync(DATA_FILE)) return [];
        const raw = fs.readFileSync(DATA_FILE, 'utf-8').trim();

        if (raw === '') return [];
        return JSON.parse(raw) as GroupDAO[];
    } catch (err) {
        console.error('Error reading data file:', err);
        return [];
    }
}

export function writeData(data: GroupDAO[]) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}