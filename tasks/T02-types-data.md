# T02. Типы предметной области и данные

Прочитай словарь (раздел 3) и требования R1, R2 в specs/spec.md.

1. Создай `src/domain/types.ts`:
   - `Species = 'cat' | 'dog' | 'other'`, `Sex = 'male' | 'female'`
   - `AnimalStatus = 'available' | 'reserved' | 'adopted'`
   - `AgeGroup = 'under1' | '1to5' | 'over5'`
   - `ApplicationStatus = 'pending' | 'approved' | 'rejected' | 'cancelled' | 'completed'`
   - `interface Animal { id: number; name: string; species: Species; ageMonths: number; sex: Sex; photo: string; description: string; status: AnimalStatus }`
   - `interface Application { id: string; animalId: number; fullName: string; phone: string; reason: string; hasExperience: boolean; createdAt: string /* ISO */; status: ApplicationStatus }`
   - русские подписи: `SPECIES_LABEL`, `SEX_LABEL`, `ANIMAL_STATUS_LABEL`, `APPLICATION_STATUS_LABEL`, `AGE_GROUP_LABEL` (тексты — из словаря спеки).
2. Создай `src/data/animals.json`: 14 животных, все со статусом `available`. Нужны все три вида
   (минимум 2 «другое»: кролик, морская свинка и т. п.) и все три возрастные группы,
   в том числе граничные возрасты 11, 12, 60 и 61 месяц. Описание — 1–2 предложения.
3. Фото: три SVG-заглушки `public/photos/cat.svg`, `dog.svg`, `other.svg` (простая фигура и подпись),
   поле `photo` — путь вида `/photos/cat.svg`.
4. `src/data/animals.ts`: экспорт `initialAnimals: Animal[]` из JSON с проверкой типа.
   Если TypeScript ругается на импорт JSON, добавь `"resolveJsonModule": true` в `tsconfig.app.json`.

Готово, если `npm run build` проходит. Ничего кроме перечисленного не создавай.
