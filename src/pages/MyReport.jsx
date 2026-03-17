import React, { useEffect, useState } from 'react'
import api from '../Api'

function MyReport() {
    const[resport,setReport]=useState([])

    const getMyReport=async()=>{
        try{
            const response=await api.get('/reports/my')
            setReport(response.data)
        }catch(err){
            console.log(err);
        }

    }
    useEffect(()=>{
        getMyReport();
    },[])

  return (
    <>
        <div className='cointainer'>
            <h2>My Report</h2>
            <table className='table table-borderd'>
                <thead>
                    <tr>
                        <th>Diagnosis</th>
                        <th>TestRecomemnde</th>
                        <th>Remarks</th>
                    </tr>
                </thead>
                <tbody>
                    {resport.map((a,i)=>(
                        <tr key={i}>
                            <td>{a.diagnosis}</td>
                            <td>{a.testRecommended}</td>
                            <td>{a.remarks}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div> 
    </>
  )
}

export default MyReport
