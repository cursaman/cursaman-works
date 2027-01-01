import './style.css'

export const metadata = {
  title: 'cursamanworks | 브랜드 광고·협찬·협업',
  description: 'cursamanworks와 함께 웹페이지, 제품 활용 영상, AI 실습 교육을 기획하세요. 성장 지표와 작업 사례를 확인하고 광고·협찬·협업을 제안할 수 있습니다.',
}

export default function Layout({children}) {
  return <html lang="ko"><body>{children}</body></html>
}
