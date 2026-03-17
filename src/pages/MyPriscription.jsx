import React, { useEffect, useState } from 'react'
import api from '../Api'

function MyPriscription() {
    const[myprescription,setMyPrescription]=useState([])


    const getMyPrescription=async()=>{
        try{
            const response=await api.get("/prescriptions/my")
            setMyPrescription(response.data)

        }catch(err){
            console.log(err)
        }
    }
    useEffect(()=>{
        getMyPrescription();
    },[])

  return (
    <>
     <div className='container'>
        <h2>My Priscription</h2>
        <table className='table table-bordered'>
            <thead>
                <tr>
                    <th>name</th>
                    <th>dosage</th>
                    <th>duration</th>
                    <th>notes</th>
                </tr>
            </thead>
            <tbody>
                {myprescription.map((a,i)=>(
                    <tr key={i}>
                        <td>{a.name}</td>
                        <td>{a.dosage}</td>
                        <td>{a.duration}</td>
                        <td>{a.notes}</td>
                    </tr>
                ))}
            </tbody>
        </table>
        </div> 
    </>
  )
}

export default MyPriscription
