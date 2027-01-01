import { notFound, redirect } from 'next/navigation'
import { currentUser, isAdmin } from '../../lib/auth'

export const dynamic = 'force-dynamic'
export const metadata = { title: '회원관리 | cursamanworks', robots: { index: false, follow: false } }

export default async function AdminLayout({ children }) {
  const user = await currentUser()
  if (!user) redirect('/login')
  if (!isAdmin(user)) notFound()
  return children
}
