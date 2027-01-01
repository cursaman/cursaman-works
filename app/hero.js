'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowDown, Pause, Play, ChartNoAxesCombined, Handshake, Phone } from 'lucide-react'

export default function Hero() {
  const canvas = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false)
  const scene = useRef(null)

  useEffect(() => {
    let disposed = false
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPlaying(!motion.matches)
    sync()
    motion.addEventListener('change', sync)
    import('./sculpture').then(({ mount }) => {
      if (disposed) return
      scene.current = mount(canvas.current, setReady)
    }).catch(() => setReady(false))
    return () => {
      disposed = true
      motion.removeEventListener('change', sync)
      scene.current?.dispose()
    }
  }, [])

  useEffect(() => { scene.current?.play(playing) }, [playing, ready])

  return <section className="studio">
    <div className="wrap stage">
      <div className="pitch">
        <p className="kicker">CURSAMAN WORKS</p>
        <h1>브랜드를 알리는<br/><em>웹과 AI 콘텐츠</em></h1>
        <p>제품의 쓰임을 보여주는 웹페이지와 영상부터 <br/>직접 써보는 실습 교육까지 함께 만듭니다.</p>
        <div className="actions">
          <a className="button primary" href="#contact">파트너십 제안 <ArrowUpRight size={18}/></a>
          <a className="button" href="#portfolio">사례 보기 <ArrowDown size={17}/></a>
        </div>
      </div>
      <div className="art">
        <canvas aria-hidden="true" ref={canvas} style={{opacity:ready ? 1 : 0}}/>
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
