import AuthForm from '../auth-form'

export const metadata = { title: '회원가입 | 커사맨웍스', robots: { index: false, follow: false } }

export default function Signup() { return <AuthForm mode="signup" /> }

