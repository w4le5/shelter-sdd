# T03. Возрастные группы и фильтры

Требования R3, R4, R5, решения D2, D11. Сценарии С8, С9 в specs/spec.md.

Создай `src/domain/catalog.ts`:
- `getAgeGroup(ageMonths: number): AgeGroup` — границы строго по R4.
- `formatAge(ageMonths: number): string` — по решению D11 («8 мес.», «1 год», «2 года», «5 лет»; склонение по-русски).
- `interface CatalogFilter { species: Species | null; ageGroup: AgeGroup | null }` (`null` — «все»).
- `filterAnimals(animals: Animal[], filter: CatalogFilter): Animal[]`.

Создай `src/domain/catalog.test.ts` с двумя тестами, названия дословно:
- `С8. Возрастные группы на границах` — цикл по строкам таблицы сценария.
- `С9. Фильтры по виду и возрасту вместе` — данные из «Дано» сценария, обе проверки.

Готово, если `npm test` и `npm run build` проходят.
