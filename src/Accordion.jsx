import React, { useState } from 'react'
import './Accordion.css'

const Accordion = () => {

 let [value,setvalue] = useState([{title:"About",con:"Kerala is a state in southwestern India known as Gods Own Country for its lush tropical landscape, which includes backwaters, beaches, and hill stations like Munnar. ",iscom:false},{title:"Tourism",con:"Kerala tourism is known for its tranquil backwaters, pristine beaches, and lush tea plantations, earning it the nickname God's Own Country.",iscom:false},{title:"Culture",con:"The Rich Culture Of Kerala: Art Forms, Dance, Festivals, Food ...Kerala's culture is a blend of Indian and Dravidian influences, characterized by classical performing arts like Kathakali and Mohiniyattam, its own martial art, Kalaripayattu, and a variety of vibrant festivals such as Onam and Vishu.",iscom:false}])
let [index,setindex] = useState(null)
// let [drop,setdrop] = useState("")

let HandleDrop = (indx)=>{

setindex(prev=>prev==null ? indx:null)

// if (index==null) {
//   setindex(indx)
// }
// else{
//    setindex(null)
// }

}
// console.log(drop);



  return (
    <>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw==" crossorigin="anonymous" referrerpolicy="no-referrer" />
   <div className="mn">
     <div className='main'>
    <h1>Kerala </h1>
    {value.map((val,ind)=>(    
      <>
       <div className='sub' key={ind}>
        <span className='title'>{val.title}</span>
       <button onClick={()=>HandleDrop(ind)}>{ind==index ? <i class="fa-solid fa-chevron-up"></i>:<i class="fa-solid fa-chevron-down"></i>}</button>
      
       
       </div>
        <div className='con'>
          {ind==index && <span className='value'>{val.con}</span>}
        </div>
      </>
        ))}
     </div>
   </div>
  </>
  )
}

export default Accordion