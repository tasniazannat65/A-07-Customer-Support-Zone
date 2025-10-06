import React from 'react';

const Resolved = ({ticket}) => {
    
    
    return (
        <div className='bg-[#02a53b21] rounded-sm p-2 mb-3 shadow-sm'>
            <h1 className='text-[#001931] font-medium text-lg'>{ticket.title}</h1>
            <p className='text-[#02A53B]'>✔️ Completed</p>
            
            
        </div>
    );
};

export default Resolved;