import React from 'react';
import bgImg1 from '../../../assets/vector1.png'
import Container from '../../Container';
import bgImg2 from '../../../assets/Group1.png'

const Banner = ({selectedProgress, resolvedProgress}) => {
    return (
       <div>
       <Container>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-5 py-20'>
            <div className='bg-linear-to-r from-[#632EE3] to-[#9F62F2]  rounded-lg relative overflow-hidden h-60 lg:h-80'>
                <div className='flex justify-between items-center  '>
                    <img className=' absolute top-0 left-0 w-[120px] lg:w-[250px] h-full object-cover' src={bgImg1} alt="bg-image1" />
                <img className='  absolute top-0 right-0 w-[120px] lg:w-[250px] h-full object-cover' src={bgImg2} alt="bg-image2" />
                </div>
             <div className='relative z-10 h-full flex flex-col justify-center items-center'>
                   <h2 className='text-white text-2xl'>In-Progress</h2>
                <span className='text-white font-semibold text-6xl'>{selectedProgress.length}</span>
             </div>
            </div>
            <div className='bg-linear-to-r from-[#54CF68] to-[#00827A]  rounded-lg relative overflow-hidden h-60 lg:h-80'>
                <div className='flex justify-between items-center '>
                    <img className='absolute top-0 left-0 w-[120px] lg:w-[250px] h-full object-cover' src={bgImg1} alt="bg-image1" />
            
                <img className='absolute top-0 right-0 w-[120px] lg:w-[250px] h-full object-cover' src={bgImg2} alt="bg-image2" />
                </div>
               <div className='relative z-10 h-full flex flex-col justify-center items-center'>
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