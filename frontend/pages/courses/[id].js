import CourseDetail from '../../components/CourseDetail';
export default function CoursePage(){
  const course = {
    id:1,
    title:'Intro to Python',
    title_ar:'مقدمة في بايثون',
    cover:'',
    preview_video:'',
    description:'Learn Python basics.',
    description_ar:'تعلم أساسيات بايثون.',
    teacher_name:'Dr. Ahmed',
    modules:[
      {id:1,title:'Module 1',title_ar:'الوحدة 1',lessons:[{id:1,title:'Lesson 1',title_ar:'الدرس 1',duration:'12:00'}]}
    ],
    price:0,
    reviews_count:12,
    total_duration:'2h'
  };
  const onEnroll = (id)=>{ alert('Enrolled in '+id) }
  return <CourseDetail course={course} onEnroll={onEnroll} />
}
