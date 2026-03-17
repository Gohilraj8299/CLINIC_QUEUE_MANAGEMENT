import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../Api'

function AddReport() {
    const {id}=useParams()
    const navigate=useNavigate()

    const [diagnosis,setDiagnosis]=useState("")
    const [testRecommended,setTestRecmmended]=useState("")
    const[reamarks,setReamarks]=useState("")

    const submitReport=async(e)=>{
        e.preventDefault();

        const data={
            diagnosis,
            testRecommended,
            reamarks,
        }
        try{
            const response=await api.post(`/reports/${id}`,data)
            alert("Report added succesfully")
        }catch(err){
            console.log(err.response?.data)
        }
    }
  return (
    <>
      <div className="container-fluid vh-100 d-flex justify-content-center align-items-center">
                <div className='col-md-5 col-sm-10'>
                    <div className='card shadow'>
                        <div className='card body'>


                            <form onSubmit={submitReport}>
                                <input type='text'
                                    required
                                    className='form-control mb-2'
                                    placeholder='Enter diagnosis'
                                    value={diagnosis}
                                    onChange={(e) => setDiagnosis(e.target.value)} />

                                <input
                                    required
                                    className='form-control mb-2'
                                    placeholder='Enter Test Recommeded'
                                    value={testRecommended}
                                    onChange={(e) => setTestRecmmended(e.target.value)} />

                                <input type='text'
                                    required
                                    className='form-control mb-2'
                                    placeholder='Enter reamrks'
                                    value={remarks}
                                    onChange={(e) => setReamarks(e.target.value)} />


                                
                                <button type='submit' className='btn btn-success'>ADD</button>
                            </form>
                        </div>
                    </div>
                </div>

            </div>
    </>
  )
}

export default AddReport
