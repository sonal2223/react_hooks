
import React, { useState } from 'react'

const ControlledComponentuseState = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        password: ""
    });

    const [errors, setErrors] = useState({});

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Form validation
    const validate = () => {
        let newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is Required";
        } else if (formData.name.trim().length < 4) {
            newErrors.name = "Name must be at least 4 characters";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is Required";
        } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.email)) {
            newErrors.email = "Enter valid email";
        }

        if (!formData.mobile.trim()) {
            newErrors.mobile = "Mobile number is Required";
        } else if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
            newErrors.mobile = "Enter valid 10 digit number";
        }

        if (!formData.password.trim()) {
            newErrors.password = "Password is Required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        return newErrors;
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors = validate();

        setErrors(validationErrors);
        //It checks whether the validation error object is empty, if it is empty form is valid

        if (Object.keys(validationErrors).length === 0) {

            alert("Registration submitted successfully");

            console.log("Form Data:", formData);

            setFormData({
                name: "",
                email: "",
                mobile: "",
                password: ""
            });

            // setErrors({});
        }
    };

    return (
        <div>
            <div className="container border border-4 p-4">
                <div className="row">
                    <div className="col-md-6 ">

                        <h1>Controlled Component</h1>

                        <form
                            className='border border-danger p-4 m-3'
                            onSubmit={handleSubmit}
                        >

                            <label className='mb-2'>Full Name</label>
                            <input
                                type="text"
                                name="name"
                                className='form-control'
                                value={formData.name} //Rect controls input value through state
                                onChange={handleChange}  //whenever the user types, react updates states
                            />
                            <span className='text-danger'>{errors.name}</span>
                            <br />

                            <label className='mb-2'>Email</label>
                            <input
                                type="text"
                                name="email"
                                className='form-control'
                                value={formData.email}
                                onChange={handleChange}
                            />
                            <span className='text-danger'>{errors.email}</span>
                            <br />

                            <label className='mb-2'>Mobile</label>
                            <input
                                type="text"
                                name="mobile"
                                className='form-control'
                                value={formData.mobile}
                                onChange={handleChange}
                            />
                            <span className='text-danger'>{errors.mobile}</span>
                            <br />

                            <label className='mb-2'>Password</label>
                            <input
                                type="password"
                                name="password"
                                className='form-control'
                                value={formData.password}
                                onChange={handleChange}
                            />
                            <span className='text-danger'>{errors.password}</span>
                            <br />

                            <button className='btn btn-danger' type='submit'>
                                Submit
                            </button>

                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ControlledComponentuseState;
