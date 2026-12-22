import { signup } from '../api/auth'
import AuthCard from '../components/AuthCard'
import AuthLayout from '../components/AuthLayout'
import TextField from '../components/TextField'
import { isEmail, useAuthForm } from '../hooks/useAuthForm'

const MIN_PASSWORD_LENGTH = 8

export default function SignupPage() {
  const { field, handleSubmit, formError, success, pending } = useAuthForm(
    { name: '', email: '', password: '', confirmPassword: '' },
    ({ name, email, password, confirmPassword }) => ({
      name: name.trim() ? undefined : 'Enter your name.',
      email: isEmail(email) ? undefined : 'Enter your email address, like name@example.com.',
      password:
        password.length >= MIN_PASSWORD_LENGTH
          ? undefined
          : `Use at least ${MIN_PASSWORD_LENGTH} characters.`,
      confirmPassword: confirmPassword && confirmPassword === password ? undefined : 'Enter the same password again.',
    }),
    async ({ name, email, password }) => {
      const { user } = await signup({ name: name.trim(), email: email.trim(), password })
      return `Account created for ${user.name}.`
    },
  )

  return (
    <AuthLayout
      pageTitle="Create account"
      heading="Join The Hub"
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
