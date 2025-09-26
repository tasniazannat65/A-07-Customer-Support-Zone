import React, { use } from 'react';
import TicketsCard from './TicketsCard';


const TicketsContainer = ({ticketsPromise,  selectedProgress, setSelectedProgress}) => {
    const ticketsData = use(ticketsPromise)
    
    return (
        <div>
       
              <h1 className='font-semibold text-2xl text-[#34485A] mb-4'>Customer Tickets</h1>
             <div className='grid grid-cols-1 lg:grid-cols-2 gap-5 pb-20'>
              {
                ticketsData.map(ticket=> <TicketsCard key={ticket.id} ticket={ticket}
                   
                    selectedProgress={selectedProgress}
                    setSelectedProgress={setSelectedProgress}
                   
                
                ></TicketsCard>)
            }
          </div>
         
            
        </div>
    );
};

export default TicketsContainer;