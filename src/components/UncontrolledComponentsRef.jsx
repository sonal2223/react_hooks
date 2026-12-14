import React, { useRef, useState } from 'react'

const UncontrolledComponentsRef = () => {

    // useRef
    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const mobileRef = useRef(null);
    const passwordRef = useRef(null);

    // useState for errors
    const [errors, setErrors] = useState({});

    const handleSubmit = (e) => {
        e.preventDefault();

        const name = nameRef.current.value;
        const email = emailRef.current.value;
        const mobile = mobileRef.current.value;
        const password = passwordRef.current.value;

        let newErrors = {};

        // Name Validation
        if (!name.trim()) {
            newErrors.name = "Name is Required";
        }
        else if (name.trim().length < 4) {
            newErrors.name = "Name must be at least 4 characters";
        }

        // Email Validation
        if (!email.trim()) {
            newErrors.email = "Email is Required";
        }
        else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
            newErrors.email = "Enter valid email";
        }

        // Mobile Validation
        if (!mobile.trim()) {
            newErrors.mobile = "Mobile is Required";
        }
        else if (!/^[6-9]\d{9}$/.test(mobile)) {
            newErrors.mobile = "Enter valid 10 digits";
        }

        // Password Validation
        if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        setErrors(newErrors);

        // If no errors
        if (Object.keys(newErrors).length === 0) {

            alert("Form submitted successfully");

            console.log({
                name,
                email,
                mobile,
                password
            });

            // Clear input fields
            nameRef.current.value = "";
            emailRef.current.value = "";
            mobileRef.current.value = "";
            passwordRef.current.value = "";
        }
    };

    return (
        <div>
            <div className="container ">
                <div className="row">
                    <div className="col-md-6 p-4 m-5">

                        <form onSubmit={handleSubmit}>

                            {/* Name */}
                            <label className="mb-2">Enter Name *</label>

                            <input
                                type="text"
                                ref={nameRef}
                                className="form-control"
                            />

                            <span className="text-danger">
                                {errors.name}
                            </span>

                            <br />

                            {/* Email */}
                            <label className="mb-2">Enter Email *</label>

                            <input
                                type="email"
                                ref={emailRef}
                                className="form-control"
                            />

                            <span className="text-danger">
                                {errors.email}
                            </span>

                            <br />

                            {/* Mobile */}
                            <label className="mb-2">Enter Mobile *</label>

                            <input
                                type="text"
                                ref={mobileRef}
                                className="form-control"
                            />

                            <span className="text-danger">
                                {errors.mobile}
                            </span>

                            <br />

                            {/* Password */}
                            <label className="mb-2">Enter Password *</label>

                            <input
                                type="password"
                                ref={passwordRef}
                                className="form-control"
                            />

                            <span className="text-danger">
                                {errors.password}
                            </span>

                            <br />

                            <button
                                type="submit"
                                className="btn btn-success"
                            >
                                Submit
                            </button>

                        </form>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default UncontrolledComponentsRef;