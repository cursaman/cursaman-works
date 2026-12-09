# 커사맨웍스 홈페이지

Next.js App Router 기반의 한국어 소개 페이지입니다.

```powershell
npm ci
npm run dev
```

배포 전에 `npm run build`로 확인합니다. Vercel에서 저장소 루트를 프로젝트 루트로 설정하고 Next.js 프리셋을 사용합니다.

## 회원가입과 로그인

`sql/001_members.sql`을 Supabase SQL Editor에서 실행합니다. 이 SQL은 `cursaman_users`, `cursaman_sessions`, `cursaman_auth_attempts` 테이블과 로그인 시도 제한 함수를 만듭니다. 세 테이블은 RLS가 켜져 있고 브라우저의 `anon` 및 `authenticated` 역할 접근이 차단됩니다.

Vercel의 Production 환경변수에 `SUPABASE_URL`과 `SUPABASE_SECRET_KEY`를 설정합니다. 비밀 키는 서버에서만 사용하며 GitHub나 `NEXT_PUBLIC_` 환경변수에 넣지 않습니다. 환경변수를 추가한 뒤 배포를 다시 실행합니다.

회원가입은 영문 소문자·숫자·밑줄로 된 아이디, 10자 이상 비밀번호, 휴대전화번호를 받습니다. 이메일 및 문자 인증은 사용하지 않습니다. 비밀번호는 scrypt로 해시하고, 서버에 보관한 세션의 임의 토큰을 HttpOnly 쿠키로 전달합니다. 로그인 세션은 14일간 유효합니다.

상담 초안은 기본 메일 앱에서 열 수 있습니다. 모든 문의의 기본 수신 주소는 `oo8317@naver.com`이며, Vercel에 `CONTACT_EMAIL`을 설정하면 해당 값이 우선 적용됩니다.

간편검진은 응답에 따른 자가 점검 안내입니다. 기존 `/health/`의 자동 진단, 데이터 이관, 상담 접수 서버와 관리자 기능은 연결되어 있지 않습니다.
## 관리자 회원관리

관리자가 로그인하면 `/admin` 대시보드로 이동해 전체 회원, 정회원, 준회원 수와 최근 회원 5명을 확인합니다. `/admin/members`에서 회원 목록, 아이디·전화번호 검색, 회원 상세 정보를 볼 수 있습니다. 서버에서 로그인 세션과 `ADMIN_USER_IDS`를 확인하므로 관리자 UUID로 등록된 회원만 접근할 수 있습니다. 가입을 마친 관리자 회원의 `cursaman_users.id`를 Vercel Production 환경변수 `ADMIN_USER_IDS`에 저장하고 재배포하세요. 여러 명은 쉼표로 구분합니다. 비밀번호 해시는 관리 화면에서 조회하지 않습니다.

회원 등급은 `sql/002_membership_status.sql`을 적용한 뒤 사용합니다. 기존 회원과 신규 회원은 준회원으로 시작하며, 관리자가 상세 화면에서 정회원으로 변경할 수 있습니다. 대시보드와 회원 목록에서 두 등급을 구분해 표시합니다.


