import React from 'react'
import Sidebar from './Sidebar'
import Navbar from '../pages/Navbar'
import { FaArrowTrendDown, FaArrowTrendUp, FaShop } from 'react-icons/fa6'
import { LuFilter, LuPlus, LuSearch } from 'react-icons/lu'
import { MdBlockFlipped, MdOutlineCalendarMonth } from 'react-icons/md'
import { BiMessageError, BiSolidMessageAltCheck } from 'react-icons/bi'
import { RiPassPendingLine } from 'react-icons/ri'

const Admin = () => {
  return (
    <div className='bg-[#d7e3ef] min-h-screen flex'>
      
      {/* Sidebar */}
      <div className='w-[20%] p-2'>
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className='w-[80%] flex flex-col'>
        
        {/* Navbar */}
        <div className='p-2'>
          <Navbar />
        </div>

        {/* Dashboard Content */}
        

        <div className=' p-4'>
            <h1 className='text-3xl font-bold mt-8 ml-4'> Admin Dashboard</h1>

            <div className='  mt-8 bg-[#e8f1f5] rounded-lg border border-white p-4' >

                  <h1 className='text-xl font-medium '>Business Overview </h1>
                <div className='grid grid-cols-3 gap-8 mt-6' >
                    

                    {/*  CARD NO 1 */}

                    <div className=' bg-[#ffffff]  p-4 rounded-lg border border-white shadow-md '>

                        <div className='flex justify-around'>
                            <div className='flex flex-col '> 
                                <h1 className='text-[#605f62] font-medium' >Total Businesses</h1>
                                <h1 className='text-2xl font-bold'> 223 </h1>
                            </div>

                            <div className='bg-[#c3f1f2] w-12 h-12 rounded-lg flex items-center justify-center '>
                                <p className='text-[#25889d]'><FaShop size={24} /></p>
                            </div>
                        </div>

                        <h1 className='flex gap-2 items-center justify-center mt-6 font-medium text-[#8d8d8f ]'><span className='flex text-[#1bac2c] items-center   gap-2'><FaArrowTrendUp     size={20} />8.3%</span>Up from Yesterday</h1>

                    </div>

                    {/* card no 2 */}


                    

                    <div className=' bg-[#ffffff]  p-4 rounded-lg border border-white shadow-md '>

                        <div className='flex justify-around'>
                            <div className='flex flex-col '> 
                                <h1 className='text-[#605f62] font-medium'>Monthly Revenue</h1>
                                <h1 className='text-2xl font-bold'> 80,000 </h1>
                            </div>

                            <div className='bg-[#c3f1f2] w-12 h-12 rounded-lg flex items-center justify-center '>
                                <p className='text-[#25889d]'><MdOutlineCalendarMonth size={24} /></p>
                            </div>
                        </div>

                        <h1 className='flex gap-2 items-center justify-center mt-6 font-medium'><span className='flex text-[#1bac2c] items-center   gap-2'><FaArrowTrendUp     size={20} />1.8%</span>Up from Yesterday</h1>

                    </div>




                    {/* card 3 */}



                    

                    <div className=' bg-[#ffffff]  p-4 rounded-lg border border-white shadow-md '>

                        <div className='flex justify-around'>
                            <div className='flex flex-col '> 
                                <h1  className='text-[#605f62] font-medium'>Active Subscriptions</h1>
                                <h1 className='text-2xl font-bold'> 214 </h1>
                            </div>

                            <div className='bg-[#c3f1f2] w-12 h-12 rounded-lg flex items-center justify-center '>
                                <p className='text-[#25889d]'><BiSolidMessageAltCheck  size={24} /></p>
                            </div>
                        </div>

                        <h1 className='flex gap-2 items-center justify-center mt-6 font-medium'><span className='flex text-[#1bac2c] items-center   gap-2'><FaArrowTrendUp     size={20} />1.3%</span>Up from past week</h1>

                    </div>

                    {/* card3 */}


                    

                    <div className=' bg-[#ffffff]  p-4 rounded-lg border border-white shadow-md '>

                        <div className='flex justify-around'>
                            <div className='flex flex-col '> 
                                <h1 className='text-[#605f62] font-medium'>Support Tickets</h1>
                                <h1 className='text-2xl font-bold'> 154 </h1>
                            </div>

                            <div className='bg-[#c3f1f2] w-12 h-12 rounded-lg flex items-center justify-center '>
                                <p className='text-[#25889d]'><BiMessageError  size={24} /></p>
                            </div>
                        </div>

                        <h1 className='flex gap-2 items-center justify-center mt-6 font-medium'><span className='flex text-red-600 items-center   gap-2'><FaArrowTrendDown     size={20} />4.3%</span>Down from Yesterday</h1>

                    </div>

                    {/* card 4  */}



                    

                    <div className=' bg-[#ffffff]  p-4 rounded-lg border border-white shadow-md '>

                        <div className='flex justify-around'>
                            <div className='flex flex-col '> 
                                <h1 className='text-[#605f62] font-medium'>Block Users</h1>
                                <h1 className='text-2xl font-bold'> 45 </h1>
                            </div>

                            <div className='bg-[#c3f1f2] w-12 h-12 rounded-lg flex items-center justify-center '>
                                <p className='text-[#25889d]'><MdBlockFlipped   size={24} /></p>
                            </div>
                        </div>

                        <h1 className='flex gap-2 items-center justify-center mt-6 font-medium'><span className='flex text-[#1bac2c] items-center   gap-2'><FaArrowTrendUp     size={20} />4.3%</span>Up from Yesterday</h1>

                    </div>


                    {/* card 6 */}


                    

                    <div className=' bg-[#ffffff]  p-4 rounded-lg border border-white shadow-md '>

                        <div className='flex justify-around'>
                            <div className='flex flex-col '> 
                                <h1 className='text-[#605f62] font-medium'>Pending Request</h1>
                                <h1 className='text-2xl font-bold'> 29</h1>
                            </div>

                            <div className='bg-[#c3f1f2] w-12 h-12 rounded-lg flex items-center justify-center '>
                                <p className='text-[#25889d]'><RiPassPendingLine size={24} /></p>
                            </div>
                        </div>

                        <h1 className='flex gap-2 items-center justify-center mt-6 font-medium'><span className='flex text-red-600 items-center   gap-2'><FaArrowTrendDown     size={20} />4.3%</span>Down from Yesterday</h1>

                    </div>

                 </div>
            </div>

            {/* All Branches Section  */}

            <div className='bg-[#e3edf2] mt-4 rounded-lg border p-4  border-white '>

              <div className='flex justify-between items-center p-4'>

                <h1>All Brches </h1>


                 {/* search , filter ,add new region buttons  */}
                <div className='flex  gap-3'>
                    <button className='flex px-4 py-1  bg-[#f5f5f5] border border-white text-lg  rounded-lg  items-center gap-2 ' ><LuSearch/>Search</button>
                    <button className='flex px-4 py-1  bg-[#f5f5f5] border border-white text-lg  rounded-lg  items-center gap-2 ' ><LuFilter/>Filter</button>
                    <button className='flex px-4 py-1  bg-[#f5f5f5] border border-white text-lg  rounded-lg  items-center gap-2 ' ><LuPlus/>Add New Region</button>
                  </div>


              </div>

               
              <div className=' bg-white p-4 rounded-lg border border-white shadow-md '>


                <div className='flex justify-between items-center p-4'>

                <h1 className='text-xl font-bold'>Islamabad </h1>


                 {/* search , filter ,add new region buttons  */}
                <div className='flex  gap-3'>
                    <button className='flex px-4 py-1  bg-[#f5f5f5] border border-white text-lg  rounded-lg  items-center gap-2 ' ><LuSearch/>Search</button>
                    <button className='flex px-4 py-1  bg-[#f5f5f5] border border-white text-lg  rounded-lg  items-center gap-2 ' ><LuFilter/>Filter</button>
                    <button className='flex px-4 py-1  bg-[#f5f5f5] border border-white text-lg  rounded-lg  items-center gap-2 ' ><LuPlus/>Add New Region</button>
                  </div>


              </div>
                    
              </div>

            </div>
        </div>
      </div>

    </div>
  )
}

export default Admin