import { describe, expect, test } from 'vitest'
import type { ApplicationForm } from './form'
import {
  APPLICATION_TRANSITIONS,
  allowedActions,
  applyAction,
  submitApplication,
} from './lifecycle'
import type { ShelterState, StaffAction } from './lifecycle'
import type { Animal, AnimalStatus, Application, ApplicationStatus } from './types'

const NOW = new Date('2026-01-01T10:00:00.000Z')
const ALL_ACTIONS: StaffAction[] = ['approve', 'reject', 'cancelApproval', 'markAdopted']

function makeAnimal(id: number, name: string, status: AnimalStatus): Animal {
  return {
    id,
    name,
    species: 'cat',
    ageMonths: 24,
    sex: 'male',
    photo: '/photos/cat.svg',
    description: 'Тестовое животное',
    status,
  }
}

function makeApplication(
  id: string,
  animalId: number,
  status: ApplicationStatus,
): Application {
  return {
    id,
    animalId,
    fullName: `Заявитель ${id}`,
    phone: '87011234567',
    reason: 'Всегда мечтал о таком питомце, дома есть место',
    hasExperience: true,
    createdAt: NOW.toISOString(),
    status,
  }
}

function makeValidForm(): ApplicationForm {
  return {
    fullName: 'Иван Иванов',
    phone: '+7 701 123-45-67',
    reason: 'Всегда мечтал о таком питомце, дома есть место',
    hasExperience: true,
  }
}

/** Барсик доступен, на него три заявки на рассмотрении: А, Б, В. */
function makeBarsikState(): ShelterState {
  return {
    animals: [makeAnimal(1, 'Барсик', 'available'), makeAnimal(2, 'Мурка', 'available')],
    applications: [
      makeApplication('A', 1, 'pending'),
      makeApplication('B', 1, 'pending'),
      makeApplication('V', 1, 'pending'),
      makeApplication('M', 2, 'pending'),
    ],
  }
}

function statusOf(state: ShelterState, applicationId: string): ApplicationStatus | undefined {
  return state.applications.find((a) => a.id === applicationId)?.status
}

function animalStatusOf(state: ShelterState, animalId: number): AnimalStatus | undefined {
  return state.animals.find((a) => a.id === animalId)?.status
}

describe('lifecycle', () => {
  test('Подача заявки на доступное животное создаёт заявку на рассмотрении', () => {
    const state = makeBarsikState()
    const next = submitApplication(state, 1, makeValidForm(), NOW, 'new')

    expect(next.applications).toHaveLength(state.applications.length + 1)
    const created = next.applications.find((a) => a.id === 'new')
    expect(created?.status).toBe('pending')
    expect(created?.animalId).toBe(1)
    expect(created?.phone).toBe('77011234567')
    expect(created?.createdAt).toBe(NOW.toISOString())
    expect(state.applications).toHaveLength(4)
  })

  test('С3. Одобрение отклоняет остальные заявки на животное', () => {
    const state = makeBarsikState()
    const next = applyAction(state, 'B', 'approve')

    expect(statusOf(next, 'B')).toBe('approved')
    expect(statusOf(next, 'A')).toBe('rejected')
    expect(statusOf(next, 'V')).toBe('rejected')
    expect(animalStatusOf(next, 1)).toBe('reserved')
    // заявки на другое животное не затронуты
    expect(statusOf(next, 'M')).toBe('pending')
    expect(animalStatusOf(next, 2)).toBe('available')

    expect(allowedActions(next, 'A')).not.toContain('approve')
    expect(allowedActions(next, 'V')).not.toContain('approve')
    expect(applyAction(next, 'A', 'approve')).toBe(next)
    expect(applyAction(next, 'V', 'approve')).toBe(next)

    // исходное состояние не мутировано
    expect(statusOf(state, 'B')).toBe('pending')
    expect(animalStatusOf(state, 1)).toBe('available')
  })

  test('С4. На зарезервированное животное заявку подать нельзя', () => {
    const reserved: ShelterState = {
      animals: [makeAnimal(1, 'Барсик', 'reserved')],
      applications: [],
    }
    const next = submitApplication(reserved, 1, makeValidForm(), NOW, 'new')
    expect(next.applications).toHaveLength(0)
    expect(next).toBe(reserved)

    const adopted: ShelterState = {
      animals: [makeAnimal(1, 'Барсик', 'adopted')],
      applications: [],
    }
    expect(submitApplication(adopted, 1, makeValidForm(), NOW, 'new')).toBe(adopted)
  })

  test('С5. Отмена одобрения возвращает животное в доступные', () => {
    const approved = applyAction(makeBarsikState(), 'B', 'approve')
    const next = applyAction(approved, 'B', 'cancelApproval')

    expect(statusOf(next, 'B')).toBe('cancelled')
    expect(animalStatusOf(next, 1)).toBe('available')
    expect(statusOf(next, 'A')).toBe('rejected')
    expect(statusOf(next, 'V')).toBe('rejected')
  })

  test('С6. Забрали переводит животное в пристроено', () => {
    const approved = applyAction(makeBarsikState(), 'B', 'approve')
    const next = applyAction(approved, 'B', 'markAdopted')

    expect(statusOf(next, 'B')).toBe('completed')
    expect(animalStatusOf(next, 1)).toBe('adopted')
  })

  test('С7. Запрещённые переходы не меняют статусы', () => {
    const rows = (Object.entries(APPLICATION_TRANSITIONS) as [ApplicationStatus, StaffAction[]][])
      .flatMap(([status, allowed]) =>
        ALL_ACTIONS.filter((action) => !allowed.includes(action)).map(
          (action) => ({ status, action }),
        ),
      )
    expect(rows.length).toBeGreaterThan(0)

    const animalStatusFor: Record<ApplicationStatus, AnimalStatus> = {
      pending: 'available',
      approved: 'reserved',
      rejected: 'available',
      cancelled: 'available',
      completed: 'adopted',
    }

    for (const { status, action } of rows) {
      const state: ShelterState = {
        animals: [makeAnimal(1, 'Барсик', animalStatusFor[status])],
        applications: [makeApplication('X', 1, status)],
      }
      expect(applyAction(state, 'X', action), `${status} → ${action}`).toBe(state)
    }

    // «на рассмотрении» + «одобрить» при зарезервированном животном (R16)
    const blocked: ShelterState = {
      animals: [makeAnimal(1, 'Барсик', 'reserved')],
      applications: [makeApplication('X', 1, 'pending')],
    }
    expect(allowedActions(blocked, 'X')).toEqual(['reject'])
    expect(applyAction(blocked, 'X', 'approve')).toBe(blocked)
  })
})
