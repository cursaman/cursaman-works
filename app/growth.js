'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { series } from './growth-data'

const number = value => value.toLocaleString('ko-KR', { maximumFractionDigits: 2 })
const percent = value => value == null ? '비교 불가' : (value > 0 ? '+' : '') + number(value) + '%'

function Counter({ value, display }) {
  const target = useRef(null)
  useEffect(() => {
    if (value == null || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const node = target.current
    let frame
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      function update(now) {
        const progress = Math.min(1,Math.max(0,(now - start) / 650))
        const current = value * (1 - (1-progress) ** 3)
        node.textContent = display(progress === 1 ? value : Number.isInteger(value) ? Math.round(current) : current)
        if (progress < 1) frame = requestAnimationFrame(update)
      }
      frame = requestAnimationFrame(update)
    })
    observer.observe(node)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [value, display])
  return <strong aria-label={display(value)}><span aria-hidden="true" ref={target}>{display(value)}</span></strong>
}

function Trend({ item }) {
  const { channel, metric, unit, labels, values } = item
  const [months, setMonths] = useState(12)
  const [rateMode, setRateMode] = useState(false)
  const [failed, setFailed] = useState(false)
  const canvas = useRef(null)
  const rates = values.map((value, i) => i && values[i-1] > 0
    ? (value - values[i-1]) / values[i-1] * 100 : null)
  const start = Math.max(0, labels.length - months)
  const visible = labels.slice(start)
  const format = useCallback(value => number(value) + unit,[unit])

  useEffect(() => {
    if (failed) return
    let chart, disposed = false
    Promise.all([import('chart.js/auto'), import('chartjs-plugin-annotation'), import('chartjs-plugin-datalabels')])
    .then(([{default:Chart}, {default:annotation}, {default:labelsPlugin}]) => {
      if (disposed) return
      Chart.register(annotation)
      const short = canvas.current.parentElement.clientWidth < 520
      const context = canvas.current.getContext('2d')
      if (!context) throw new Error('canvas')
      const gradient = context.createLinearGradient(0, 0, 0, canvas.current.parentElement.clientHeight)
      gradient.addColorStop(0,'#3159ee4a')
      gradient.addColorStop(1,'#3159ee03')
      chart = new Chart(context, {
        type: rateMode ? 'bar' : 'line',
        plugins:[labelsPlugin],
        data: { labels:visible, datasets: [{
          label: rateMode ? '전기 대비 성장률' : metric,
          data: (rateMode ? rates : values).slice(start),
          backgroundColor: rateMode ? rates.slice(start).map(rate => rate < 0 ? '#8364cb' : '#136b60') : gradient,
          borderColor: '#244ce5', borderWidth: rateMode ? 0 : 3,
          borderRadius: 6, maxBarThickness: 70, fill: !rateMode,
          pointBackgroundColor: '#fff', pointRadius: 4, pointHoverRadius: 6,
        }] },
        options: {
          responsive: true, maintainAspectRatio: false, animation: false,
          interaction: { intersect: false, mode: 'index' },
          layout: { padding: { top: 28, right: 22, bottom: 12 } },
          plugins: {
            datalabels: {
              display: ctx => ctx.dataset.data[ctx.dataIndex] != null &&
                (ctx.dataIndex === visible.length - 1 || (!short && visible.length <= 6)),
              anchor:'end', align:'top', color:'#142d61', font:{weight:'bold'},
              formatter:v => rateMode ? percent(v) : format(v),
            },
            annotation: { annotations: Object.fromEntries((item.campaigns || [])
              .filter(event => visible.includes(event.month))
              .map((event,i) => [i, {
                type:'line', xMin:event.month, xMax:event.month, borderColor:'#8865ce',
                borderDash:[5,4], borderWidth:1.5,
                label:{display:!short, content:event.name, position:'center', backgroundColor:'#543894'},
              }])) },
            legend: { display: false }, tooltip: { callbacks: {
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
  }, [item, rateMode, failed, months])

  return <article className="trend">
    <div className="growthTop">
      <div><h3>{channel} · {metric}</h3>
        <div>{labels.at(-1)} 기준</div>
        <Counter key={String(rateMode)} value={rateMode ? rates.at(-1) : values.at(-1)} display={rateMode ? percent : format}/>
        {!rateMode && <div>직전 기간 대비 {percent(rates.at(-1))}</div>}
      </div>
      <div className="switches">
        <button type="button" aria-pressed={!rateMode} onClick={() => setRateMode(false)}>{metric}</button>
        <button type="button" aria-pressed={rateMode} onClick={() => setRateMode(true)}>성장률</button>
      </div>
    </div>
    <div className="switches range" role="group" aria-label="조회 기간">
      {[3,6,12].map(n => <button key={n} type="button" aria-pressed={months===n}
        onClick={() => setMonths(n)}>{n===12 ? '1년' : n+'개월'}</button>)}
      <small>{visible[0]} – {visible.at(-1)}</small>
    </div>
    {!failed && <div className="plot"><canvas ref={canvas} role="img" aria-label={metric + (rateMode ? ' 성장률' : ' 추이') + ', 아래 표에서 수치 확인'}/></div>}
    {item.campaigns?.filter(c => visible.includes(c.month)).map(c => <div key={c.month + c.name} className="campaign">{c.month} · {c.name}</div>)}
    <details open={failed || undefined}><summary>기간별 수치와 성장률 보기</summary>
      <table><thead><tr><th>기간</th><th>{metric}</th><th>전기 대비</th></tr></thead>
        <tbody>{visible.map((label,i) => <tr key={label}><th scope="row">{label}</th><td>{format(values[start+i])}</td><td>{percent(rates[start+i])}</td></tr>)}</tbody>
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
