
// components/CourseDetail.jsx
import React from "react";
import PropTypes from "prop-types";

export default function CourseDetail({ course, onEnroll }) {
  const lang = typeof window !== 'undefined' && (localStorage.getItem('lang') || 'en');
  const isRtl = lang.startsWith("ar");

  return (
    <div dir={isRtl ? "rtl" : "ltr"} style={{minHeight:'80vh',background:'#F7F9FC',padding:24}}>
      <div style={{maxWidth:1100,margin:'0 auto'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20}}>
          <div style={{display:'flex',gap:12,alignItems:'center'}}>
            <div style={{width:64,height:64,background:'#eee',borderRadius:8}}></div>
            <div>
              <h1 style={{margin:0}}>{lang.startsWith('ar') ? course.title_ar || course.title : course.title}</h1>
              <div style={{color:'#6b7280'}}>{'By '+course.teacher_name}</div>
            </div>
          </div>
          <div style={{display:'flex',gap:12,alignItems:'center'}}>
            <div style={{textAlign:'right'}}>
              <div style={{color:'#6b7280'}}>Price</div>
              <div style={{fontWeight:700}}>{course.price? '$'+course.price : 'Free'}</div>
            </div>
            <button onClick={()=>onEnroll && onEnroll(course.id)} style={{background:'#0B5FFF',color:'#fff',padding:'8px 14px',borderRadius:8}}>Enroll</button>
          </div>
        </div>

        <div style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:20}}>
          <div style={{background:'#fff',padding:16,borderRadius:12}}>
            <div style={{background:'#071037',height:360,borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',color:'#fff'}}>Video preview</div>
            <div style={{marginTop:12}}>
              <h3>About this course</h3>
              <p>{lang.startsWith('ar') ? course.description_ar || course.description : course.description}</p>
            </div>
            <div style={{marginTop:8}}>
              <h4>Curriculum</h4>
              {course.modules && course.modules.map(m=>(
                <div key={m.id} style={{border:'1px solid #e6edf3',padding:10,borderRadius:8,marginBottom:8}}>
                  <div style={{fontWeight:600}}>{lang.startsWith('ar')?m.title_ar||m.title:m.title}</div>
                  <div style={{color:'#6b7280',fontSize:13}}>{m.lessons?.length || 0} lessons</div>
                </div>
              ))}
            </div>
          </div>

          <aside style={{display:'flex',flexDirection:'column',gap:12}}>
            <div style={{background:'#fff',padding:12,borderRadius:12}}>
              <div style={{color:'#6b7280'}}>Level</div>
              <div style={{fontWeight:600}}>All levels</div>
              <div style={{marginTop:8,color:'#6b7280'}}>Duration</div>
              <div>{course.total_duration || '-'}</div>
            </div>
            <div style={{background:'#fff',padding:12,borderRadius:12}}>
              <h4 style={{margin:0}}>Instructor</h4>
              <div style={{display:'flex',gap:8,alignItems:'center',marginTop:8}}>
                <div style={{width:48,height:48,borderRadius:'50%',background:'#eee'}}></div>
                <div>
                  <div style={{fontWeight:600}}>{course.teacher_name}</div>
                  <div style={{color:'#6b7280',fontSize:13}}>Short bio</div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div style={{marginTop:20,background:'#fff',padding:12,borderRadius:12}}>
          <div style={{borderBottom:'1px solid #e6edf3',paddingBottom:8,marginBottom:8,display:'flex',gap:12}}>
            <div style={{paddingBottom:6,borderBottom:'2px solid #0B5FFF'}}>Discussion</div>
            <div style={{color:'#6b7280'}}>Reviews</div>
            <div style={{color:'#6b7280'}}>FAQ</div>
          </div>
          <p style={{color:'#6b7280'}}>Join the discussion below.</p>
        </div>
      </div>
    </div>
  )
}

CourseDetail.propTypes = { course: PropTypes.object.isRequired, onEnroll: PropTypes.func }
