'use client'

import { useState, useEffect } from 'react'

import Breakdown from './breakdown'

const checks = [
  ['모바일에서 글이나 버튼이 보기 어렵습니다.', '모바일 글자 크기, 버튼과 화면 폭을 점검하세요.'],
  ['페이지가 늦게 열립니다.', '큰 이미지와 불필요한 스크립트부터 확인하세요.'],
  ['문의 버튼을 찾기 어렵거나 문의가 접수되지 않습니다.', '문의 버튼 위치와 테스트 접수 결과를 확인하세요.'],
  ['주요 페이지가 검색 결과에서 잘 보이지 않습니다.', '페이지 제목과 검색 엔진 색인 상태를 확인하세요.'],
  ['콘텐츠를 직접 업데이트하기 어렵습니다.', '자주 바꾸는 페이지와 담당자 권한부터 확인하세요.'],
]

export function ProposalLink({ type, children }) {
  return <a href="#contact" onClick={() => {
    window.dispatchEvent(new CustomEvent('proposal-type', { detail: type }))
  }}>{children}</a>
}

export default function Tools({ kind, email }) {
  const [report, setReport] = useState(null)
  const [draft, setDraft] = useState('')
  const [status, setStatus] = useState('')

  const [category, setCategory] = useState('광고')

  useEffect(() => {
    if (kind !== 'contact') return
    const selectType = event => {
      setCategory(event.detail)
      setDraft('')
    }
    window.addEventListener('proposal-type', selectType)
    return () => window.removeEventListener('proposal-type', selectType)
  }, [kind])

  function assess(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setReport(form.getAll('issue').map((index) => checks[Number(index)][1]))
  }

  function prepare(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setDraft(`제안 유형: ${form.get('type')}\n회사명: ${form.get('company')}\n\n${form.get('details')}`)
    setStatus('')
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft)
      setStatus('제안 내용을 복사했습니다.')
    } catch {
      setStatus('아래 내용을 선택해 복사해 주세요.')
    }
  }

  if (kind === 'health') return <section className="diagnosis"><div className="wrap section tools">
    <div><p className="label">홈페이지 진단</p><h2>홈페이지, 어디부터<br/>고치면 좋을까요?</h2><p>다섯 가지 항목 중 해당하는 문제를 선택하세요. 선택한 항목별로 먼저 확인할 부분을 알려드립니다.</p><a className="button" href="#contact">상세진단 문의</a></div>
    <div className="toolCard">
      <p className="label">홈페이지 건강검진</p><h2>무료 간편검진</h2>
      <p>여러 항목을 함께 선택할 수 있습니다.</p>
      <form onSubmit={assess} onChange={() => setReport(null)}>
        <fieldset><legend>현재 겪는 문제</legend>{checks.map(([label], index) => <label key={label} className="check"><input type="checkbox" name="issue" value={index}/> {label}</label>)}</fieldset>
        <button className="button primary">점검 항목 보기</button>
      </form>
      <div aria-live="polite">{report && <div className="result"><strong>자가 점검 결과</strong><Breakdown first={report.length} second={checks.length - report.length}/>{report.length ? <ul>{report.map(item => <li key={item}>{item}</li>)}</ul> : <p>선택한 문제가 없습니다. 증상이 있다면 항목을 선택해 다시 확인하세요.</p>}</div>}</div>
    </div>
  </div></section>
  return <section className="contact" id="contact"><div className="wrap section tools">
    <div><p className="label">파트너십 문의</p><h2>함께 만들 프로젝트를<br/>소개해 주세요</h2><p>브랜드와 제품, 목표 고객, 희망 일정과 예산을 알려주시면 협업 범위를 검토하겠습니다.</p><a className="directMail" href={`mailto:${email}`}>{email}</a></div>
    <div className="toolCard">
      <p className="label">상담</p><h2>제안 메일 작성</h2>
      <p>{email ? '제안 내용을 작성한 뒤 이메일 앱에서 전송해 주세요.' : '작성한 내용을 복사할 수 있습니다. 상담 접수 채널은 준비 중입니다.'}</p>
      <form onSubmit={prepare} onChange={() => setDraft('')}>
        <label>회사명<input name="company" required maxLength={80} placeholder="회사 또는 브랜드명"/></label>
        <label>제안 유형<select name="type" value={category} onChange={e => setCategory(e.target.value)}><option>광고</option><option>협찬</option><option>협업</option><option>홈페이지 진단</option><option>제작·개선·운영</option><option>AI 실무교육</option></select></label>
        <label>제안 내용<textarea name="details" required maxLength={2000} rows={3} placeholder="제품명, 캠페인 목표, 일정, 예산 등을 적어 주세요."/></label>
        <button className="button primary">이메일 초안 만들기</button>
      </form>
      {draft && <div className="result"><textarea aria-label="작성된 제안 내용" readOnly value={draft} rows={4}/><button className="button" type="button" onClick={copy}>내용 복사</button>{email && <a className="button" href={`mailto:${email}?subject=${encodeURIComponent('cursamanworks 파트너십 문의')}&body=${encodeURIComponent(draft)}`}>이메일 열기</a>}<p role="status">{status}</p></div>}
    </div>
  </div></section>
}
