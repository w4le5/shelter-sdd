import { Link } from 'react-router-dom'
import { APPLICATION_STATUS_LABEL } from '../domain/types'
import { useShelter } from '../store/ShelterStore'

function pad(value: number): string {
  return String(value).padStart(2, '0')
}

function formatDateTime(iso: string): string {
  const date = new Date(iso)
  const day = pad(date.getDate())
  const month = pad(date.getMonth() + 1)
  const hours = pad(date.getHours())
  const minutes = pad(date.getMinutes())
  return `${day}.${month}.${date.getFullYear()} ${hours}:${minutes}`
}

export default function MyApplicationsPage() {
  const { state } = useShelter()

  const applications = [...state.applications].sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
  )

  if (applications.length === 0) {
    return (
      <section>
        <h1>Мои заявки</h1>
        <p>Вы ещё не подавали заявок</p>
        <p>
          <Link to="/">В каталог</Link>
        </p>
      </section>
    )
  }

  return (
    <section>
      <h1>Мои заявки</h1>
      <ul className="application-list">
        {applications.map((application) => {
          const animal = state.animals.find((a) => a.id === application.animalId)
          return (
            <li key={application.id} className="application-item">
              <h2 className="application-animal">
                {animal ? (
                  <Link to={`/animals/${animal.id}`}>{animal.name}</Link>
                ) : (
                  'Животное не найдено'
                )}
              </h2>
              <p>
                Подана: <time dateTime={application.createdAt}>{formatDateTime(application.createdAt)}</time>
              </p>
              <p>
                Статус:{' '}
                <span className={`status-badge status-badge--${application.status}`}>
                  {APPLICATION_STATUS_LABEL[application.status]}
                </span>
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
