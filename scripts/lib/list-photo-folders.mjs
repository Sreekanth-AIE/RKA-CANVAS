// Prints, as JSON, which original-photo folder belongs to which project ID,
// read from site_data.xlsx (Projects sheet: Title + Folder_Name). Used by process-images.py,
// so the Excel stays the only place project names live.
import path from 'path';
import XLSX from 'xlsx';
import { makeUniqueIds } from './project-id.mjs';

const wb = XLSX.readFile(path.resolve(process.cwd(), 'site_data.xlsx'));
const rows = XLSX.utils.sheet_to_json(wb.Sheets['Projects'] || {});
const ids = makeUniqueIds(rows.map(r => String(r.Title || '').trim()));
const list = rows.map((r, i) => ({ id: ids[i], folder: String(r.Folder_Name || '').trim() }));
process.stdout.write(JSON.stringify(list));
