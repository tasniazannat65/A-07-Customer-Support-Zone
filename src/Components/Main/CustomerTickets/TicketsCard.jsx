import React from 'react';
import calenderImg from '../../../assets/ri_calendar-line.png'
import { toast } from 'react-toastify';


const TicketsCard = ({ticket,  selectedProgress, setSelectedProgress}) => {
    const handleProgress = (ticket) =>{
        
        setSelectedProgress([...selectedProgress, ticket]);
        
       
    
       if(selectedProgress){
         toast.success('In Progress!!');
         return;
       }
        

    }
    return (
               <div onClick={()=>handleProgress(ticket)}  className=' rounded-sm bg-white shadow-sm p-4 space-y-3 cursor-pointer'>
            <div className='flex justify-between items-center'>
                <h3 className='text-[#001931] font-medium text-lg'>{ticket.title}</h3>
             <div className={`flex items-center font-medium btn rounded-full ${ticket.status==='Open' ? 'text-[#0B5E06] bg-[#B9F8CF]' : ticket.status==='In Progress' ? 'text-[#9C7700] bg-[#F8F3B9]' : ticket.status==='New' ? 'text-[#F83044] bg-[#f8304461]' : ticket.status==='Pending' ? 'text-[#e56717] bg-[#ffa50069]' : ''} `}>

      <span className={`rounded-full w-4 h-4 ${ticket.status==='Open' ? 'bg-[#02A53B]' : ticket.status==='In Progress' ? 'bg-[#FEBB0C]' :ticket.status==='New' ? 'bg-[#F83044]' : ticket.status==='Pending' ? 'bg-[#CC6600]' : ''}`}></span>
               <span>{ticket.status}</span>
             </div>
            </div>
            <p className='text-[#627382]'>{ticket.description}</p>
           <div className='flex justify-between items-center'>
            <div className='flex space-x-2'>
                <p className='text-[#627382]'>#{ticket.id}</p>

             <p className={`${ticket.priority==='High' ? 'text-[#F83044]' : ticket.priority==='Medium' ? 'text-[#FEBB0C]' : ticket.priority==='Low' ? 'text-[#02A53B]' : ticket.priority==='Urgent' ? 'text-[#e56717]' : ''} `}>{ticket.priority} Priority</p>
            </div>
            <div className='flex space-x-2'>
            <h4 className='text-[#627382]'>{ticket.customer}</h4>
             
            <img className='ml-2 w-6 h-6' src={calenderImg} alt="calender" />
            <p className='text-[#627382]'>{ticket.createdAt}</p>
           
            </div>
           </div>
            
        </div>
    );
};

export default TicketsCard;