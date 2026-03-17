import React, { useEffect, useState } from 'react'
import api from '../Api'

function TvDisplay() {
 const[queue,setQueue]=useState([])
 const[date,setDate]=useState(new Date().toISOString().split('T')[0])


    const getMyQueue=async()=>{
        try{
            const response=await api.get("/queue",{
                params:{date}
            })
            setQueue(response.data||response.data.data)

        }catch(err){
            console.log(err.response?.data)
        }
    }
    useEffect(()=>{
        getMyQueue();

        const interval=setInterval(getMyQueue,5000)
        return()=>clearInterval(interval)
    },[date])

  return (
    <>
     <div className='container'>
        <h2>Tv Display Queue</h2>
        <div className="card p-3 mb-3">
            <label><strong>Date</strong></label>
            <input type="date" className='form-control w-25' value={date} onChange={(e)=>{setDate(e.target.value)}}/>
        </div>
        <div className='card p-4 w-50 text-center shadow'>
            {queue.length>0 ?(
                <>
                <div className='d-flex align-item-center justify-content-center'>
                    <div className='bg-success text-white rounded-circle me-3 d-flex align-items-center justify-content-center' style={{width:"50px",height:"50px", fontSize:"20px"}}>1</div>

                    <h4 className='mb-0'> {queue[0].name || "Pateint"}</h4>
                </div>
                </>
            ):(<h5 className='text-muted'>No Pateint in queue</h5>
            )}

        
        </div>
        </div> 
    </>
  )
}


export default TvDisplay
