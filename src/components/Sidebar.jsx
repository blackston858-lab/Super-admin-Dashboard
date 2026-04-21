import React from 'react'
 
const Sidebar = () => {
  return (
    <div  >
      <div className='bg-[#d7e3ef] border  rounded-2xl  border-[white]  flex flex-col items-center justify-start  h-screen  px-2 '>
         <div className='w-20 mt-4 h-20 mb-8'>
          <img src="./logo.png" alt="logo"/>
         </div>

         <div className='space-y-2 flex flex-col justify-center  '>

          <h1 className='bg-white px-3 py-2 text-[18px]  font-medium hover:border-white  hover:text-white  duration-300 transition-all  hover:bg-[#25889d] rounded-xl'>Dashboard</h1>
          <h1 className='bg-white px-3 py-2 text-[18px]   font-medium hover:border-white  hover:text-white  duration-300 transition-all  hover:bg-[#25889d] rounded-xl'>Plan Management</h1>
          <h1 className='bg-white px-3 py-2 text-[18px]   font-medium hover:border-white  hover:text-white  duration-300 transition-all  hover:bg-[#25889d] rounded-xl'>Business Management</h1>
          <h1 className='bg-white px-3 py-2 text-[18px]   font-medium hover:border-white  hover:text-white  duration-300 transition-all  hover:bg-[#25889d] rounded-xl'>Global Setting</h1>
          <h1 className='bg-white px-3 py-2 text-[18px]   font-medium hover:border-white  hover:text-white  duration-300 transition-all  hover:bg-[#25889d] rounded-xl'>Support </h1>
           
         </div>

      </div>
      </div>
  )
}

export default Sidebar
