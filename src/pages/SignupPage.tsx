import { signup } from '../api/auth'
import AuthCard from '../components/AuthCard'
import AuthLayout from '../components/AuthLayout'
import TextField from '../components/TextField'
import { isEmail, useAuthForm } from '../hooks/useAuthForm'

const MIN_PASSWORD_LENGTH = 8
// The server's hashing ignores anything past this.
const MAX_PASSWORD_BYTES = 72
const MAX_NAME_LENGTH = 100

// People often type spaces or brackets; the server accepts digits only.
const cleanPhone = (value: string) => value.replace(/[\s().-]/g, '')

const passwordError = (password: string) => {
  if (password.length < MIN_PASSWORD_LENGTH) return `Use at least ${MIN_PASSWORD_LENGTH} characters.`
  if (new TextEncoder().encode(password).length > MAX_PASSWORD_BYTES) return 'Use a shorter password.'
  return undefined
}

export default function SignupPage() {
  const { field, handleSubmit, formError, success, pending } = useAuthForm(
    { name: '', email: '', phone: '', password: '', confirmPassword: '' },
    ({ name, email, phone, password, confirmPassword }) => ({
      name: !name.trim()
        ? 'Enter your name.'
        : name.trim().length > MAX_NAME_LENGTH
          ? `Use ${MAX_NAME_LENGTH} characters or fewer.`
          : undefined,
      email: isEmail(email) ? undefined : 'Enter your email address, like name@example.com.',
      phone: /^\+?[0-9]{7,15}$/.test(cleanPhone(phone))
        ? undefined
        : 'Enter your phone number, 7 to 15 digits.',
      password: passwordError(password),
      confirmPassword: confirmPassword && confirmPassword === password ? undefined : 'Enter the same password again.',
    }),
    async ({ name, email, phone, password }) => {
      await signup({ name: name.trim(), email: email.trim(), phone: cleanPhone(phone), password })
      return `Check your email at ${email.trim()}. Open the link we sent to finish creating your account.`
    },
  )

  return (
    <AuthLayout
      pageTitle="Create account"
      heading="Join Test todo list"
      intro="Create an account to learn, manage and connect in one calm place."
    >
      <AuthCard
        title="Create your account"
        submitLabel="Create account"
        pendingLabel="Creating account…"
        pending={pending}
        formError={formError}
        success={success}
        onSubmit={handleSubmit}
        prompt="Already have an account?"
        linkTo="/login"
        linkLabel="Sign in"
      >
        <TextField label="Name" type="text" autoComplete="name" {...field('name')} />
        <TextField label="Email" type="email" autoComplete="email" {...field('email')} />
        <TextField label="Phone number" type="tel" autoComplete="tel" {...field('phone')} />
        <TextField
          label="Password"
          type="password"
          autoComplete="new-password"
          hint={`Use at least ${MIN_PASSWORD_LENGTH} characters.`}
          {...field('password')}
        />
        <TextField label="Confirm password" type="password" autoComplete="new-password" {...field('confirmPassword')} />
      </AuthCard>
    </AuthLayout>
  )
}
