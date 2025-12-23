import React from 'react'
import { assets } from '../assets/assets'

const Header = () => {
  return (
    <div>
        {/* ------------left side---------- */}
             <div>
               <p>
                book appointement <br /> With Trusted Doctors
               </p>
                 <div>
                    <img src={assets.group_profiles} alt="" />
                    <p>simply browse through our extensive list of trusred doctor, <br /> shedule your appointment hassle-free.</p>
                 </div>
                 <a href="">
                    book appointement <img src={assets.arrow_icon} alt="" />
                 </a>
             </div>  

        {/* ------------right side---------- */}
             <div>
                <img src={assets.header_image} alt="" />
             </div>
    </div>
  )
}

export default Header