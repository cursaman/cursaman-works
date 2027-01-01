import AuthForm from '../auth-form'

export const metadata = { title: '회원가입 | cursamanworks', robots: { index: false, follow: false } }

export default function Signup() { return <AuthForm mode="signup" /> }
