# T05. Жизненный цикл заявки и животного

Требования R10, R11, R15–R20. Раздел 6 «Жизненный цикл» — единственный источник правил.
Решения D3, D4, D5. Сценарии С3–С7.

Создай `src/domain/lifecycle.ts`. Все функции чистые: принимают состояние, возвращают новое,
исходное не мутируют. Если действие запрещено таблицей переходов, возвращают **тот же объект** состояния.

- `interface ShelterState { animals: Animal[]; applications: Application[] }`
- `type StaffAction = 'approve' | 'reject' | 'cancelApproval' | 'markAdopted'`
- Таблица переходов заявки — одна константа (объект «статус → разрешённые действия»), из неё же
  `allowedActions(state, applicationId): StaffAction[]` (учитывает условие «животное доступно» для approve).
- `submitApplication(state, animalId, form: ApplicationForm, now: Date, id: string): ShelterState` —
  создаёт заявку `pending`, если животное `available` и `validateApplication` вернула пустой объект.
  Номер телефона сохраняй нормализованным.
- `approve(state, applicationId)`, `reject(state, applicationId)`,
  `cancelApproval(state, applicationId)`, `markAdopted(state, applicationId)` — строго по R15, R17, R18, R19.
- `applyAction(state, applicationId, action: StaffAction)` — вызывает одну из четырёх.

Создай `src/domain/lifecycle.test.ts`, названия тестов дословно:
- `С3. Одобрение отклоняет остальные заявки на животное`
- `С4. На зарезервированное животное заявку подать нельзя`
- `С5. Отмена одобрения возвращает животное в доступные`
- `С6. Забрали переводит животное в пристроено`
- `С7. Запрещённые переходы не меняют статусы` — цикл по строкам таблицы, проверять, что вернулся тот же объект.

Готово, если `npm test` и `npm run build` проходят.
