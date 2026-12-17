import { expect, test } from 'vitest'
import { normalizePhone, validateApplication } from './form'
import type { ApplicationForm } from './form'

const validForm: ApplicationForm = {
  fullName: 'Иванов Иван Иванович',
  phone: '+7 701 123-45-67',
  reason: 'а'.repeat(30),
  hasExperience: true,
}

test('С1. Проверка длины причины', () => {
  const rows: { reason: string; accepted: boolean }[] = [
    { reason: 'а'.repeat(29), accepted: false },
    { reason: 'а'.repeat(30), accepted: true },
    { reason: 'а'.repeat(31), accepted: true },
    { reason: '  ' + 'а'.repeat(28) + '  ', accepted: false },
    { reason: '', accepted: false },
  ]

  for (const row of rows) {
    const errors = validateApplication({ ...validForm, reason: row.reason })
    if (row.accepted) {
      expect(errors).toEqual({})
    } else {
      expect(errors.reason).toBe('Напишите не меньше 30 символов')
    }
  }
})

test('С2. Проверка телефона', () => {
  const rows: { phone: string; accepted: boolean }[] = [
    { phone: '+7 701 123-45-67', accepted: true },
    { phone: '87011234567', accepted: true },
    { phone: '7011234567', accepted: false },
    { phone: '97011234567', accepted: false },
    { phone: '+7 701 123-45-6a', accepted: false },
  ]

  for (const row of rows) {
    const errors = validateApplication({ ...validForm, phone: row.phone })
    if (row.accepted) {
      expect(errors).toEqual({})
      expect(normalizePhone(row.phone)).toMatch(/^[78]\d{10}$/)
    } else {
      expect(errors.phone).toBe('Телефон: 11 цифр, начиная с 7 или 8')
      expect(normalizePhone(row.phone)).toBeNull()
    }
  }
})
