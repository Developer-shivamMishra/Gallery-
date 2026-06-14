import axios from 'axios'
import React, { useEffect, useState } from 'react'
import PrevAndNext from './components/PrevAndNext'

const App = () => {
const [userData ,setUserData] = useState([])
const [index , setIndex] = useState(1)
  const  getUserdata = async ()=>{
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=20`);
    setUserData(response.data)
    console.log(response.data);
    
  }

  useEffect(()=>{
     getUserdata()
  },[index])

  let printUserData = <h1 className='text-white'>No user Available</h1>

  if(userData.length > 0){
    printUserData = userData.map((elem,indx)=>{
      return <a href={elem.url} target='_blank'>
        <div key={indx} className='h-40 w-44 '>

       <img className='h-full w-full object-cover rounded-xl pb-3' src={elem.download_url} alt="" /> 
       <h1 className='text-white text-center'>{elem.author}</h1>
      </div>
      </a>
    })
  }

  return (
   <>
<div className='photos flex gap-10 flex-wrap '>
        {printUserData}
       </div>

      <PrevAndNext  index ={index} setIndex = {setIndex}/>
  </>
  )
}

export default App
