import Brand from '../brand'
export const metadata = { title: '개인정보처리방침 | cursamanworks' }

export default function Privacy() {
  return <main className="wrap section" style={{ maxWidth: 760 }}>
    <a className="brand" href="/"><Brand/></a>
    <h1 style={{ fontSize: 'clamp(30px, 5vw, 46px)', marginTop: 48 }}>개인정보처리방침</h1>
    <p>cursamanworks는 회원가입 및 로그인 서비스를 위해 아래 정보를 처리합니다.</p>
    <h2 style={{ fontSize: 24 }}>수집 항목과 목적</h2>
    <p>아이디, 휴대전화번호, 비밀번호를 수집합니다. 아이디와 비밀번호는 회원 확인 및 로그인에 사용하고, 전화번호는 회원 연락에 사용합니다. 비밀번호는 원문으로 저장하지 않습니다.</p>
    <h2 style={{ fontSize: 24 }}>보관과 삭제</h2>
    <p>회원 정보는 서비스 이용 기간 동안 보관합니다. 삭제를 요청하려면 아래 연락처로 문의해 주세요. 관련 법령에 따라 별도 보관이 필요한 경우에는 해당 기간 동안 보관합니다.</p>
    <h2 style={{ fontSize: 24 }}>문의</h2>
    <p><a href="mailto:oo8317@naver.com">oo8317@naver.com</a></p>
    <p>시행일: 2026년 12월 9일</p>
  </main>
}
