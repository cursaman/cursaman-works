import Brand from '../../../brand'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { db } from '../../../../lib/db'
import MembershipForm from './membership-form'
import styles from '../../members.module.css'

export default async function MemberDetail({ params }) {
  const { id } = await params
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) notFound()
  const rows = await db(`cursaman_users?id=eq.${id}&select=id,username,phone,membership_status,created_at&limit=1`)
  const member = rows[0]
  if (!member) notFound()
  return <main className={styles.page}><header className={styles.header}><div><Link className={styles.brand + ' cwDark'} href="/"><Brand/></Link><p className={styles.eyebrow}>관리자 · 회원 상세</p><h1>{member.username}</h1></div><Link className={styles.back} href="/admin/members">목록으로</Link></header><section className={styles.card}><h2>회원 정보</h2><dl className={styles.details}><div><dt>아이디</dt><dd>{member.username}</dd></div><div><dt>등급</dt><dd><span className={member.membership_status === 'full' ? styles.fullBadge : styles.associateBadge}>{member.membership_status === 'full' ? '정회원' : '준회원'}</span></dd></div><div><dt>전화번호</dt><dd>{member.phone}</dd></div><div><dt>가입일</dt><dd>{new Date(member.created_at).toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })}</dd></div><div><dt>회원 ID</dt><dd>{member.id}</dd></div></dl><MembershipForm id={member.id} currentStatus={member.membership_status} /></section></main>
}
