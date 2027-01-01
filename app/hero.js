'use client'

import { Component, useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { ArrowUpRight, FileText, Pause, Play, ChartNoAxesCombined, Handshake, Phone, ArrowDown } from 'lucide-react'

const Sculpture = dynamic(() => import('./sculpture'), { ssr:false })

class SceneBoundary extends Component {
  state = { failed:false }
  static getDerivedStateFromError() { return { failed:true } }
  componentDidCatch() { this.props.onReady(false) }
  render() { return this.state.failed ? null : this.props.children }
}

export default function Hero() {
  const art = useRef(null)
  const [playing,setPlaying] = useState(false)
  const [visible,setVisible] = useState(false)
  const [ready,setReady] = useState(false)
  const [quality,setQuality] = useState(null)

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPlaying(!motion.matches)
    sync()
    motion.addEventListener('change',sync)
    const probe = document.createElement('canvas').getContext('webgl2')
    if (probe) {
      probe.getExtension('WEBGL_lose_context')?.loseContext()
      setQuality(matchMedia('(max-width: 730px), (pointer: coarse)').matches ? 'compact' : 'full')
    }
    let inView = false
    const update = () => setVisible(inView && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update() })
    observer.observe(art.current)
    document.addEventListener('visibilitychange',update)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change',sync)
      document.removeEventListener('visibilitychange',update)
    }
  }, [])

  return <section className="studio">
    <div className="wrap stage">
      <div className="pitch">
        <p className="kicker">CURSAMAN WORKS</p>
        <h1>브랜드를 알리는<br/><em>웹과 AI 콘텐츠</em></h1>
        <p>제품의 쓰임을 보여주는 웹페이지와 영상부터 <br/>직접 써보는 실습 교육까지 함께 만듭니다.</p>
        <div className="actions">
          <a className="button primary" href="#contact">파트너십 제안 <ArrowUpRight size={18}/></a>
          <a className="button" href="/media-kit"><FileText size={17}/> 미디어킷</a>
        </div>
      </div>
      <div className="art" ref={art}>
        {quality && <SceneBoundary onReady={setReady}>
          <Sculpture onReady={setReady} playing={playing && visible} compact={quality === 'compact'}/>
        </SceneBoundary>}
        {!ready && <div aria-hidden="true" className="still"/>}
        {ready && <button type="button" onClick={() => setPlaying(v => !v)}
          aria-label={playing ? '애니메이션 정지' : '애니메이션 재생'}>
          {playing ? <Pause size={16}/> : <Play size={16}/>}
        </button>}
      </div>
    </div>
    <nav aria-label="바로가기" className="wrap shortcuts">
      <a href="#growth"><ChartNoAxesCombined/>성장 지표<ArrowDown/></a>
      <a href="#services"><Handshake/>광고·협찬·협업<ArrowDown/></a>
      <a href="tel:01028697095"><Phone/><span>전화 상담</span>010-2869-7095<ArrowUpRight/></a>
    </nav>
  </section>
}
