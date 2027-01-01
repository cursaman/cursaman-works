import { Megaphone, Package, Handshake } from 'lucide-react'

export const services = [
  { icon: Megaphone, title: '브랜드 광고', description: '제품을 찾는 고객의 질문에서 시작해 기능과 사용 장면을 보여드립니다.', features: ['제품 소개 페이지', '활용법 중심의 홍보 영상'], type: '광고' },
  { icon: Package, title: '제품·서비스 협찬', description: '직접 사용한 과정을 담아 제품이 어떤 업무에 도움이 되는지 설명합니다.', features: ['실사용 데모와 튜토리얼', '협찬 사실과 제공 범위 명시'], type: '협찬' },
  { icon: Handshake, title: '공동 프로젝트', description: '파트너사의 전문 분야에 웹 제작과 AI 실습을 접목해 함께 기획합니다.', features: ['공동 캠페인과 웹 콘텐츠', '기업 워크숍과 실습 교육'], type: '협업' },
]

export const steps = [
  ['제안 검토', '제품과 대상 고객, 캠페인 목표를 확인합니다.'],
  ['범위 협의', '제작물과 일정, 예산, 사용 권한을 정합니다.'],
  ['제작과 검수', '시안을 공유하고 제품 정보와 표현을 확인합니다.'],
  ['공개와 회고', '합의한 채널에 공개하고 결과를 함께 검토합니다.'],
]

export const projects = [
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
