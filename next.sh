#!/usr/bin/env bash
# Берёт первую неотмеченную задачу из specs/tasks.md, отдаёт её агенту,
# проверяет тесты и сборку, после приёмки отмечает задачу и заводит строку в JOURNAL.md.
set -u
cd "$(dirname "$0")"

line=$(grep -m1 -E '^- \[ \] \*\*T[0-9]+\*\*' specs/tasks.md) || {
  echo "Все задачи из specs/tasks.md выполнены."; exit 0; }
id=$(sed -E 's/.*\*\*(T[0-9]+)\*\*.*/\1/' <<<"$line")
task=$(ls tasks/"$id"-*.md 2>/dev/null | head -1)
[ -n "$task" ] || { echo "Нет файла tasks/$id-*.md"; exit 1; }

echo "=================== $id: $task"
cat "$task"
echo "==================="
read -rp "Начинаем $id? [y/N] " a; [ "$a" = y ] || exit 0

manual=0
grep -q 'вручную' <<<"$line" && manual=1

if [ $manual = 1 ]; then
  echo ">>> Ручная задача: выполни команды выше в другом терминале и вернись сюда."
  read -rp "Сделано? [y/N] " a; [ "$a" = y ] || exit 0
else
  echo ">>> В Aider напиши:  Выполни задачу из $task"
  echo ">>> Дождись строки 'Commit ...', потом /exit"
  aider --read AGENTS.md --read specs/spec.md --read "$task"
fi

echo "=================== Проверка"
ok=1
npm test -- --passWithNoTests || ok=0
if npm run build >/tmp/next-build.log 2>&1; then echo "build: ок"
else echo "build: ОШИБКА"; tail -20 /tmp/next-build.log; ok=0; fi
echo; git log --oneline -5; echo; git show --stat HEAD | tail -15; echo
if [ $ok = 1 ]; then echo "ТЕСТЫ И СБОРКА ОК"; else echo "ЕСТЬ ОШИБКИ — см. tasks/_fix.md"; fi

read -rp "Задача $id принята? [y/N] " a
if [ "$a" = y ]; then
  sed -i "s/^- \[ \] \*\*$id\*\*/- [x] **$id**/" specs/tasks.md
  if [ $manual = 0 ]; then
    n=$(( $(grep -cE '^\| [0-9]+ \|' JOURNAL.md) + 1 ))
    echo "| $n | $(date '+%d.%m %H:%M') | $id | TODO | TODO | TODO | TODO |" >> JOURNAL.md
  fi
  git add -A && git commit -qm "$id принята" && echo "Отмечено и закоммичено."
  [ $manual = 0 ] && echo "Заполни TODO в последней строке JOURNAL.md и закоммить: git commit -am \"JOURNAL: $id\""
else
  echo "Не принята. Почини через aider по tasks/_fix.md и снова ./next.sh — он предложит ту же задачу."
fi
