import React, { useState } from 'react'
import api from '../Api';
import { useNavigate } from 'react-router-dom';

function BookAppointMent() {
    const [appointmentDate, setAppointmentDate] = useState("");
    const [timeSlot, setTimeSlot] = useState("");

    const navigate=useNavigate();

    const BookAppointMent = async (e) => {
        e.preventDefault();

        const data = {
            appointmentDate: appointmentDate,
            timeSlot: timeSlot
        }
        try {

            const response = await api.post("/appointments", data)
            alert("Appoinent book suucesfuuly");
            navigate("/myAppointmnets");

        } catch (error) {
            console.log(error)
        }
    }
    const timeSlots = [
        "10:00-10:45",
        "10:45-11:30",
        "11:30-12:15",
        "12:15-13:00",
        "13:00-13:45",
        "13:45-14:30",
        "14:30-15:15",
        "15:15-16:00"
    ]

    return (
        <>
            <h2>Add APpointment</h2>

            <form onSubmit={BookAppointMent}>
                <input type='date'
                    required
                    className="form-control mb-3"
                    placeholder="Select Appointment date"
                    value={appointmentDate}
                    onChange={(e) => setAppointmentDate(e.target.value)}
                />
                <select
                    className="form-control mb-3"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    required
                >
                    <option value="">Select Time Slot</option>

                    {timeSlots.map((slot, index) => (
                        <option key={index} value={slot}>
                            {slot}
                        </option>
                    ))}

                </select>
                <button className='btn btn-success'>Book</button>
            </form>
        </>
    )
}

export default BookAppointMent
