'use client'

import { useEffect, useRef, useState } from 'react'
import { series } from './growth-data'

const number = value => value.toLocaleString('ko-KR', { maximumFractionDigits: 2 })
const percent = value => value == null ? '비교 불가' : (value > 0 ? '+' : '') + number(value) + '%'

function Trend({ item }) {
  const { channel, metric, unit, labels, values } = item
  const [rateMode, setRateMode] = useState(false)
  const [failed, setFailed] = useState(false)
  const canvas = useRef(null)
  const rates = values.map((value, i) => i && values[i-1] > 0
    ? (value - values[i-1]) / values[i-1] * 100 : null)
  const format = value => number(value) + unit

  useEffect(() => {
    if (failed) return
    let chart, disposed = false
    import('chart.js/auto').then(({ default: Chart }) => {
      if (disposed) return
      const context = canvas.current.getContext('2d')
      if (!context) throw new Error('canvas')
      const gradient = context.createLinearGradient(0, 0, 0, canvas.current.parentElement.clientHeight)
      gradient.addColorStop(0,'#3159ee4a')
      gradient.addColorStop(1,'#3159ee03')
      chart = new Chart(context, {
        type: rateMode ? 'bar' : 'line',
        data: { labels, datasets: [{
          label: rateMode ? '전기 대비 성장률' : metric,
          data: rateMode ? rates : values,
          backgroundColor: rateMode ? '#3159ee' : gradient,
          borderColor: '#244ce5', borderWidth: rateMode ? 0 : 3,
          borderRadius: 6, maxBarThickness: 70, fill: !rateMode,
          pointBackgroundColor: '#fff', pointRadius: 4, pointHoverRadius: 6,
        }] },
        options: {
          responsive: true, maintainAspectRatio: false, animation: false,
          interaction: { intersect: false, mode: 'index' },
          plugins: { legend: { display: false }, tooltip: { callbacks: {
            label: ctx => rateMode ? percent(ctx.parsed.y) : format(ctx.parsed.y),
          } } },
          scales: {
            x: { grid: { display: false }, ticks: { maxRotation: 0, maxTicksLimit: 8 } },
            y: { beginAtZero: true, ticks: { callback: v => number(v) + (rateMode ? '%' : unit), maxTicksLimit: 6 } },
          },
        },
      })
    }).catch(() => { if (!disposed) setFailed(true) })
    return () => { disposed = true; chart?.destroy() }
  }, [item, rateMode, failed])

  return <article className="trend">
    <div className="growthTop">
      <div><h3>{channel} · {metric}</h3>
        <div>{labels.at(-1)} 기준</div>
        <strong aria-live="polite">{rateMode ? percent(rates.at(-1)) : format(values.at(-1))}</strong>
        {!rateMode && <div>직전 기간 대비 {percent(rates.at(-1))}</div>}
      </div>
      <div className="switches">
        <button type="button" aria-pressed={!rateMode} onClick={() => setRateMode(false)}>{metric}</button>
        <button type="button" aria-pressed={rateMode} onClick={() => setRateMode(true)}>성장률</button>
      </div>
    </div>
    {!failed && <div className="plot"><canvas ref={canvas} role="img" aria-label={metric + (rateMode ? ' 성장률' : ' 추이') + ', 아래 표에서 수치 확인'}/></div>}
    <details open={failed || undefined}><summary>기간별 수치와 성장률 보기</summary>
      <table><thead><tr><th>기간</th><th>{metric}</th><th>전기 대비</th></tr></thead>
        <tbody>{labels.map((label,i) => <tr key={label}><th scope="row">{label}</th><td>{format(values[i])}</td><td>{percent(rates[i])}</td></tr>)}</tbody>
      </table>
      <small>직전 기간의 수치가 없거나 0이면 성장률을 계산하지 않습니다.</small>
    </details>
  </article>
}

export default function Growth() {
  return <section id="growth" className="growth"><div className="wrap section">
    <p className="label">성장 지표</p>
    {series.length ? <>
      <h2>기간별 실적과 성장률</h2>
      {series.map(item => <Trend key={item.channel + item.metric} item={item}/>)}
    </> : <>
      <h2>파트너십에 필요한 지표가 있나요?</h2>
      <p>공개용 성장 데이터를 준비하고 있습니다. 검토할 채널과 기간을 알려주시면 공유 가능한 지표를 확인해 드립니다.</p>
      <a href="#contact" className="button">데이터 문의하기 ↗</a>
    </>}
  </div></section>
}
