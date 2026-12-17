export type Species = 'cat' | 'dog' | 'other'
export type Sex = 'male' | 'female'
export type AnimalStatus = 'available' | 'reserved' | 'adopted'
export type AgeGroup = 'under1' | '1to5' | 'over5'
export type ApplicationStatus =
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'cancelled'
  | 'completed'

export interface Animal {
  id: number
  name: string
  species: Species
  ageMonths: number
  sex: Sex
  photo: string
  description: string
  status: AnimalStatus
}

export interface Application {
  id: string
  animalId: number
  fullName: string
  phone: string
  reason: string
  hasExperience: boolean
  createdAt: string // ISO
  status: ApplicationStatus
}

export const SPECIES_LABEL: Record<Species, string> = {
  cat: 'Кошка',
  dog: 'Собака',
  other: 'Другое',
}

export const SEX_LABEL: Record<Sex, string> = {
  male: 'Мальчик',
  female: 'Девочка',
}

export const ANIMAL_STATUS_LABEL: Record<AnimalStatus, string> = {
  available: 'Доступно',
  reserved: 'Зарезервировано',
  adopted: 'Пристроено',
}

export const APPLICATION_STATUS_LABEL: Record<ApplicationStatus, string> = {
  pending: 'На рассмотрении',
  approved: 'Одобрена',
  rejected: 'Отклонена',
  cancelled: 'Одобрение отменено',
  completed: 'Завершена',
}

export const AGE_GROUP_LABEL: Record<AgeGroup, string> = {
  under1: 'До 1 года',
  '1to5': '1–5 лет',
  over5: 'Старше 5 лет',
}
