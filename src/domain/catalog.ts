import type { AgeGroup, Animal, Species } from './types'

export interface CatalogFilter {
  species: Species | null
  ageGroup: AgeGroup | null
}

export function getAgeGroup(ageMonths: number): AgeGroup {
  if (ageMonths < 12) return 'under1'
  if (ageMonths <= 60) return '1to5'
  return 'over5'
}

function pluralYears(years: number): string {
  const lastTwo = years % 100
  const last = years % 10
  if (lastTwo >= 11 && lastTwo <= 14) return 'лет'
  if (last === 1) return 'год'
  if (last >= 2 && last <= 4) return 'года'
  return 'лет'
}

export function formatAge(ageMonths: number): string {
  if (ageMonths < 12) return `${ageMonths} мес.`
  const years = Math.floor(ageMonths / 12)
  return `${years} ${pluralYears(years)}`
}

export function filterAnimals(
  animals: Animal[],
  filter: CatalogFilter,
): Animal[] {
  return animals.filter(
    (animal) =>
      (filter.species === null || animal.species === filter.species) &&
      (filter.ageGroup === null ||
        getAgeGroup(animal.ageMonths) === filter.ageGroup),
  )
}
