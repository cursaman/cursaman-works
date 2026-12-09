import { endSession, sameOrigin } from '../../../../lib/auth'

export const runtime = 'nodejs'

export async function POST(request) {
  if (!sameOrigin(request)) return Response.json({ error: '잘못된 요청입니다.' }, { status: 403 })
  try {
    await endSession()
    return Response.json({ ok: true })
  } catch (error) {
    console.error('Sign out failed', error)
    return Response.json({ error: '로그아웃을 처리하지 못했습니다.' }, { status: 500 })
  }
}

