import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import api from '../Api';

function AddPrescription() {
    const { id } = useParams();
    const [medicine, setMedicine] = useState([
        { name: "", dosage: "", duration: "" }
    ])
    const [notes, setnotes] = useState("");
    const navigate = useNavigate();

    const handleChnage = (index, field, value) => {
        const updated = [...medicine];
        updated[index][field] = value;
        setMedicine(updated)
    };

    const addMedicine = () => {
        setMedicine([...medicine, { name: "", dosage: "", duration: "" }]);
    };

    const removeMedicine = (index) => {
        const updated = medicine.filter((_, i) => i !== index);
        setMedicine(updated)
    }

    const submitPrescription = async (e) => {
        e.preventDefault();

        const data = {
            medicine,
            notes
        };
        try {
            const response = api.post(`/prescriptions/${id},data`)
            alert("Prescription Added succesfully")
            navigate('/dashboard')
        } catch (err) {
            console.log(err)
        }
    }
    return (
        <>
            <div className="container-fluid vh-100 d-flex justify-content-center align-items-center">
                <div className='col-md-5 col-sm-10'>
                    <div className='card shadow'>
                        <div className='card body'>
                        <h4>Add Prescription</h4>

                        <form onSubmit={submitPrescription}>
                            {medicine.map((med, index) => (
                                <div key={index} className='mb-3 border p-2 rounded'>

                                    <input type='text'
                                        required
                                        className='form-control mb-2'
                                        placeholder='Medicine name'
                                        value={med.name}
                                        onChange={(e) => handleChnage(index, "name", e.target.value)} />

                                    <input
                                        required
                                        className='form-control mb-2'
                                        placeholder='Enter med.duration'
                                        value={med.duration}
                                        onChange={(e) => handleChnage(index, "duration", e.target.value)} />

                                    {medicine.length > 1 && (
                                        <button type='button' className='btn btn-danger' onClick={() => removeMedicine(index)}>Remove</button>
                                    )}
                                </div>

                            ))}
                            <button type='button' className='btn btn-secondary mb-3' onClick={addMedicine}>Add Medicine</button>
                            <textarea className="form-cotrol mb-3" placeholder='notes' value={notes} onChange={(e) => setnotes(e.target.value)}></textarea>
                            <button type='submit' className='btn btn-success'>Submit Priscription</button>
                        </form>
                    </div>
                </div>
            </div>

        </div>
    </>
  )
}

export default AddPrescription
