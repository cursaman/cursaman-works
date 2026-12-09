import 'server-only'
import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'
import { cookies } from 'next/headers'
import { db } from './db'

const scrypt = promisify(scryptCallback)
const cookieName = process.env.NODE_ENV === 'production' ? '__Host-cursaman_session' : 'cursaman_session'
const sessionDays = 14

export function hashToken(token) {
  return createHash('sha256').update(token).digest('hex')
}

export async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex')
  const hash = await scrypt(password, Buffer.from(salt, 'hex'), 64)
  return `scrypt$${salt}$${hash.toString('hex')}`
}

export async function verifyPassword(password, stored) {
  const [scheme, salt, expected] = (stored || '').split('$')
  if (scheme !== 'scrypt' || !salt || !expected) return false
  const expectedBuffer = Buffer.from(expected, 'hex')
  if (expectedBuffer.length !== 64) return false
  const actual = await scrypt(password, Buffer.from(salt, 'hex'), 64)
  return timingSafeEqual(actual, expectedBuffer)
}

export async function startSession(userId) {
  const token = randomBytes(32).toString('base64url')
  const expires = new Date(Date.now() + sessionDays * 86400000)
  await db('cursaman_sessions', {
    method: 'POST',
    body: { user_id: userId, token_hash: hashToken(token), expires_at: expires.toISOString() },
  })
  const jar = await cookies()
  jar.set(cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires,
  })
}

export async function endSession() {
  const jar = await cookies()
  const token = jar.get(cookieName)?.value
  if (token) await db(`cursaman_sessions?token_hash=eq.${hashToken(token)}`, { method: 'DELETE' })
  jar.delete(cookieName)
}

export async function currentUser() {
  const token = (await cookies()).get(cookieName)?.value
  if (!token) return null
  const rows = await db(`cursaman_sessions?token_hash=eq.${hashToken(token)}&expires_at=gt.${encodeURIComponent(new Date().toISOString())}&select=user_id,cursaman_users(id,username,phone)&limit=1`)
  return rows?.[0]?.cursaman_users || null
}

export function isAdmin(user) {
  if (!user?.id) return false
  const allowed = (process.env.ADMIN_USER_IDS || '').split(',').map(id => id.trim().toLowerCase()).filter(Boolean)
  return allowed.includes(user.id.toLowerCase())
}

export function sameOrigin(request) {
  const origin = request.headers.get('origin')
  if (!origin) return false
  try {
    return new URL(origin).host === request.headers.get('host')
  } catch {
    return false
  }
}

export function requestBucket(request, kind) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  return `${kind}:${hashToken(ip)}`
}

