import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../Api'
import { jwtDecode } from 'jwt-decode'

function Login() {
    const [email, setEmail] = useState("")
    const[password, setPassword] = useState("")

    const navigate = useNavigate()

    const login = async (e) => {
        e.preventDefault();

        const loginData = {
            email: email,
            password: password
        }

        try {
            const response = await api.post('/auth/login', loginData)

            const token = response.data.token

            const decoded = jwtDecode(token)

            const role = decoded.role;

            console.log("token", token)
            console.log("role", role)
            localStorage.setItem("token", token);
        localStorage.setItem("role", role);


            window.location.href="/dashboard"

            
        } catch (error) {
            console.log("ERROR:", error);
            console.log("ERROR RESPONSE:", error.response);
            alert("Login failed");

        }
    }
    return (
        <>
        <div className="container-fluid vh-100 d-flex justify-content-center align-items-center">

            <div className="col-md-5 col-sm-10">

                <div className="card shadow">

                    <div className="card-body">

                        <h2 className="text-center">Login Form</h2>

                        <input
                            type="text"
                            className="form-control mb-2"
                            placeholder="Enter Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <input
                            type="password"
                            className="form-control mb-2"
                            placeholder="Enter Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <button type="submit" className="btn btn-primary me-2" onClick={login}>
                            Login
                        </button>

                        <Link className="btn btn-success" to="/signup">
                            SignUp
                        </Link>

                    </div>

                </div>

            </div>

        </div>
        </>
    )
}

export default Login
