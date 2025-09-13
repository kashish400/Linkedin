import React, { useState } from 'react'
import "./navbar2.css";
const Navbar2 = () => {

  const[dropdown,setDropDown]=useState(false)
  return (
    <div className="bg-white h-13 flex justify-between py-1 px-5 xl:px-50 fixed top-0 w-[100%] z-1000">
      <div className='flex gap-2 items-center'>
        <div>
          <img className="w-8 h-8" src={'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/LinkedIn_logo_initials.png/960px-LinkedIn_logo_initials.png'} alt="logo" />
        </div>
        <div className='relative'>
          <input className="searchInput w-70 bg-gray-100 rounded-sm h-10 px-4" placeholder="Search"/>

          {
            dropdown && <div className='absolute w-88 left-0 bg-gray-200'>
            <div className="flex mb-1 gap-2 items-center cursor-pointer">
              <div> <img className="w-10 h-10 border-gray-200 rounded-full" src="https://plus.unsplash.com/premium_photo-1669782051654-f8805ea71993?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2luZ2xlJTIwcGVyc29ufGVufDB8fDB8fHww" alt="" /></div>
              <div>Danish</div>
            </div>
            ``
          </div>
          }
        </div>
      </div>
    </div>
  )
}

export default Navbar2
