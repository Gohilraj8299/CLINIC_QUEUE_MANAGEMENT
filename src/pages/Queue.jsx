import React, { useEffect, useState } from 'react'
import api from '../Api'

function Queue() {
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
    },[date])

  return (
    <>
     <div className='container'>
        <h2>Queue</h2>
        <div className="card p-3 mb-3">
            <label><strong>Date</strong></label>
            <input type="date" className='form-control w-25' value={date} onChange={(e)=>{setDate(e.target.value)}}/>
        </div>
        <div className='card p-3'>

        <table className='table table-bordered'>
            <thead>
                <tr>
                    <th>Token</th>
                    <th>PAteint</th>
                    <th>TIme Slot</th>
                    <th>Status</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {queue.map((a,i)=>(
                    <tr key={i}>
                        <td>{i+1}</td>
                        <td>{a.name || "N/A"}</td>
                        <td>{a.timeSlot}</td>
                        <td>
                            <span className={`badge
                                 ${a.status==="waiting"? "bg-warning text-dark":""}
                                 ${a.status==="in-progress"?"bg-sucess":""}
                                 `}>{a.status || "waiting"}</span>
                        </td>
                        <td>
                            <button className='btn btn-success btn-sm me-2'>In Progress </button>
                            <button className='btn btn-secondary btn-sm'>Skip</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
        </div>
        </div> 
    </>
  )
}


export default Queue
