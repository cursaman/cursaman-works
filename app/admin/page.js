import Brand from '../brand'
import Breakdown from '../breakdown'
import Link from 'next/link'
import { db, dbCount } from '../../lib/db'
import styles from './members.module.css'

export default async function AdminDashboard() {
  const [totalMembers, fullMembers, associateMembers, recent] = await Promise.all([
    dbCount('cursaman_users?select=id&limit=1'),
    dbCount('cursaman_users?select=id&membership_status=eq.full&limit=1'),
    dbCount('cursaman_users?select=id&membership_status=eq.associate&limit=1'),
    db('cursaman_users?select=id,username,phone,membership_status,created_at&order=created_at.desc&limit=5'),
  ])

  return <main className={styles.page}>
    <header className={styles.header}><div><Link className={styles.brand + ' cwDark'} href="/"><Brand/></Link><p className={styles.eyebrow}>관리자</p><h1>회원 대시보드</h1><p>회원 현황과 최근 가입 내역을 확인합니다.</p></div><Link className={styles.back} href="/account">내 계정</Link></header>
    <section className={styles.stats} aria-label="회원 통계"><article><span>전체 회원</span><strong>{totalMembers.toLocaleString('ko-KR')}</strong><small>명</small></article><Link href="/admin/members?status=full"><span>정회원</span><strong>{fullMembers.toLocaleString('ko-KR')}</strong><small>명</small></Link><Link href="/admin/members?status=associate"><span>준회원</span><strong>{associateMembers.toLocaleString('ko-KR')}</strong><small>명</small></Link></section>
    <Breakdown members first={fullMembers} second={associateMembers}/>
    <section className={styles.card}><div className={styles.cardHeader}><h2>최근 가입 회원</h2><Link href="/admin/members">전체 회원 보기</Link></div>{recent.length ? <div className={styles.tableWrap}><table><thead><tr><th>아이디</th><th>등급</th><th>전화번호</th><th>가입일</th><th>상세</th></tr></thead><tbody>{recent.map(member => <tr key={member.id}><td>{member.username}</td><td><span className={member.membership_status === 'full' ? styles.fullBadge : styles.associateBadge}>{member.membership_status === 'full' ? '정회원' : '준회원'}</span></td><td>{member.phone}</td><td>{new Date(member.created_at).toLocaleDateString('ko-KR', { timeZone: 'Asia/Seoul' })}</td><td><Link href={`/admin/members/${member.id}`}>보기</Link></td></tr>)}</tbody></table></div> : <p className={styles.empty}>아직 가입한 회원이 없습니다.</p>}</section>
  </main>
}
