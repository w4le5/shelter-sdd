# T06. Хранилище состояния

Требования R13, R21. Новые пакеты не ставить.

Создай `src/store/ShelterStore.tsx`:
- React-контекст с `ShelterState` (из `domain/lifecycle.ts`) и `staffMode: boolean`.
- Начальное состояние: животные из `initialAnimals`, заявок нет, `staffMode = false`.
- Сохранение всего состояния в localStorage под ключом `shelter-state-v1` при каждом изменении
  и загрузка при старте. Если в хранилище мусор — молча начать с начального состояния.
- Хук `useShelter()` возвращает: `state`, `staffMode`, `setStaffMode(on: boolean)`,
  `submit(animalId, form): boolean` (true — заявка создана; id через `crypto.randomUUID()`, время — `new Date()`),
  `act(applicationId, action: StaffAction)`.
  Изменения статусов — только через функции `domain/lifecycle.ts`.
- Оберни приложение провайдером в `src/main.tsx`.

UI пока не трогай. Готово, если `npm test` и `npm run build` проходят.
