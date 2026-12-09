'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import styles from '../../members.module.css'

export default function MembershipForm({ id, currentStatus }) {
  const router = useRouter()
  const [status, setStatus] = useState(currentStatus)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function save(event) {
    event.preventDefault()
    if (status === currentStatus) return
    setBusy(true)
    setError('')
    try {
      const response = await fetch(`/api/admin/members/${id}/membership`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      if (!response.ok) {
        const result = await response.json()
        throw new Error(result.error || '등급을 변경하지 못했습니다.')
      }
      router.refresh()
    } catch (cause) {
      setError(cause.message || '다시 시도해 주세요.')
    } finally {
      setBusy(false)
    }
  }

  return <form className={styles.membershipForm} onSubmit={save}>
    <label htmlFor="membership-status">회원 등급 변경</label>
    <div><select id="membership-status" value={status} onChange={event => setStatus(event.target.value)} disabled={busy}><option value="associate">준회원</option><option value="full">정회원</option></select><button type="submit" disabled={busy || status === currentStatus}>{busy ? '저장 중...' : '변경 저장'}</button></div>
    {error && <p role="alert" className={styles.formError}>{error}</p>}
  </form>
}

