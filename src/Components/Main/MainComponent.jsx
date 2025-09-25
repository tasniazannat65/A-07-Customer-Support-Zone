import React, { Suspense } from 'react';
import Banner from './Banner/Banner';
import TicketsContainer from './CustomerTickets/TicketsContainer';

const ticketsPromise = fetch('/tickets.json')
.then(res=> res.json())

const MainComponent = () => {
    return (
        <div className='bg-gray-200 inter-font'>
            
            <Banner></Banner>
             <div className='grid col-span-10'>
                 <Suspense fallback={<p>loading...</p>}>
                <TicketsContainer ticketsPromise={ticketsPromise}></TicketsContainer>
            </Suspense>
          

             </div>

              
           
            
        </div>
    );
};

export default MainComponent;