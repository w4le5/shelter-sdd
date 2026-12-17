import { Link } from 'react-router-dom'
import { formatAge } from '../domain/catalog'
import { ANIMAL_STATUS_LABEL, SEX_LABEL, SPECIES_LABEL } from '../domain/types'
import type { Animal } from '../domain/types'

export default function AnimalCard({ animal }: { animal: Animal }) {
  return (
    <Link to={`/animals/${animal.id}`} className="animal-card">
      <img src={animal.photo} alt={animal.name} className="animal-card-photo" />
      <div className="animal-card-body">
        <h2 className="animal-card-name">{animal.name}</h2>
        <p>{SPECIES_LABEL[animal.species]}</p>
        <p>{formatAge(animal.ageMonths)}</p>
        <p>{SEX_LABEL[animal.sex]}</p>
        <p className={`animal-status animal-status-${animal.status}`}>
          {ANIMAL_STATUS_LABEL[animal.status]}
        </p>
      </div>
    </Link>
  )
}
