import { normalizePhone, validateApplication } from './form'
import type { ApplicationForm } from './form'
import type { Animal, AnimalStatus, Application, ApplicationStatus } from './types'

export interface ShelterState {
  animals: Animal[]
  applications: Application[]
}

export type StaffAction = 'approve' | 'reject' | 'cancelApproval' | 'markAdopted'

/** Таблица переходов заявки: статус → действия сотрудника, разрешённые в этом статусе. */
export const APPLICATION_TRANSITIONS: Record<ApplicationStatus, StaffAction[]> = {
  pending: ['approve', 'reject'],
  approved: ['cancelApproval', 'markAdopted'],
  rejected: [],
  cancelled: [],
  completed: [],
}

function findApplication(state: ShelterState, applicationId: string): Application | undefined {
  return state.applications.find((a) => a.id === applicationId)
}

function findAnimal(state: ShelterState, animalId: number): Animal | undefined {
  return state.animals.find((a) => a.id === animalId)
}

function actionsFor(state: ShelterState, application: Application): StaffAction[] {
  const animal = findAnimal(state, application.animalId)
  return APPLICATION_TRANSITIONS[application.status].filter(
    (action) => action !== 'approve' || animal?.status === 'available',
  )
}

export function allowedActions(state: ShelterState, applicationId: string): StaffAction[] {
  const application = findApplication(state, applicationId)
  if (!application) return []
  return actionsFor(state, application)
}

function setAnimalStatus(animals: Animal[], animalId: number, status: AnimalStatus): Animal[] {
  return animals.map((a) => (a.id === animalId ? { ...a, status } : a))
}

export function submitApplication(
  state: ShelterState,
  animalId: number,
  form: ApplicationForm,
  now: Date,
  id: string,
): ShelterState {
  const animal = findAnimal(state, animalId)
  if (!animal || animal.status !== 'available') return state
  if (Object.keys(validateApplication(form)).length > 0) return state

  const phone = normalizePhone(form.phone)
  if (phone === null) return state

  const application: Application = {
    id,
    animalId,
    fullName: form.fullName,
    phone,
    reason: form.reason,
    hasExperience: form.hasExperience === true,
    createdAt: now.toISOString(),
    status: 'pending',
  }
  return { ...state, applications: [...state.applications, application] }
}

export function approve(state: ShelterState, applicationId: string): ShelterState {
  const target = findApplication(state, applicationId)
  if (!target || !actionsFor(state, target).includes('approve')) return state

  const applications = state.applications.map((a): Application => {
    if (a.id === target.id) return { ...a, status: 'approved' }
    if (a.animalId === target.animalId && a.status === 'pending') {
      return { ...a, status: 'rejected' }
    }
    return a
  })
  return {
    animals: setAnimalStatus(state.animals, target.animalId, 'reserved'),
    applications,
  }
}

export function reject(state: ShelterState, applicationId: string): ShelterState {
  const target = findApplication(state, applicationId)
  if (!target || !actionsFor(state, target).includes('reject')) return state

  return {
    ...state,
    applications: state.applications.map((a): Application =>
      a.id === target.id ? { ...a, status: 'rejected' } : a,
    ),
  }
}

export function cancelApproval(state: ShelterState, applicationId: string): ShelterState {
  const target = findApplication(state, applicationId)
  if (!target || !actionsFor(state, target).includes('cancelApproval')) return state

  return {
    animals: setAnimalStatus(state.animals, target.animalId, 'available'),
    applications: state.applications.map((a): Application =>
      a.id === target.id ? { ...a, status: 'cancelled' } : a,
    ),
  }
}

export function markAdopted(state: ShelterState, applicationId: string): ShelterState {
  const target = findApplication(state, applicationId)
  if (!target || !actionsFor(state, target).includes('markAdopted')) return state

  return {
    animals: setAnimalStatus(state.animals, target.animalId, 'adopted'),
    applications: state.applications.map((a): Application =>
      a.id === target.id ? { ...a, status: 'completed' } : a,
    ),
  }
}

export function applyAction(
  state: ShelterState,
  applicationId: string,
  action: StaffAction,
): ShelterState {
  switch (action) {
    case 'approve':
      return approve(state, applicationId)
    case 'reject':
      return reject(state, applicationId)
    case 'cancelApproval':
      return cancelApproval(state, applicationId)
    case 'markAdopted':
      return markAdopted(state, applicationId)
  }
}
