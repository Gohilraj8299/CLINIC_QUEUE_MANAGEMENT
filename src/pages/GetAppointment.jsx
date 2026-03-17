import React, { useEffect, useState } from 'react'
import api from '../Api';

function GetAppointment() {
    const[appointments,setAppointments]=useState([])

    const getmyappointment=async()=>{
        try{
            const response=await api.get("/appointments/my")
            setAppointments(response.data.data || response.data)
        }catch(err){
            console.log(err);
        }
    };

    useEffect(()=>{
        getmyappointment();
    },[]);
  return (
    <>
      <div className='container mt-3'>
        <h3>My Appointments</h3>
        <table className='table table-borderd'>
            <thead>
                <tr>
                    <th>Date</th>
                    <th>TimeSlot</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                {appointments.map((a,i)=>(
                    <tr key={i}>
                        <td>{a.appointmentDate}</td>
                        <td>{a.timeSlot}</td>
                        <td>{a.status}</td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </>
  )
}

export default GetAppointment
