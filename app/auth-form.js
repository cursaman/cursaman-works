'use client'

import Brand from './brand'

import { useState } from 'react'
import styles from './auth.module.css'

export default function AuthForm({ mode }) {
  const signup = mode === 'signup'
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setError('')
    const form = new FormData(event.currentTarget)
    const password = form.get('password')
    if (signup && password !== form.get('confirm')) {
      setError('비밀번호가 일치하지 않습니다.')
      return
    }
    setBusy(true)
    try {
      const response = await fetch(`/api/auth/sign-${signup ? 'up' : 'in'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: form.get('username'), password, phone: form.get('phone') }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || '처리하지 못했습니다.')
      window.location.assign(!signup && result.redirectTo === '/admin' ? '/admin' : '/account')
    } catch (cause) {
      setError(cause.message || '다시 시도해 주세요.')
      setBusy(false)
    }
  }

  return <main className={styles.page}>
    <div className={styles.card}>
      <a className={styles.brand} href="/"><Brand/></a>
      <p className={styles.eyebrow}>{signup ? '회원가입' : '로그인'}</p>
      <h1>{signup ? '계정을 만들어 주세요' : '다시 만나서 반갑습니다'}</h1>
      <p className={styles.intro}>{signup ? '아이디와 비밀번호로 간편하게 가입할 수 있습니다.' : '가입한 아이디와 비밀번호를 입력해 주세요.'}</p>
      <form onSubmit={submit} className={styles.form}>
        <label>아이디<input name="username" autoComplete="username" required minLength={4} maxLength={24} pattern="[A-Za-z0-9_]{4,24}" placeholder="영문·숫자·밑줄, 4~24자" /></label>
        {signup && <label>휴대전화번호<input name="phone" type="tel" autoComplete="tel" inputMode="tel" required placeholder="010-1234-5678" /></label>}
        <label>비밀번호<input name="password" type="password" autoComplete={signup ? 'new-password' : 'current-password'} required minLength={signup ? 10 : undefined} maxLength={128} placeholder={signup ? '10자 이상' : '비밀번호'} /></label>
        {signup && <label>비밀번호 확인<input name="confirm" type="password" autoComplete="new-password" required minLength={10} maxLength={128} placeholder="비밀번호 다시 입력" /></label>}
        {signup && <p className={styles.notice}>전화번호는 회원 연락 목적으로 저장됩니다. <a href="/privacy">개인정보처리방침</a></p>}
        {error && <p className={styles.error} role="alert">{error}</p>}
        <button type="submit" disabled={busy}>{busy ? '처리 중...' : signup ? '가입하기' : '로그인'}</button>
      </form>
      <p className={styles.switch}>{signup ? '이미 계정이 있으신가요?' : '아직 계정이 없으신가요?'} <a href={signup ? '/login' : '/signup'}>{signup ? '로그인' : '회원가입'}</a></p>
    </div>
  </main>
}
