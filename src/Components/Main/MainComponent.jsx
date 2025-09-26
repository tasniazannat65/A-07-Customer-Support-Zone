import React, { Suspense, useState } from 'react';
import Banner from './Banner/Banner';
import TicketsContainer from './CustomerTickets/TicketsContainer';
import TicketsStatus from './TicketStatus/TicketsStatus';
import Container from '../Container';

const ticketsPromise = fetch('/tickets.json')
.then(res=> res.json())

const MainComponent = () => {
    const [selectedProgress, setSelectedProgress] = useState([]);
    const removeProgressTask = (ticket)=>{
        const filteredTask = selectedProgress.filter(resolved=>resolved.id !== ticket.id)
       setSelectedProgress(filteredTask)
    }
    return (
        <div className='bg-gray-200 inter-font'>
            
            <Banner selectedProgress={selectedProgress}></Banner>
            <Container>
                 <div className='grid grid-cols-1 lg:grid-cols-10 gap-5'>
                <div className='col-span-1 lg:col-span-8 order-2 lg:order-1'>
                     <Suspense fallback={<p>loading...</p>}>
                <TicketsContainer ticketsPromise={ticketsPromise}
                
                selectedProgress={selectedProgress}
                setSelectedProgress={setSelectedProgress}
                
                ></TicketsContainer>
            </Suspense>
                </div>
                <div className='col-span-1 lg:col-span-2 order-1 lg:order-2 '>
                        <TicketsStatus selectedProgress={selectedProgress}
                        removeProgressTask={removeProgressTask}
                        ></TicketsStatus>

                </div>
             
                
            
            
             

             </div>
            </Container>

              
           
            
        </div>
    );
};

export default MainComponent;