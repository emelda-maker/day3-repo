import React from 'react'
import Header from '../components/Header'

const Home = () => {
  return (
   <div>
    <Header />
    <div style={{
      background:"url('./5-image.jpg')",
      backgroundPosition:"center",
      backgroundSize:"cover"
      }} className='h-[100vh] flex justify-center items-center'>
        <div className=''>
      <h1 className='text-3xl font-bold text-shadow-2xs flex-column'>EMELDA'S DESIGN</h1>
      <p className='text-3xl  text-shadow-2xs '>renewed me, renewed minds</p>
      </div>
    </div>
   </div>
  )
}

export default Home