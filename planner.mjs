import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export function plan({ capacity, tasks }) {
  if (!Number.isSafeInteger(capacity) || capacity < 1 || !Array.isArray(tasks))
    throw new Error('Нужны положительный дневной лимит и список задач');
  let used = 0;
  let day = 1;
  const rows = [];
  for (const { title, minutes } of tasks) {
    if (typeof title !== 'string' || !title.trim() || !Number.isSafeInteger(minutes) || minutes < 1)
      throw new Error('Проверьте название и длительность задачи');
    let left = minutes;
    while (left > 0) {
      const chunk = Math.min(left, capacity - used);
      rows.push({ day, title, minutes: chunk });
      used += chunk;
      left -= chunk;
      if (used === capacity) {
        day++;
        used = 0;
      }
    }
  }
  return rows;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const rows = plan(JSON.parse(readFileSync(process.argv[2], 'utf8')));
  console.log('# Учебный план\n');
  for (const row of rows)
    console.log(`- День ${row.day} · ${row.title} · ${row.minutes} мин`);
}
