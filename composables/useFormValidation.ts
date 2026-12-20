import { reactive } from 'vue'

export type ValidationRule<T = string> = (value: T) => string | null

export const validationRules = {
  required:
    (message = 'Bu alan zorunludur.'): ValidationRule =>
    (value: string) =>
      value.trim().length > 0 ? null : message,

  email:
    (message = 'Geçerli bir e-posta adresi girin.'): ValidationRule =>
    (value: string) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? null : message,

  minLength:
    (min: number, message?: string): ValidationRule =>
    (value: string) =>
      value.trim().length >= min ? null : message ?? `En az ${min} karakter girmelisiniz.`,

  phone:
    (message = 'Geçerli bir telefon numarası girin.'): ValidationRule =>
    (value: string) =>
      /^[0-9+\s()-]{10,17}$/.test(value.trim()) ? null : message
}

export function useFormValidation<T extends Record<string, string>>(
  fields: T,
  rules: Partial<Record<keyof T, ValidationRule[]>>
) {
  const errors = reactive<Record<string, string>>({})

  function validateField(field: keyof T): boolean {
    const fieldRules = rules[field] ?? []
    const value = fields[field] ?? ''
    for (const rule of fieldRules) {
      const errorMessage = rule(value)
      if (errorMessage) {
        errors[String(field)] = errorMessage
        return false
      }
    }
    delete errors[String(field)]
    return true
  }

  function validateAll(): boolean {
    let valid = true
    for (const key of Object.keys(rules) as Array<keyof T>) {
      if (!validateField(key)) {
        valid = false
      }
    }
    return valid
  }

  function clearErrors(): void {
    for (const key of Object.keys(errors)) {
      delete errors[key]
    }
  }

  return {
    errors,
    validateField,
    validateAll,
    clearErrors
  }
}
