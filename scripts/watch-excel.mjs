import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';

const EXCEL_PATH = path.resolve(process.cwd(), 'studio_data.xlsx');
let debounceTimer = null;

console.log(`[Watcher] Monitoring ${EXCEL_PATH} for Excel updates...`);

fs.watch(EXCEL_PATH, (eventType) => {
  if (eventType === 'change') {
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      console.log(`[Watcher] studio_data.xlsx changed. Running sync...`);
      exec('node scripts/sync-excel.mjs', (err, stdout, stderr) => {
        if (err) {
          console.error(`[Watcher] Sync failed:`, stderr);
        } else {
          console.log(stdout.trim());
        }
      });
    }, 200);
  }
});
