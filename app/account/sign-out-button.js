'use client'

import { useState } from 'react'
import styles from '../auth.module.css'

export default function SignOutButton() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  async function signOut() {
    setBusy(true)
    setError('')
    try {
      const response = await fetch('/api/auth/sign-out', { method: 'POST' })
      if (!response.ok) throw new Error('로그아웃을 처리하지 못했습니다.')
      window.location.assign('/')
    } catch (cause) {
      setError(cause.message)
      setBusy(false)
    }
  }
  return <div className={styles.form}>{error && <p className={styles.error} role="alert">{error}</p>}<button type="button" onClick={signOut} disabled={busy}>로그아웃</button></div>
}

