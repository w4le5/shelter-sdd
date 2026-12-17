# T01. Каркас проекта (вручную, без агента)

Выполни в корне репозитория. Шаблон создаётся во временной папке и копируется без перезаписи,
чтобы не затереть README, .gitignore и документы.

```bash
npm create vite@latest tmp-vite -- --template react-ts --no-interactive
cp -rn tmp-vite/. .
rm -rf tmp-vite
npm i
npm i react-router-dom
npm i -D vitest
npm pkg set scripts.test="vitest run"
npm run build && npm test -- --passWithNoTests
```

Готово, если `npm run dev` открывает стартовую страницу Vite, а `npm run build` проходит.
Потом ответь скрипту `y` — он отметит задачу и закоммитит.
