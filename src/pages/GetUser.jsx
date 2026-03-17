import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../Api'

function GetUser() {
  
    const[user,setUser]=useState([])

    useEffect(()=>{
        api.get("/admin/users")
        .then(res=>{setUser(res.data)})
    },[])


  return (
    <>
     <div className='container mt-4'>
        <h2>User Management</h2>
        <Link className="btn btn-primary mb-3" to="/admin/user">
        Add User
      </Link>

        <table className='table table-bordered'>
            <thead>
                <tr>
                    <td>Name</td>
                    <td>Email</td>
                    <td>Role</td>
                </tr>
            </thead>
            <tbody>
                {user.map((u)=>(
                    <tr key={u.id}>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td>{u.role}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div> 
    </>
  )
}

export default GetUser
