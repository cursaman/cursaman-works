'use client'

import { useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  ['services', '파트너십'], ['growth', '성장 지표'], ['portfolio', '제작 사례'],
  ['education', 'AI 실무교육'], ['about', '소개'],
]

export default function Navigation({ signedIn }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)
  return <header className="mast" onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      trigger.current?.focus()
    }
  }} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }}>
    <div className="wrap nav" onClick={event => {
      if (event.target.closest('a')) setOpen(false)
    }}>
      <a className="brand" href="#top"><span aria-hidden="true">CW</span>커사맨웍스</a>
      <div className="navActions">
        <a className="accountLink" href={signedIn ? '/account' : '/login'}>{signedIn ? '내 계정' : '로그인'}</a>
        <a className="button primary" href="#contact">제안하기 <ArrowUpRight size={16}/></a>
        <button ref={trigger} className="menuTrigger" type="button" aria-controls="navigation"
          aria-expanded={open} aria-label={open ? '메뉴 닫기' : '메뉴 열기'} onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
      </div>
      <nav id="navigation" aria-label="주 메뉴" data-open={open}>
        {links.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
        <a className="phoneLink" href="tel:01028697095">010-2869-7095</a>
      </nav>
    </div>
  </header>
}
