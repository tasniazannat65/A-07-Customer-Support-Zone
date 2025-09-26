import React from 'react';

const TicketStatus = ({ticket, removeProgressTask}) => {
    const handleRemoveProgress =() =>{
        removeProgressTask(ticket)
    }
   
    return (
        <div className='mb-3 bg-gray-200 p-2 rounded-sm shadow-sm'>
            <h1 className='text-[#001931] font-medium text-lg mb-2 text-center'>{ticket.title}</h1>
            <button onClick={handleRemoveProgress} className='btn font-semibold text-white bg-[#02A53B] rounded-sm px-4 py-3 w-full'>Complete</button>
        </div>
    );
};

export default TicketStatus;