import Link from 'next/link';
export default function Courses(){
  const sample = [{id:1, title:'Intro to Python', title_ar:'مقدمة في بايثون'}];
  return (
    <div style={{padding:24}}>
      <h2>Courses</h2>
      <ul>
        {sample.map(c=>(
          <li key={c.id}><Link href={'/courses/'+c.id}>{c.title} / {c.title_ar}</Link></li>
        ))}
      </ul>
    </div>
  )
}
