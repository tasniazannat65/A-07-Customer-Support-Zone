import React from 'react';
import TicketStatus from './TicketStatus';
import Resolved from './Resolved';


const TicketsStatus = ({selectedProgress, removeProgressTask}) => {
      
    
    return (
        
           
             <aside>

                   
                
                <h1 className='font-semibold text-2xl text-[#34485A] mb-4'>Task Status</h1>

                   
              <div className='bg-white p-2 rounded-sm  shadow-sm'>
                {
                    selectedProgress.length===0 ? <p className='text-[#627382] text-center'>No task in progress.Select a ticket to add to Task Status</p>: selectedProgress.map(ticket=> <TicketStatus key={ticket.id} ticket={ticket}
                        removeProgressTask={removeProgressTask}
                    
                    ></TicketStatus>)
                }
            
                
              </div>
              <h1 className='font-semibold text-2xl text-[#34485A] mt-4 mb-4'>Resolved Task</h1>
              <div className='bg-white p-4 rounded-sm  shadow-sm'>
                {
                    selectedProgress.length === 0 ? <p className='text-[#627382] text-center'>No resolved tasks yet.</p> : selectedProgress.map( ticket=> <Resolved key={ticket.id} ticket={ticket}
                        removeProgressTask={removeProgressTask}
                    
                    ></Resolved>)
                }
              </div>

               
            
            </aside>
         
           
           

        
    );
};

export default TicketsStatus;
