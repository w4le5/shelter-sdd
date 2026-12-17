import { useState } from 'react'
import AnimalCard from '../components/AnimalCard'
import { filterAnimals } from '../domain/catalog'
import { AGE_GROUP_LABEL, SPECIES_LABEL } from '../domain/types'
import type { AgeGroup, Species } from '../domain/types'
import { useShelter } from '../store/ShelterStore'

const SPECIES_ORDER: Species[] = ['cat', 'dog', 'other']
const AGE_GROUP_ORDER: AgeGroup[] = ['under1', '1to5', 'over5']

function parseSpecies(value: string): Species | null {
  return SPECIES_ORDER.find((s) => s === value) ?? null
}

function parseAgeGroup(value: string): AgeGroup | null {
  return AGE_GROUP_ORDER.find((g) => g === value) ?? null
}

export default function CatalogPage() {
  const { state } = useShelter()
  const [species, setSpecies] = useState<Species | null>(null)
  const [ageGroup, setAgeGroup] = useState<AgeGroup | null>(null)

  const animals = filterAnimals(state.animals, { species, ageGroup })

  function resetFilters() {
    setSpecies(null)
    setAgeGroup(null)
  }

  return (
    <section>
      <h1>Каталог</h1>

      <div className="catalog-filters">
        <label>
          Вид
          <select
            value={species ?? ''}
            onChange={(e) => setSpecies(parseSpecies(e.target.value))}
          >
            <option value="">Все виды</option>
            {SPECIES_ORDER.map((s) => (
              <option key={s} value={s}>
                {SPECIES_LABEL[s]}
              </option>
            ))}
          </select>
        </label>

        <label>
          Возраст
          <select
            value={ageGroup ?? ''}
            onChange={(e) => setAgeGroup(parseAgeGroup(e.target.value))}
          >
            <option value="">Любой возраст</option>
            {AGE_GROUP_ORDER.map((g) => (
              <option key={g} value={g}>
                {AGE_GROUP_LABEL[g]}
              </option>
            ))}
          </select>
        </label>
      </div>

      {animals.length === 0 ? (
        <div className="catalog-empty">
          <p>Никого не нашли</p>
          <button type="button" onClick={resetFilters}>
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <div className="animal-grid">
          {animals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>
      )}
    </section>
  )
}
