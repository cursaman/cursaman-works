import { ArrowUpRight, Check, Megaphone, Package, Handshake } from 'lucide-react'
import Growth from './growth'
import Image from 'next/image'
import Navigation from './navigation'
import Hero from './hero'
import { currentUser } from '../lib/auth'
import Tools, { ProposalLink } from './tools'

const contactEmail = process.env.CONTACT_EMAIL || 'oo8317@naver.com'

const services = [
  { icon: Megaphone, title: '브랜드 광고', description: '제품을 찾는 고객의 질문에서 시작해 기능과 사용 장면을 보여드립니다.', features: ['제품 소개 페이지', '활용법 중심의 홍보 영상'], type: '광고' },
  { icon: Package, title: '제품·서비스 협찬', description: '직접 사용한 과정을 담아 제품이 어떤 업무에 도움이 되는지 설명합니다.', features: ['실사용 데모와 튜토리얼', '협찬 사실과 제공 범위 명시'], type: '협찬' },
  { icon: Handshake, title: '공동 프로젝트', description: '파트너사의 전문 분야에 웹 제작과 AI 실습을 접목해 함께 기획합니다.', features: ['공동 캠페인과 웹 콘텐츠', '기업 워크숍과 실습 교육'], type: '협업' },
]

const steps = [
  ['제안 검토', '제품과 대상 고객, 캠페인 목표를 확인합니다.'],
  ['범위 협의', '제작물과 일정, 예산, 사용 권한을 정합니다.'],
  ['제작과 검수', '시안을 공유하고 제품 정보와 표현을 확인합니다.'],
  ['공개와 회고', '합의한 채널에 공개하고 결과를 함께 검토합니다.'],
]

const projects = [
  {
    title: '스타인더스트리', category: '제조업 · 기업 홈페이지',
    description: '산업용 밸브를 찾는 구매 담당자가 제품 검색부터 기술자료 확인, 견적 문의까지 이어갈 수 있습니다.',
    image: 'starind-web', url: 'https://starind-web.vercel.app/',
  },
  {
    title: '바다식탁', category: '수산물 · 온라인 쇼핑몰',
    description: '시장 풍경과 신선한 생선을 첫 화면에 담고, 오늘의 상품에서 원하는 수산물을 골라 장바구니에 담도록 구성했습니다.',
    image: 'bada-siktak', url: 'https://bada-siktak-psi.vercel.app/',
  },
  {
    title: 'AI Together', category: 'AI 교육 · 수강 안내',
    description: '소상공인이 수강생 작품을 둘러보고 교육과정과 수강료를 확인한 뒤 수업 자료를 찾을 수 있습니다.',
    image: 'ai-together', url: 'https://ai-together-mu.vercel.app/',
  },
]

const career = [
  ['2001.03–2003.08', '동의대학교 대학원', '네트워크를 전공하고 컴퓨터공학을 부전공했습니다. 전산·웹·인터넷 방송 시스템 운영에 참여하고, 광고 웹사이트 설계와 구현을 주제로 석사 연구를 진행했습니다.'],
  ['2004.10–2005.12', '자이언유비컴', '서버 장비 영업과 설치, 고객사 기술지원을 맡았습니다.'],
  ['2006.04–2025.11', '엠투소프트', '고객 요구사항에 맞춰 출력 솔루션을 개발하고, 운영 중 발생한 장애 대응과 장기 유지보수를 담당했습니다.'],
  ['2026.03–2026.09', 'SBS 프런트엔드 과정', 'HTML·CSS·JavaScript와 React를 바탕으로 웹 화면 구현과 UI 설계 역량을 확장했습니다.'],
]

export default async function Home() {
  const user = await currentUser()
  return <>
    <div id="top"/>
    <Navigation signedIn={Boolean(user)}/>
    <main>
      <Hero/>
      <section className="wrap section" id="services">
        <p className="label">파트너십</p><h2>함께할 수 있는 일</h2>
        <p className="sectionIntro">제품을 알리는 광고부터 실사용 콘텐츠, 공동 교육까지 목적에 맞게 제안해 주세요.</p>
        <div className="cards">{services.map(({ icon: Icon, title, description, features, type }) => <article key={title}><div className="icon"><Icon size={23}/></div><h3>{title}</h3><p>{description}</p><ul>{features.map(feature => <li key={feature}><Check size={15}/> {feature}</li>)}</ul><ProposalLink type={type}>{type} 제안 <ArrowUpRight size={16}/></ProposalLink></article>)}</div>
      </section>
      <Growth/>
      <section className="wrap section" id="portfolio">
        <p className="label">포트폴리오</p><h2>웹 기획과 디자인 사례</h2>
        <div className="cards projects">
          {projects.map(({ title, category, description, image, url }) => (
            <article key={image}>
              <a className="project" href={url} target="_blank" rel="noopener noreferrer"
                aria-label={title + ' 사이트 보기 (새 창)'}>
                <Image src={'/portfolio/' + image + '.jpg'} width={1360} height={850}
                  sizes="(max-width: 540px) 100vw, (max-width: 850px) 50vw, 380px"
                  className="showcase" alt=""/>
                <div className="projectText">
                  <span className="projectCategory">{category}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="projectLink">사이트 보기 <ArrowUpRight size={17} aria-hidden="true"/></span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>
      <details className="extra" id="health"><summary className="wrap">홈페이지 무료 간편검진</summary><Tools kind="health"/></details>
      <section className="education" id="education"><div className="wrap section educationGrid"><div><p className="label">AI 실무교육</p><h2>내 사업의 홈페이지를<br/>직접 완성합니다</h2><p>실무자와 자영업자가 자신의 사업을 주제로 AI를 활용해 홈페이지와 홍보영상을 만드는 실습 과정입니다.</p><a className="button primary" href={`mailto:${contactEmail}?subject=${encodeURIComponent('AI 교육 문의')}`}>교육 문의 <ArrowUpRight size={16}/></a></div>
      <ul className="classList"><li><strong>3시간 체험반</strong><span>한 페이지 홈페이지 또는 짧은 홍보영상</span></li><li><strong>4주 완성반</strong><span>반응형 홈페이지 제작 또는 영상 콘텐츠 기획</span></li><li><strong>기업·기관 출강</strong><span>참가자와 업무 목표에 맞는 실습</span></li></ul></div></section>
      <section className="about" id="about"><div className="wrap section aboutGrid">
        <div>
          <p className="label">제작자 소개</p><h2>이종춘</h2>
          <p>20년 이상 IT 실무에서 고객 요구사항 분석, 솔루션 개발, 기술지원과 운영을 경험했습니다. 이 경험을 바탕으로 기업 홈페이지와 업무 시스템을 설계하고, 웹 제작과 생성형 AI를 연결한 실습 교육을 기획합니다.</p>
          <h3>주요 수행 프로젝트</h3>
          <ul className="careerProjects"><li>국민연금공단 차세대 출력시스템 양식 개발과 테스트</li><li>신한은행 출력 프로그램 개발과 운영 지원</li><li>삼성물산 기술지원, 현대백화점 양식 개발, CJ 계열사 유지보수</li></ul>
          <a className="button" href="#contact">이종춘에게 문의하기 <ArrowUpRight size={16}/></a>
        </div>
        <ol className="careerTimeline">{career.map(([period, organization, description]) => <li key={period}><span>{period}</span><h3>{organization}</h3><p>{description}</p></li>)}</ol>
      </div></section>
      <section className="wrap section process"><p className="label">진행 방식</p><h2>제안부터 공개까지</h2><ol className="steps">{steps.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol></section>
      <Tools kind="contact" email={contactEmail}/>
    </main>
    <footer><div className="wrap footer"><div><a className="brand" href="#top"><span>CW</span>커사맨웍스</a><p>웹과 AI 콘텐츠를 만드는 커사맨웍스</p></div><div className="footerLinks"><a href="tel:01028697095">010-2869-7095</a><a href={`mailto:${contactEmail}?subject=${encodeURIComponent('일반·교육 문의')}`}>일반·교육 문의</a><a href={`mailto:${contactEmail}?subject=${encodeURIComponent('유지보수 문의')}`}>유지보수 문의</a><a href="/privacy">개인정보처리방침</a><a href="#top">맨 위로 ↑</a></div></div></footer>
  </>
}
