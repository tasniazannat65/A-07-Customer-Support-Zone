import React from 'react';
import bgImg1 from '../../../assets/vector1.png'
import Container from '../../Container';
import bgImg2 from '../../../assets/Group1.png'

const Banner = ({selectedProgress, resolvedProgress}) => {
    return (
       <div>
       <Container>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-5 py-20'>
            <div className='bg-linear-to-r from-[#632EE3] to-[#9F62F2]  rounded-lg relative z-0'>
                <div className='flex justify-between items-center  '>
                    <img className='object-cover ' src={bgImg1} alt="bg-image1" />
                <img className=' object-cover' src={bgImg2} alt="bg-image2" />
                </div>
             <div className='absolute inset-0 z-10 flex flex-col justify-center items-center'>
                   <h2 className='text-white text-2xl'>In-Progress</h2>
                <span className='text-white font-semibold text-6xl'>{selectedProgress.length}</span>
             </div>
            </div>
            <div className='bg-linear-to-r from-[#54CF68] to-[#00827A]  rounded-lg relative z-0'>
                <div className='flex justify-between items-center '>
                    <img className='object-cover' src={bgImg1} alt="bg-image1" />
            
                <img className='object-cover' src={bgImg2} alt="bg-image2" />
                </div>
               <div className='absolute inset-0 z-10 flex flex-col justify-center items-center'>
                 <h2 className='text-white text-2xl'>Resolved</h2>
                <span className='text-white font-semibold text-6xl'>{resolvedProgress.length}</span>
               </div>
            </div>
        </div>
       </Container>
       </div>
    );
};

export default Banner;