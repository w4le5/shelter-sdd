# T04. Проверка формы заявки

Требования R8, R9, решения D6, D7. Сценарии С1, С2.

Создай `src/domain/form.ts`:
- `interface ApplicationForm { fullName: string; phone: string; reason: string; hasExperience: boolean | null }`
- `type FormErrors = Partial<Record<keyof ApplicationForm, string>>`
- `normalizePhone(raw: string): string | null` — по D6: убрать пробелы, дефисы, скобки, «+»;
  если остались ровно 11 цифр и первая 7 или 8 — вернуть их, иначе `null`.
- `validateApplication(form: ApplicationForm): FormErrors` — пустой объект, если всё верно.
  Тексты ошибок: причина — «Напишите не меньше 30 символов» (дословно из R8);
  ФИО — «Укажите ФИО»; телефон — «Телефон: 11 цифр, начиная с 7 или 8»; опыт — «Выберите ответ».

Создай `src/domain/form.test.ts`, названия тестов дословно:
- `С1. Проверка длины причины` — все строки таблицы С1.
- `С2. Проверка телефона` — все строки таблицы С2.

Готово, если `npm test` и `npm run build` проходят.
