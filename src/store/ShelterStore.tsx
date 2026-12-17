import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { initialAnimals } from '../data/animals'
import type { ApplicationForm } from '../domain/form'
import { applyAction, submitApplication } from '../domain/lifecycle'
import type { ShelterState, StaffAction } from '../domain/lifecycle'
import type { Animal, Application } from '../domain/types'

const STORAGE_KEY = 'shelter-state-v1'

interface StoredData {
  state: ShelterState
  staffMode: boolean
}

interface ShelterContextValue {
  state: ShelterState
  staffMode: boolean
  setStaffMode: (on: boolean) => void
  submit: (animalId: number, form: ApplicationForm) => boolean
  act: (applicationId: string, action: StaffAction) => void
}

const SPECIES = ['cat', 'dog', 'other']
const SEXES = ['male', 'female']
const ANIMAL_STATUSES = ['available', 'reserved', 'adopted']
const APPLICATION_STATUSES = ['pending', 'approved', 'rejected', 'cancelled', 'completed']

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isAnimal(value: unknown): value is Animal {
  return (
    isRecord(value) &&
    typeof value.id === 'number' &&
    typeof value.name === 'string' &&
    typeof value.species === 'string' &&
    SPECIES.includes(value.species) &&
    typeof value.ageMonths === 'number' &&
    typeof value.sex === 'string' &&
    SEXES.includes(value.sex) &&
    typeof value.photo === 'string' &&
    typeof value.description === 'string' &&
    typeof value.status === 'string' &&
    ANIMAL_STATUSES.includes(value.status)
  )
}

function isApplication(value: unknown): value is Application {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.animalId === 'number' &&
    typeof value.fullName === 'string' &&
    typeof value.phone === 'string' &&
    typeof value.reason === 'string' &&
    typeof value.hasExperience === 'boolean' &&
    typeof value.createdAt === 'string' &&
    typeof value.status === 'string' &&
    APPLICATION_STATUSES.includes(value.status)
  )
}

function createInitialData(): StoredData {
  return {
    state: { animals: initialAnimals, applications: [] },
    staffMode: false,
  }
}

function loadData(): StoredData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return createInitialData()

    const parsed: unknown = JSON.parse(raw)
    if (
      isRecord(parsed) &&
      typeof parsed.staffMode === 'boolean' &&
      Array.isArray(parsed.animals) &&
      Array.isArray(parsed.applications) &&
      parsed.animals.every(isAnimal) &&
      parsed.applications.every(isApplication)
    ) {
      return {
        state: { animals: parsed.animals, applications: parsed.applications },
        staffMode: parsed.staffMode,
      }
    }
  } catch {
    // Мусор в хранилище или недоступный localStorage — начинаем с начального состояния.
  }
  return createInitialData()
}

function saveData(data: StoredData): void {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        animals: data.state.animals,
        applications: data.state.applications,
        staffMode: data.staffMode,
      }),
    )
  } catch {
    // Не удалось сохранить (хранилище переполнено или недоступно) — работаем без сохранения.
  }
}

const ShelterContext = createContext<ShelterContextValue | null>(null)

export function ShelterProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<StoredData>(loadData)
  const dataRef = useRef<StoredData>(data)

  const commit = useCallback((next: StoredData) => {
    dataRef.current = next
    setData(next)
  }, [])

  useEffect(() => {
    saveData(data)
  }, [data])

  const setStaffMode = useCallback(
    (on: boolean) => {
      commit({ ...dataRef.current, staffMode: on })
    },
    [commit],
  )

  const submit = useCallback(
    (animalId: number, form: ApplicationForm): boolean => {
      const current = dataRef.current
      const next = submitApplication(
        current.state,
        animalId,
        form,
        new Date(),
        crypto.randomUUID(),
      )
      if (next === current.state) return false
      commit({ ...current, state: next })
      return true
    },
    [commit],
  )

  const act = useCallback(
    (applicationId: string, action: StaffAction) => {
      const current = dataRef.current
      const next = applyAction(current.state, applicationId, action)
      if (next === current.state) return
      commit({ ...current, state: next })
    },
    [commit],
  )

  const value = useMemo<ShelterContextValue>(
    () => ({ state: data.state, staffMode: data.staffMode, setStaffMode, submit, act }),
    [data, setStaffMode, submit, act],
  )

  return <ShelterContext.Provider value={value}>{children}</ShelterContext.Provider>
}

export function useShelter(): ShelterContextValue {
  const context = useContext(ShelterContext)
  if (context === null) {
    throw new Error('useShelter нужно вызывать внутри ShelterProvider')
  }
  return context
}
