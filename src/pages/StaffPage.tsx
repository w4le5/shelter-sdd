import { Link } from 'react-router-dom'
import { allowedActions } from '../domain/lifecycle'
import type { StaffAction } from '../domain/lifecycle'
import type { AnimalStatus, ApplicationStatus } from '../domain/types'
import { useShelter } from '../store/ShelterStore'

const ACTION_LABELS: Record<StaffAction, string> = {
  approve: 'Одобрить',
  reject: 'Отклонить',
  cancelApproval: 'Отменить одобрение',
  markAdopted: 'Забрали',
}

const APPLICATION_STATUS_LABELS: Record<ApplicationStatus, string> = {
  pending: 'На рассмотрении',
  approved: 'Одобрена',
  rejected: 'Отклонена',
  cancelled: 'Одобрение отменено',
  completed: 'Завершена',
}

const ANIMAL_STATUS_LABELS: Record<AnimalStatus, string> = {
  available: 'Доступно',
  reserved: 'Зарезервировано',
  adopted: 'Пристроено',
}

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

export default function StaffPage() {
  const { state, staffMode, act } = useShelter()

  if (!staffMode) {
    return (
      <section>
        <h1>Сотрудник</h1>
        <p>Включите режим сотрудника в шапке</p>
      </section>
    )
  }

  const applications = [...state.applications].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  )

  return (
    <section>
      <h1>Сотрудник</h1>
      {applications.length === 0 ? (
        <p>Заявок пока нет</p>
      ) : (
        <table className="staff-table">
          <thead>
            <tr>
              <th scope="col">Животное</th>
              <th scope="col">ФИО</th>
              <th scope="col">Телефон</th>
              <th scope="col">Причина</th>
              <th scope="col">Опыт</th>
              <th scope="col">Дата</th>
              <th scope="col">Статус заявки</th>
              <th scope="col">Статус животного</th>
              <th scope="col">Действия</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((application) => {
              const animal = state.animals.find((a) => a.id === application.animalId)
              const actions = allowedActions(state, application.id)
              return (
                <tr key={application.id}>
                  <td data-label="Животное">
                    {animal ? (
                      <Link to={`/animals/${animal.id}`}>{animal.name}</Link>
                    ) : (
                      'Животное не найдено'
                    )}
                  </td>
                  <td data-label="ФИО">{application.fullName}</td>
                  <td data-label="Телефон">{application.phone}</td>
                  <td data-label="Причина">{application.reason}</td>
                  <td data-label="Опыт">{application.hasExperience ? 'Да' : 'Нет'}</td>
                  <td data-label="Дата">
                    <time dateTime={application.createdAt}>
                      {formatDateTime(application.createdAt)}
                    </time>
                  </td>
                  <td data-label="Статус заявки">
                    <span className={`status-badge status-badge--${application.status}`}>
                      {APPLICATION_STATUS_LABELS[application.status]}
                    </span>
                  </td>
                  <td data-label="Статус животного">
                    {animal ? ANIMAL_STATUS_LABELS[animal.status] : '—'}
                  </td>
                  <td data-label="Действия">
                    <div className="staff-actions">
                      {actions.map((action) => (
                        <button
                          key={action}
                          type="button"
                          onClick={() => act(application.id, action)}
                        >
                          {ACTION_LABELS[action]}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </section>
  )
}
