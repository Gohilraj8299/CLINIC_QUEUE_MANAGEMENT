import React, { useState } from 'react'
import api from '../Api';
import { useNavigate } from 'react-router-dom';

function AddUser() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");
    const [phone, setPhone] = useState("");

    const navigate=useNavigate();

    const signup = async (e) => {
        e.preventDefault();

        const data = {
            name,
            email,
            password,
            role,
            phone
        }

        try {
            const response = await api.post("/admin/users", data)
            alert("USer Created Succesfully")
            navigate('/user')
        }
        catch (err) {
            console.log(err.response?.data)
        }

    }
    return (
        <>

            <div className="container-fluid vh-100 d-flex justify-content-center align-items-center">
                <div className='col-md-5 col-sm-10'>
                    <div className='card shadow'>
                        <div className='card body'>


                            <form onSubmit={signup}>
                                <input type='text'
                                    required
                                    className='form-control mb-2'
                                    placeholder='Enter name'
                                    value={name}
                                    onChange={(e) => setName(e.target.value)} />

                                <input
                                    required
                                    className='form-control mb-2'
                                    placeholder='Enter Email'
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)} />

                                <input type='text'
                                    required
                                    className='form-control mb-2'
                                    placeholder='Enter paasword'
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)} />


                                <select
                                    className='form-control mb-2'
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    required
                                >
                                    <option value="">Select Role of user</option>
                                    <option value="patient">Patient</option>
                                    <option value="doctor">Doctor</option>
                                    <option value="receptionist">Receptionist</option>
                                </select>
                                <button className='btn btn-success'>ADD</button>
                            </form>
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}

export default AddUser
