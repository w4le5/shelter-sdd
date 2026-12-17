import { Link, useParams } from 'react-router-dom'
import ApplicationForm from '../components/ApplicationForm'
import { formatAge } from '../domain/catalog'
import type { AnimalStatus, Sex, Species } from '../domain/types'
import { useShelter } from '../store/ShelterStore'
import NotFoundPage from './NotFoundPage'

const SPECIES_LABELS: Record<Species, string> = {
  cat: 'Кошка',
  dog: 'Собака',
  other: 'Другое',
}

const SEX_LABELS: Record<Sex, string> = {
  male: 'Самец',
  female: 'Самка',
}

const STATUS_LABELS: Record<AnimalStatus, string> = {
  available: 'Доступно',
  reserved: 'Зарезервировано',
  adopted: 'Пристроено',
}

export default function AnimalPage() {
  const { id } = useParams()
  const { state } = useShelter()

  const animal = state.animals.find((a) => a.id === Number(id))
  if (!animal) return <NotFoundPage />

  return (
    <section className="animal-page">
      <p>
        <Link to="/">← В каталог</Link>
      </p>

      <h1>{animal.name}</h1>
      <img src={animal.photo} alt={`Фото: ${animal.name}`} className="animal-photo" />

      <dl className="animal-details">
        <dt>Вид</dt>
        <dd>{SPECIES_LABELS[animal.species]}</dd>
        <dt>Возраст</dt>
        <dd>{formatAge(animal.ageMonths)}</dd>
        <dt>Пол</dt>
        <dd>{SEX_LABELS[animal.sex]}</dd>
        <dt>Статус</dt>
        <dd>{STATUS_LABELS[animal.status]}</dd>
      </dl>

      <p>{animal.description}</p>

      {animal.status === 'available' && <ApplicationForm key={animal.id} animalId={animal.id} />}
      {animal.status === 'reserved' && <p>Животное зарезервировано</p>}
      {animal.status === 'adopted' && <p>Животное уже нашло дом</p>}
    </section>
  )
}
