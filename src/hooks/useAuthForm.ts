import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { AuthError } from '../api/auth'

type Errors<T> = Partial<Record<keyof T, string>>

export function useAuthForm<T extends Record<string, string>>(
  initialValues: T,
  validate: (values: T) => Errors<T>,
  submit: (values: T) => Promise<string>,
) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState<Errors<T>>({})
  const [formError, setFormError] = useState('')
  const [success, setSuccess] = useState('')
  const [pending, setPending] = useState(false)
  // A ref updates at once, so rapid repeat clicks cannot send twice.
  const sending = useRef(false)

  const field = (name: keyof T & string) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (event: ChangeEvent<HTMLInputElement>) => {
      setValues((current) => ({ ...current, [name]: event.target.value }))
      setErrors((current) => ({ ...current, [name]: undefined }))
    },
  })

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (sending.current) return

    const form = event.currentTarget
    const found = validate(values)
    setErrors(found)
    setFormError('')
    setSuccess('')

    const firstInvalid = Object.keys(initialValues).find((name) => found[name])
    if (firstInvalid) {
      form.querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    sending.current = true
    setPending(true)
    try {
      setSuccess(await submit(values))
    } catch (error) {
      setFormError(error instanceof AuthError ? error.message : 'Something went wrong. Please try again.')
    } finally {
      sending.current = false
      setPending(false)
    }
  }

  const reset = () => setValues(initialValues)

  return { field, handleSubmit, reset, formError, success, pending }
}

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
