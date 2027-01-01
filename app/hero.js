'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowDown, Pause, Play } from 'lucide-react'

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
        <h1>홈페이지 제작과<br/><em>업무 자동화</em></h1>
        <p>고객이 문의하기 쉬운 홈페이지와 <br/>담당자가 관리하기 편한 업무 시스템을 만듭니다.</p>
        <div className="actions">
          <a className="button" href="#health">무료 간편검진 <ArrowDown size={17}/></a>
          <a className="button" href="#contact">프로젝트 문의 <ArrowUpRight size={17}/></a>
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
  </section>
}
