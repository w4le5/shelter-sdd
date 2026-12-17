import { expect, test } from 'vitest'
import { filterAnimals, getAgeGroup } from './catalog'
import type { AgeGroup, Animal, Species } from './types'

function makeAnimal(
  id: number,
  name: string,
  species: Species,
  ageMonths: number,
): Animal {
  return {
    id,
    name,
    species,
    ageMonths,
    sex: 'male',
    photo: `/photos/${species}.svg`,
    description: 'Тестовое животное.',
    status: 'available',
  }
}

test('С8. Возрастные группы на границах', () => {
  const table: Array<{ ageMonths: number; group: AgeGroup }> = [
    { ageMonths: 11, group: 'under1' },
    { ageMonths: 12, group: '1to5' },
    { ageMonths: 60, group: '1to5' },
    { ageMonths: 61, group: 'over5' },
  ]

  for (const row of table) {
    expect(getAgeGroup(row.ageMonths)).toBe(row.group)
  }
})

test('С9. Фильтры по виду и возрасту вместе', () => {
  const catalog: Animal[] = [
    makeAnimal(1, 'Кошка 6 мес', 'cat', 6),
    makeAnimal(2, 'Кошка 36 мес', 'cat', 36),
    makeAnimal(3, 'Собака 6 мес', 'dog', 6),
  ]

  const catsUnderOne = filterAnimals(catalog, {
    species: 'cat',
    ageGroup: 'under1',
  })
  expect(catsUnderOne).toHaveLength(1)
  expect(catsUnderOne[0].id).toBe(1)

  const otherOverFive = filterAnimals(catalog, {
    species: 'other',
    ageGroup: 'over5',
  })
  expect(otherOverFive).toHaveLength(0)
})
