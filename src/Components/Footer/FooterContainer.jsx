import React from 'react';
import Container from '../Container';
import twitterImg from '../../assets/Group.png'
import linkedinImg from '../../assets/fi_145807.png'
import facebookImg from '../../assets/fi_5968764.png'
import emailImg from '../../assets/Vector.png'

const FooterContainer = () => {
    return (
        <footer className='bg-black inter-font'>
             <Container>
           <div className='grid grid-cols-1  lg:grid-cols-5 py-10 lg:py-20 gap-y-10 lg:gap-y-0'>
             
                <div className='w-[320px] h-[180px] space-y-3'>
                    <h3 className='font-bold text-2xl text-white'>CS — Ticket System</h3>
                    <p className='text-[#A1A1AA]'>CS — Ticket System streamlines customer support by tracking issues, assigning tasks, and monitoring resolutions, ensuring efficient communication between users and support teams for fast, organized, and transparent problem-solving.


                </p>
                </div>
                <div className='lg:ml-24 space-y-3'>
                    <h3 className='text-xl font-medium text-white'>Company</h3>
                    <ul className='text-[#A1A1AA] space-y-3'>
                        <li>About Us</li>
                        <li>Our Mission</li>
                        <li>Contact Saled</li>
                    </ul>
                </div>
                <div className='space-y-3 lg:ml-24'>
                    <h3 className='text-xl font-medium text-white'>Services</h3>
                     <ul className='text-[#A1A1AA] space-y-3'>
                        <li>Products & Services</li>
                        <li>Customer Stories</li>
                        <li>Download Apps</li>
                    </ul>
                </div>
                <div className='space-y-3 lg:ml-24'>
                    <h3 className='text-xl font-medium text-white'>Information</h3>
                     <ul className='text-[#A1A1AA] space-y-3'>
                        <li>Privacy Policy</li>
                        <li>Terms & Conditions</li>
                        <li>Join Us</li>
                    </ul>
                </div>
                 <div className='space-y-3 lg:ml-20'>
                    <h3 className='text-xl font-medium text-white'>Social Links</h3>
                     <ul className='text-[#A1A1AA] space-y-3'>
                        <li className='flex space-x-2'><img className=' w-5 h-5' src={twitterImg} alt="twitter" />
                            <span>@CS — Ticket System</span></li>
                        <li className='flex space-x-2'><img className=' w-5 h-5' src={linkedinImg} alt="linkedin" />
                            <span>@CS — Ticket System</span></li>
                        <li className='flex space-x-2'><img className=' w-5 h-5' src={facebookImg} alt="facebook" />
                           <span> @CS — Ticket System</span></li>
                        <li className='flex space-x-2'><img className=' w-5 h-5' src={emailImg} alt="email" />
                            <span>support@cst.com</span></li>
                    </ul>
                </div>

                
            
           </div>
            <div className='border-t-2'>
                    <p className='text-[#FAFAFA] text-center pt-5 pb-5'>© 2025 CS — Ticket System. All rights reserved.</p>
                </div>
           </Container>
          
            
        </footer>
    );
};

export default FooterContainer;