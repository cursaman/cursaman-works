import Brand from '../brand'
import Image from 'next/image'
import { services, projects, steps } from '../partnership'
import PrintButton from './print-button'

export const metadata = {
  title: '파트너십 미디어킷 | cursamanworks',
  description: '광고·협찬·공동 프로젝트 제안을 위한 제작 범위와 진행 방식, 대표 사례를 살펴보세요.',
}

export default function Kit() {
  const email = process.env.CONTACT_EMAIL || 'oo8317@naver.com'
  return <main className="kit">
    <header><a className="brand" href="/"><Brand/></a><PrintButton/></header>
    <section className="kitIntro">
      <p>cursamanworks　/　MEDIA KIT</p>
      <h1>광고·협찬·공동 프로젝트</h1>
      <p>웹페이지와 제품 활용 영상, AI 실습 교육으로 고객이 직접 제품을 이해하고 활용하도록 돕습니다.</p>
    </section>
    <h2>협업 유형과 제작 범위</h2>
    <div className="kitGrid">{services.map(service =>
      <article key={service.type}><h3>{service.title}</h3>
        {service.features.map(feature => <div key={feature}>{feature}</div>)}
      </article>)}</div>
    <h2>대표 제작 사례</h2>
    <div className="kitGrid">{projects.map(project =>
      <a href={project.url} key={project.image} target="_blank" rel="noopener noreferrer">
        <Image src={'/portfolio/' + project.image + '.jpg'} width={1360} height={850} sizes="(max-width: 700px) 90vw, 300px" alt=""/>
        <h3>{project.title} ↗</h3>{project.category}
      </a>)}</div>
    <h2>진행 방식</h2>
    <ol>{steps.map(([title,copy]) => <li key={title}><b>{title}</b>{copy}</li>)}</ol>
    <section className="kitContact">
      <h2>파트너십 문의</h2>
      <p>제품과 목표 고객, 희망 일정과 예산을 알려주세요. 제작 비용과 콘텐츠 사용 범위는 프로젝트별로 협의합니다.</p>
      <a href={'mailto:' + email}>{email}</a>　<a href="tel:01028697095">010-2869-7095</a>
      <a className="button primary" href="/#contact">제안 작성하기 ↗</a>
    </section>
  </main>
}
