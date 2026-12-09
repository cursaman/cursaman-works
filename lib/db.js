import 'server-only'

const url = process.env.SUPABASE_URL
const key = process.env.SUPABASE_SERVICE_ROLE_KEY

export async function db(path, { method = 'GET', body, headers = {} } = {}) {
  if (!url || !key) throw new Error('Supabase 서버 설정이 없습니다.')
  const response = await fetch(`${url}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: 'no-store',
  })
  const data = await response.json().catch(() => null)
  if (!response.ok) {
    const error = new Error('데이터베이스 요청에 실패했습니다.')
    error.code = data?.code
    throw error
  }
  return data
}

export async function checkRate(bucket, limit, seconds) {
  const result = await db('rpc/cursaman_check_auth_rate', {
    method: 'POST',
    body: { bucket_key: bucket, max_attempts: limit, window_seconds: seconds },
  })
  return result === true
}

