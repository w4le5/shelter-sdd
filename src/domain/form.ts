export interface ApplicationForm {
  fullName: string
  phone: string
  reason: string
  hasExperience: boolean | null
}

export type FormErrors = Partial<Record<keyof ApplicationForm, string>>

const MIN_REASON_LENGTH = 30

/**
 * Приводит телефон к 11 цифрам (D6): убирает пробелы, дефисы, скобки и «+».
 * Возвращает `null`, если цифр не 11 или первая не 7 и не 8.
 */
export function normalizePhone(raw: string): string | null {
  const cleaned = raw.replace(/[\s\-()+]/g, '')
  return /^[78]\d{10}$/.test(cleaned) ? cleaned : null
}

/** Проверяет форму заявки (R8, R9). Пустой объект — ошибок нет. */
export function validateApplication(form: ApplicationForm): FormErrors {
  const errors: FormErrors = {}

  if (form.fullName.trim() === '') {
    errors.fullName = 'Укажите ФИО'
  }
  if (normalizePhone(form.phone) === null) {
    errors.phone = 'Телефон: 11 цифр, начиная с 7 или 8'
  }
  if (form.reason.trim().length < MIN_REASON_LENGTH) {
    errors.reason = 'Напишите не меньше 30 символов'
  }
  if (form.hasExperience === null) {
    errors.hasExperience = 'Выберите ответ'
  }

  return errors
}
