import Brand from '../brand'
import { redirect } from 'next/navigation'
import { currentUser, isAdmin } from '../../lib/auth'
import SignOutButton from './sign-out-button'
import styles from '../auth.module.css'

export const metadata = { title: '내 계정 | cursamanworks', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function Account() {
  const user = await currentUser()
  if (!user) redirect('/login')
  return <main className={styles.page}><div className={styles.card}>
    <a className={styles.brand} href="/"><Brand/></a>
    <p className={styles.eyebrow}>내 계정</p>
    <h1>안녕하세요, {user.username}님</h1>
    <p className={styles.intro}>회원 정보를 확인할 수 있습니다.</p>
    <p><strong>아이디</strong><br/>{user.username}</p>
    <p><strong>휴대전화번호</strong><br/>{user.phone}</p>
    {isAdmin(user) && <p><a href="/admin">관리자 대시보드</a></p>}
    <SignOutButton />
  </div></main>
}
