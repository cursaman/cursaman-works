import Brand from '../../brand'
import Link from 'next/link'
import { db } from '../../../lib/db'
import styles from '../members.module.css'

const pageSize = 20

export default async function Members({ searchParams }) {
  const params = await searchParams
  const q = typeof params?.q === 'string' ? params.q.trim().toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 40) : ''
  const status = ['full', 'associate'].includes(params?.status) ? params.status : 'all'
  const page = Math.max(1, Math.min(10000, Number.parseInt(params?.page, 10) || 1))
  const filter = q ? `&or=${encodeURIComponent(`(username.ilike.*${q}*,phone.ilike.*${q}*)`)}` : ''
  const statusFilter = status === 'all' ? '' : `&membership_status=eq.${status}`
  const rows = await db(`cursaman_users?select=id,username,phone,membership_status,created_at&order=created_at.desc&limit=${pageSize + 1}&offset=${(page - 1) * pageSize}${statusFilter}${filter}`)
  const hasNext = rows.length > pageSize
  const members = rows.slice(0, pageSize)
  const href = nextPage => `/admin/members?${new URLSearchParams({ ...(q ? { q } : {}), ...(status !== 'all' ? { status } : {}), page: String(nextPage) })}`

  return <main className={styles.page}>
    <header className={styles.header}><div><Link className={styles.brand + ' cwDark'} href="/"><Brand/></Link><p className={styles.eyebrow}>관리자</p><h1>회원관리</h1><p>가입한 회원의 아이디와 연락처를 확인합니다.</p></div><Link className={styles.back} href="/admin">대시보드</Link></header>
    <nav className={styles.tabs} aria-label="회원 등급"><Link aria-current={status === 'all' ? 'page' : undefined} href="/admin/members">전체 회원</Link><Link aria-current={status === 'full' ? 'page' : undefined} href="/admin/members?status=full">정회원</Link><Link aria-current={status === 'associate' ? 'page' : undefined} href="/admin/members?status=associate">준회원</Link></nav>
    <form action="/admin/members" className={styles.search}><label htmlFor="member-search">회원 검색</label><div><input id="member-search" name="q" defaultValue={q} placeholder="아이디 또는 전화번호" maxLength={40} />{status !== 'all' && <input type="hidden" name="status" value={status} />}<button type="submit">검색</button></div></form>
    <section className={styles.card} aria-label="회원 목록"><div className={styles.cardHeader}><h2>회원 목록</h2><span>{q ? `“${q}” 검색 결과` : `${page}페이지`}</span></div>
      {members.length ? <div className={styles.tableWrap}><table><thead><tr><th>아이디</th><th>등급</th><th>전화번호</th><th>가입일</th><th>상세</th></tr></thead><tbody>{members.map(member => <tr key={member.id}><td>{member.username}</td><td><span className={member.membership_status === 'full' ? styles.fullBadge : styles.associateBadge}>{member.membership_status === 'full' ? '정회원' : '준회원'}</span></td><td>{member.phone}</td><td>{new Date(member.created_at).toLocaleDateString('ko-KR', { timeZone: 'Asia/Seoul' })}</td><td><Link href={`/admin/members/${member.id}`}>보기</Link></td></tr>)}</tbody></table></div> : <p className={styles.empty}>표시할 회원이 없습니다.</p>}
    </section>
    <nav className={styles.pagination} aria-label="회원 목록 페이지">{page > 1 && <Link href={href(page - 1)}>이전</Link>}<span>{page}페이지</span>{hasNext && <Link href={href(page + 1)}>다음</Link>}</nav>
  </main>
}
