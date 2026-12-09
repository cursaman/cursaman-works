import { currentUser, isAdmin, sameOrigin } from '../../../../../../lib/auth'
import { db } from '../../../../../../lib/db'

export const runtime = 'nodejs'

export async function PATCH(request, { params }) {
  if (!sameOrigin(request)) return Response.json({ error: '잘못된 요청입니다.' }, { status: 403 })
  const user = await currentUser()
  if (!user) return Response.json({ error: '로그인이 필요합니다.' }, { status: 401 })
  if (!isAdmin(user)) return Response.json({ error: '접근 권한이 없습니다.' }, { status: 403 })
  const { id } = await params
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) return Response.json({ error: '회원 ID가 올바르지 않습니다.' }, { status: 400 })
  try {
    const raw = await request.text()
    if (raw.length > 128) return Response.json({ error: '입력값이 너무 깁니다.' }, { status: 413 })
    const { status } = JSON.parse(raw)
    if (!['associate', 'full'].includes(status)) return Response.json({ error: '회원 등급이 올바르지 않습니다.' }, { status: 400 })
    const rows = await db(`cursaman_users?id=eq.${id}&select=id,membership_status`, { method: 'PATCH', body: { membership_status: status } })
    if (!rows.length) return Response.json({ error: '회원을 찾을 수 없습니다.' }, { status: 404 })
    return Response.json({ ok: true, status: rows[0].membership_status })
  } catch (error) {
    if (error instanceof SyntaxError) return Response.json({ error: '잘못된 입력입니다.' }, { status: 400 })
    console.error('Membership update failed', error)
    return Response.json({ error: '등급을 변경하지 못했습니다.' }, { status: 500 })
  }
}

