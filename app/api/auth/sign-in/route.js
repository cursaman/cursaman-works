import { checkRate, db } from '../../../../lib/db'
import { isAdmin, requestBucket, sameOrigin, startSession, verifyPassword } from '../../../../lib/auth'

export const runtime = 'nodejs'

export async function POST(request) {
  if (!sameOrigin(request)) return Response.json({ error: '잘못된 요청입니다.' }, { status: 403 })
  try {
    const raw = await request.text()
    if (raw.length > 4096) return Response.json({ error: '입력값이 너무 깁니다.' }, { status: 413 })
    const { username: input, password } = JSON.parse(raw)
    const username = typeof input === 'string' ? input.trim().toLowerCase() : ''
    if (!/^[a-z0-9_]{4,24}$/.test(username) || typeof password !== 'string' || password.length > 128) {
      return Response.json({ error: '아이디 또는 비밀번호가 올바르지 않습니다.' }, { status: 401 })
    }
    if (!await checkRate(requestBucket(request, 'signin'), 10, 900)) return Response.json({ error: '로그인 시도가 많습니다. 15분 후 다시 시도해 주세요.' }, { status: 429 })
    const users = await db(`cursaman_users?username=eq.${encodeURIComponent(username)}&select=id,password_hash&limit=1`)
    const user = users[0]
    if (!user || !await verifyPassword(password, user.password_hash)) {
      return Response.json({ error: '아이디 또는 비밀번호가 올바르지 않습니다.' }, { status: 401 })
    }
    await startSession(user.id)
    return Response.json({ ok: true, redirectTo: isAdmin(user) ? '/admin' : '/account' })
  } catch (error) {
    if (error instanceof SyntaxError) return Response.json({ error: '잘못된 입력입니다.' }, { status: 400 })
    console.error('Sign in failed', error)
    return Response.json({ error: '로그인을 처리하지 못했습니다.' }, { status: 500 })
  }
}

