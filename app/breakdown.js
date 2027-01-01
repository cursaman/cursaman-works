'use client'

import { useEffect, useRef, useState } from 'react'

export default function Breakdown({ first, second, members = false }) {
  const ref = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const total = first + second
  const left = members ? '정회원' : '점검 필요'
  const right = members ? '준회원' : '미선택'
  useEffect(() => {
    if (!total) return
    let disposed = false, chart
    import('chart.js').then(({ Chart, DoughnutController, ArcElement }) => {
      if (disposed) return
      Chart.register(DoughnutController, ArcElement)
      chart = new Chart(ref.current, {
        type: 'doughnut',
        data: { datasets: [{ data: [first, second], backgroundColor: ['#08766d', '#b7c9ed'], borderWidth: 0 }] },
        options: { cutout: '78%', animation: false, events: [], responsive: true, maintainAspectRatio: false },
      })
      setLoaded(true)
    }).catch(() => { if (!disposed) setLoaded(false) })
    return () => { disposed = true; chart?.destroy() }
  }, [first, second, total])
  if (!total) return null
  return <div className="breakdown">
    <div className="ring" aria-hidden="true" style={{visibility: loaded ? 'visible' : 'hidden'}}>
      <canvas ref={ref}/>
      <strong>{Math.round(100 * first / total)}%</strong>
    </div>
    <div><b>{members ? '회원 등급 분포' : '선택한 문제 비율'}</b>
      <div><i/>{left} {first}{members ? '명' : '개'}</div>
      <div><i/>{right} {second}{members ? '명' : '개'}</div>
    </div>
  </div>
}
