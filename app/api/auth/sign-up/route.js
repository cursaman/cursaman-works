import { checkRate, db } from '../../../../lib/db'
import { hashPassword, requestBucket, sameOrigin, startSession } from '../../../../lib/auth'

export const runtime = 'nodejs'

export async function POST(request) {
  if (!sameOrigin(request)) return Response.json({ error: '잘못된 요청입니다.' }, { status: 403 })
  try {
    const raw = await request.text()
    if (raw.length > 4096) return Response.json({ error: '입력값이 너무 깁니다.' }, { status: 413 })
    const { username: input, password, phone: inputPhone } = JSON.parse(raw)
    const username = typeof input === 'string' ? input.trim().toLowerCase() : ''
    const phone = typeof inputPhone === 'string' ? inputPhone.replace(/\D/g, '') : ''
    if (!/^[a-z0-9_]{4,24}$/.test(username)) return Response.json({ error: '아이디는 영문 소문자, 숫자, 밑줄로 4~24자여야 합니다.' }, { status: 400 })
    if (typeof password !== 'string' || password.length < 10 || password.length > 128) return Response.json({ error: '비밀번호는 10~128자로 입력해 주세요.' }, { status: 400 })
    if (!/^01\d{8,9}$/.test(phone)) return Response.json({ error: '휴대전화번호를 확인해 주세요.' }, { status: 400 })
    if (!await checkRate(requestBucket(request, 'signup'), 5, 3600)) return Response.json({ error: '잠시 후 다시 시도해 주세요.' }, { status: 429 })
    const rows = await db('cursaman_users?select=id', {
      method: 'POST',
      body: { username, phone, password_hash: await hashPassword(password) },
    })
    await startSession(rows[0].id)
    return Response.json({ ok: true })
  } catch (error) {
    if (error.code === '23505') return Response.json({ error: '이미 사용 중인 아이디입니다.' }, { status: 409 })
    if (error instanceof SyntaxError) return Response.json({ error: '잘못된 입력입니다.' }, { status: 400 })
    console.error('Sign up failed', error)
    return Response.json({ error: '가입을 처리하지 못했습니다.' }, { status: 500 })
  }
}

