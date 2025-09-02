import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styled from 'styled-components'

export default function SignUp() {
    const [data, setData] = useState({
        firstName: "",
        lastName: "",
        dob: "",
        gender: "",
        email: "",
        phone: "",
        pass: "",
        confirmpass: ""
    })

    const [errors, setErrors] = useState({})
    const [submitted, setSubmitted] = useState(false)
    const navigate = useNavigate()

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const validate = () => {
        let newErrors = {}
        if (!data.firstName.trim()) newErrors.firstName = "First name is required"
        if (!data.lastName.trim()) newErrors.lastName = "Last name is required"
        if (!data.dob) newErrors.dob = "Date of birth is required"
        if (!data.gender) newErrors.gender = "Gender is required"
        if (!data.email.trim()) {
            newErrors.email = "Email is required"
        } else if (!/\S+@\S+\.\S+/.test(data.email)) {
            newErrors.email = "Email is invalid"
        }
        if (!data.phone.trim()) {
            newErrors.phone = "Phone number is required"
        } else if (!/^[0-9]{10}$/.test(data.phone)) {
            newErrors.phone = "Phone number must be 10 digits"
        }
        if (!data.pass.trim()) {
            newErrors.pass = "Password is required"
        } else if (data.pass.length < 6) {
            newErrors.pass = "Password must be at least 6 characters"
        }
        if (!data.confirmpass.trim()) {
            newErrors.confirmpass = "Confirm Password is required"
        } else if (data.pass !== data.confirmpass) {
            newErrors.confirmpass = "Passwords do not match"
        }
        return newErrors
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const validationErrors = validate()
        setErrors(validationErrors)

        if (Object.keys(validationErrors).length === 0) {
            setSubmitted(true)
            console.log("Form Submitted Successfully:", data)
            const users =  JSON.parse(localStorage.getItem("users"))||[]

            const userExists = users.find((user)=> user.email === data.email)
            if(userExists){
                alert("User already registered. Please login!")
                return
            }

            users.push(data)

            localStorage.setItem("users", JSON.stringify(users))
            alert("user registered successfully!")
            navigate("/")
            setData({
                firstName: "",
                lastName: "",
                dob: "",
                gender: "",
                email: "",
                phone: "",
                pass: "",
                confirmpass: ""
            })
        } else {
            setSubmitted(false)
        }
    }

    return (
        <Root>
            <form className='form' onSubmit={handleSubmit}>
                <h1 className='heading'>Sign Up Page</h1>

               
                <div className='row_div'>
                    <div className='child_div'>
                        <label className='label'>First Name:</label>
                        <input
                            className="input"
                            type="text"
                            name='firstName'
                            placeholder='Enter your First Name'
                            value={data.firstName}
                            onChange={handleChange}
                        />
                        {errors.firstName && <p className="error">{errors.firstName}</p>}
                    </div>

                    <div className='child_div'>
                        <label className='label'>Last Name:</label>
                        <input
                            className="input"
                            type="text"
                            name='lastName'
                            placeholder='Enter your Last Name'
                            value={data.lastName}
                            onChange={handleChange}
                        />
                        {errors.lastName && <p className="error">{errors.lastName}</p>}
                    </div>
                </div>

             
                <div className='row_div'>
                    <div className='child_div'>
                        <label className='label'>DOB:</label>
                        <input
                            className="input"
                            type="date"
                            name='dob'
                            value={data.dob}
                            onChange={handleChange}
                        />
                        {errors.dob && <p className="error">{errors.dob}</p>}
                    </div>

                    <div className='child_div'>
                        <label className='label'>Gender:</label>
                        <div className='gender'>
                            <label>
                                <input type="radio" name="gender" value="Male"
                                    checked={data.gender === "Male"} onChange={handleChange} />
                                Male
                            </label>
                            <label>
                                <input type="radio" name="gender" value="Female"
                                    checked={data.gender === "Female"} onChange={handleChange} />
                                Female
                            </label>
                            <label>
                                <input type="radio" name="gender" value="Other"
                                    checked={data.gender === "Other"} onChange={handleChange} />
                                Other
                            </label>
                        </div>
                        {errors.gender && <p className="error">{errors.gender}</p>}
                    </div>
                </div>

               
                <div className='row_div'>
                    <div className='child_div'>
                        <label className='label'>Email:</label>
                        <input
                            className="input"
                            type="email"
                            name='email'
                            placeholder='Enter your email'
                            value={data.email}
                            onChange={handleChange}
                        />
                        {errors.email && <p className="error">{errors.email}</p>}
                    </div>

                    <div className='child_div'>
                        <label className='label'>Phone:</label>
                        <input
                            className="input"
                            type="number"
                            name='phone'
                            placeholder='Enter your number'
                            value={data.phone}
                            onChange={handleChange}
                        />
                        {errors.phone && <p className="error">{errors.phone}</p>}
                    </div>
                </div>

               
                <div className='row_div'>
                    <div className='child_div'>
                        <label className='label'>Password:</label>
                        <input
                            className="input"
                            type="password"
                            name='pass'
                            placeholder='Enter your password'
                            value={data.pass}
                            onChange={handleChange}
                        />
                        {errors.pass && <p className="error">{errors.pass}</p>}
                    </div>

                    <div className='child_div'>
                        <label className='label'>Confirm Password:</label>
                        <input
                            className="input"
                            type="password"
                            name='confirmpass'
                            placeholder='Re-Enter your password'
                            value={data.confirmpass}
                            onChange={handleChange}
                        />
                        {errors.confirmpass && <p className="error">{errors.confirmpass}</p>}
                    </div>
                </div>

                <button className="button" type='submit'>Sign Up</button>

                 <p className='p'>If already have an account <Link to="/">Log In</Link></p>

                {submitted && <p className="success">Form submitted successfully!</p>}
            </form>
        </Root>
    )
}

const Root = styled.div`
background: #f5f5f5;
display: flex;
justify-content: center;
align-items: center;
height: 100vh;

.form{
background: #fff;
width: 500px;
padding: 20px 30px;
border-radius: 6px;
box-shadow: 0 0 10px rgba(0,0,0,0.2);
display: flex;
flex-direction: column;
gap: 10px;
}


.heading{
    color: #333;
    display: flex;
    padding: 20px;
    justify-content: center;
}

.row_div{
  display: flex;
  gap: 15px;
  margin-bottom: 12px;
}

.child_div{
  flex: 1; 
  display:flex;
  flex-direction: column;
}

.label{
  font-size: 13px;
  font-weight: bold;
  margin-bottom: 5px;
}

.input{
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 3px;
  box-shadow: 0 0 10px rgba(0,0,0,0.2);

}

.gender{
  display: flex;
  gap: 10px;
  font-size: 14px;
  margin-top: 5px;
}

.button{
  background: #333;
  color: #fff;
  padding: 10px;
  width: 100%;
  border: none;
  border-radius: 3px;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
}

.success{
color:green;
}

.error{
color:red;
}

.p{
    text-align: center;
    margin-top: 20px;
}

 @media (max-width: 768px) {
    .form {
      max-width: 90%;
      padding: 20px;
    }

    .heading {
      font-size: 22px;
    }

    .row_div {
      flex-direction: column;
      gap: 12px;
    }
  }

  @media (max-width: 480px) {
    .form {
      padding: 15px;
      border-radius: 8px;
    }

    .heading {
      font-size: 20px;
    }

    .input {
      font-size: 13px;
      padding: 8px;
    }

    .button {
      font-size: 14px;
      padding: 10px;
    }

    .p {
      font-size: 13px;
    }
  }
`
