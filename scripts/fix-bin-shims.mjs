// На Windows npm создаёт .cmd-обёртки в node_modules/.bin со строкой `SET dp0=%~dp0`.
// Если путь к проекту содержит `&` (например, `B&T studio Art`), cmd.exe воспринимает
// его как разделитель команд, и `npm run dev/build/lint` падает с ошибкой вида
// `'T' is not recognized as an internal or external command`.
// Заключаем значение в кавычки: `SET "dp0=%~dp0"`.
//
// Скрипт идемпотентен и безопасен на Linux/macOS: там файлов *.cmd нет, и он ничего не делает.

import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const binDir = path.join(process.cwd(), "node_modules", ".bin");

async function main() {
  let entries;
  try {
    entries = await readdir(binDir);
  } catch {
    return; // node_modules ещё не установлен или .bin отсутствует
  }

  let fixed = 0;
  for (const name of entries) {
    if (!name.toLowerCase().endsWith(".cmd")) continue;
    const file = path.join(binDir, name);
    const source = await readFile(file, "utf8");
    if (!source.includes("SET dp0=%~dp0")) continue;

    const patched = source.replace(/^SET dp0=%~dp0(\r?)$/gm, 'SET "dp0=%~dp0"$1');
    if (patched !== source) {
      await writeFile(file, patched, "utf8");
      fixed++;
    }
  }

  if (fixed > 0) {
    console.log(`fix-bin-shims: исправлено .cmd-обёрток — ${fixed}`);
  }
}

main().catch((error) => {
  // Не валим установку из-за вспомогательного скрипта
  console.warn("fix-bin-shims: пропущено —", error instanceof Error ? error.message : error);
});
