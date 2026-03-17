import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Layout() {
    const [token, setToken] = useState(localStorage.getItem("token"))
    const navigate = useNavigate();

    const role = localStorage.getItem("role");
    const logout = () => {
        localStorage.removeItem("token")
        navigate("/")
    }
    if (!token || location.pathname === "/" || location.pathname === "/signup") {
        return null;
    }

    return (
        <>
            <nav className='navbar navbar-dark bg-primary '>
                <Link className="navbar-brand" to="/dashboard">Clinic Managemnet</Link>
                <div>
                    {role === "admin" && (
                        <>
                            <Link className='btn btn-light me-2' to={"/queue"}>Todays Queue</Link>
                            <Link className='btn btn-light me-2' to={"/user"}>User</Link>
                            <Link className='btn btn-danger' onClick={logout} to="/">Logout</Link>

                        </>
                    )}
                    {role==="patient" &&(
                        <>
                        <Link className='btn btn-light me-2' to={"/appointments"}>BookAppointments</Link>
                            <Link className='btn btn-light me-2' to={"/myAppointmnets"}>My appointmnets</Link>
                            <Link className='btn btn-light me-2' to={"/priscription"}>My prescription</Link>
                            <Link className='btn btn-light me-2' to={"/reports"}>My reports</Link>
                            <Link className='btn btn-danger' onClick={logout} to="/">Logout</Link>
                        </>
                    )}

                    {role==="receptionist" &&(
                        <>
                            <Link className='btn btn-light me-2' to={"/queue"}>Queue Manage</Link>
                            <Link className='btn btn-light me-2' to={"/display"}>Tv Display</Link>
                            <Link className='btn btn-danger' onClick={logout} to="/">Logout</Link>
                        </>
                    )}
                    {role==="doctor" &&(
                        <>
                        <Link className='btn btn-light me-2' to={"/queue"}>Todays Queue</Link>
                        <Link className='btn btn-light me-2' to={"/add/prescription"}>Add Prescription</Link>
                            <Link className='btn btn-light me-2' to={"/add/report"}>Add Report</Link>
                            <Link className='btn btn-danger' onClick={logout} to="/">Logout</Link>
                        </>
                    )}

                </div>
            </nav>
        </>
    )
}

export default Layout
