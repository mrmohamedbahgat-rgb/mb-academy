import Link from 'next/link';
export default function Home(){
  return (
    <div style={{fontFamily:'Inter, Roboto, Cairo, Noto Sans',padding:24}}>
      <h1>MB Edu smart Academy</h1>
      <p>Welcome — demo frontend. Use the provided Course page to view components.</p>
      <ul>
        <li><Link href='/courses'>Courses list</Link></li>
        <li><Link href='/login'>Login</Link></li>
      </ul>
    </div>
  )
}
