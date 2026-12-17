import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { validateApplication } from '../domain/form'
import type { ApplicationForm as ApplicationFormValues, FormErrors } from '../domain/form'
import { useShelter } from '../store/ShelterStore'

const INITIAL_VALUES: ApplicationFormValues = {
  fullName: '',
  phone: '',
  reason: '',
  hasExperience: null,
}

export default function ApplicationForm({ animalId }: { animalId: number }) {
  const { submit } = useShelter()
  const [values, setValues] = useState<ApplicationFormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [sent, setSent] = useState(false)
  const [failed, setFailed] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(false)
    setFailed(false)

    const found = validateApplication(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    if (submit(animalId, values)) {
      setValues(INITIAL_VALUES)
      setSent(true)
    } else {
      setFailed(true)
    }
  }

  return (
    <form className="application-form" onSubmit={handleSubmit} noValidate>
      <h2>Заявка «Хочу забрать домой»</h2>

      {sent && (
        <p role="status">
          Заявка отправлена. <Link to="/my">Мои заявки</Link>
        </p>
      )}
      {failed && <p role="alert">Не удалось отправить заявку</p>}

      <div className="form-field">
        <label htmlFor="application-full-name">ФИО</label>
        <input
          id="application-full-name"
          type="text"
          value={values.fullName}
          onChange={(e) => setValues({ ...values, fullName: e.target.value })}
          aria-invalid={errors.fullName ? true : undefined}
          aria-describedby={errors.fullName ? 'application-full-name-error' : undefined}
        />
        {errors.fullName && (
          <p id="application-full-name-error" className="field-error" role="alert">
            {errors.fullName}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="application-phone">Телефон</label>
        <input
          id="application-phone"
          type="tel"
          value={values.phone}
          onChange={(e) => setValues({ ...values, phone: e.target.value })}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? 'application-phone-error' : undefined}
        />
        {errors.phone && (
          <p id="application-phone-error" className="field-error" role="alert">
            {errors.phone}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="application-reason">Почему хотите взять</label>
        <textarea
          id="application-reason"
          rows={5}
          value={values.reason}
          onChange={(e) => setValues({ ...values, reason: e.target.value })}
          aria-invalid={errors.reason ? true : undefined}
          aria-describedby={
            errors.reason ? 'application-reason-count application-reason-error' : 'application-reason-count'
          }
        />
        <p id="application-reason-count" className="field-hint">
          Символов: {values.reason.trim().length}
        </p>
        {errors.reason && (
          <p id="application-reason-error" className="field-error" role="alert">
            {errors.reason}
          </p>
        )}
      </div>

      <fieldset
        className="form-field"
        aria-describedby={errors.hasExperience ? 'application-experience-error' : undefined}
      >
        <legend>Был ли опыт содержания животных</legend>
        <label>
          <input
            type="radio"
            name="hasExperience"
            checked={values.hasExperience === true}
            onChange={() => setValues({ ...values, hasExperience: true })}
          />{' '}
          Да
        </label>
        <label>
          <input
            type="radio"
            name="hasExperience"
            checked={values.hasExperience === false}
            onChange={() => setValues({ ...values, hasExperience: false })}
          />{' '}
          Нет
        </label>
        {errors.hasExperience && (
          <p id="application-experience-error" className="field-error" role="alert">
            {errors.hasExperience}
          </p>
        )}
      </fieldset>

      <button type="submit">Отправить заявку</button>
    </form>
  )
}
