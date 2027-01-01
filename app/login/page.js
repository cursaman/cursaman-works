import AuthForm from '../auth-form'

export const metadata = { title: '로그인 | cursamanworks', robots: { index: false, follow: false } }

export default function Login() { return <AuthForm mode="login" /> }
