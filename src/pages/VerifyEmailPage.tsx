import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { Link as RouterLink, useSearchParams } from 'react-router-dom'
import { verifyEmail } from '../api/auth'
import AuthCard from '../components/AuthCard'
import AuthLayout from '../components/AuthLayout'
import { useAuthForm } from '../hooks/useAuthForm'

export default function VerifyEmailPage() {
  const [params] = useSearchParams()
  const token = params.get('token')
  // The token works once, so it is sent only on a click, never on page load.
  const { handleSubmit, formError, success, pending } = useAuthForm(
    {},
    () => ({}),
    async () => {
      await verifyEmail(token ?? '')
      return 'Your email is confirmed. You can sign in now.'
    },
  )

  const signInLink = (
    // Takes focus from the button it replaces.
    <Button component={RouterLink} to="/login" ref={(link: HTMLAnchorElement | null) => link?.focus()}>
      Go to sign in
    </Button>
  )

  return (
    <AuthLayout
      pageTitle="Confirm email"
      heading="One last step"
      intro="Confirm your email to finish creating your account."
    >
      <AuthCard
        title="Confirm your email"
        submitLabel="Confirm my email"
        pendingLabel="Confirming…"
        pending={pending}
        formError={formError}
        success={success}
        onSubmit={handleSubmit}
        action={success ? signInLink : token ? undefined : null}
        prompt="Link not working?"
        linkTo="/signup"
        linkLabel="Sign up again"
      >
        {!token && <Typography>This link is incomplete. Open the link from your email again.</Typography>}
      </AuthCard>
    </AuthLayout>
  )
}
