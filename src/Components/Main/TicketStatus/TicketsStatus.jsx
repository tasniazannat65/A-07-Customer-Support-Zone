import React from 'react';
import TicketStatus from './TicketStatus';


const TicketsStatus = ({selectedProgress}) => {
      
    
    return (
        
           
             <aside>

                   
                
                <h1 className='font-semibold text-2xl text-[#34485A] mb-4'>Task Status</h1>

                   
              <div className='bg-white p-2 rounded-sm  shadow-sm'>
                {
                    selectedProgress.length===0 ? <p className='text-[#627382] text-center'>No task in progress.Select a ticket to add to Task Status</p>: selectedProgress.map(ticket=> <TicketStatus key={ticket.id} ticket={ticket}></TicketStatus>)
                }
            
                
              </div>
              <h1 className='font-semibold text-2xl text-[#34485A] mt-4 mb-4'>Resolved Task</h1>
              <div className='bg-white p-4 rounded-sm  shadow-sm'>
                <p className='text-[#627382] text-center'>No resolved tasks yet.</p>
              </div>

               
            
            </aside>
         
           
           

        
    );
};

export default TicketsStatus;
