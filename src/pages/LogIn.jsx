import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styled from "styled-components"
export default function LogIn() {

    const [data, setData] = useState({
        email: "",
        pass: ""
    })

    const [errors, setErrors] = useState({})
    const [submitted, setSubmitted] = useState(false)
    const [loginError , setLoginError] = useState("")
    const navigate = useNavigate()

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const validate = () => {
        let newErrors = {};

       
        if (!data.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(data.email)) {
            newErrors.email = "Email is invalid";
        }

        if (!data.pass.trim()) {
            newErrors.pass = "Password is required";
        } else if (data.pass.length < 6) {
            newErrors.pass = "Password must be at least 6 characters";
        }

        return newErrors;
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        const errors = validate();
        setErrors(errors);
       

        if (Object.keys(errors).length === 0) {
            // setSubmitted(true);
            // console.log("Form Submitted Successfully:", data);

            const users = JSON.parse(localStorage.getItem("users"))||[]

            const validUser = users.find((user)=>user.email === data.email && user.pass === data.pass)


            if(validUser){
                setLoginError("")
                setSubmitted(true)
                alert("user login successfully!")

                localStorage.setItem("loggedInUser", JSON.stringify(validUser));
                navigate("/home")
            setData({
                email: "",
                pass: "",
            });
            }else {
           setLoginError("Invalid user. Please register first.");
        //    alert("invalid user please try again")
        setSubmitted(false);
        }

              
        }else{
            setSubmitted(false)
        }
       
    };

    console.log(data, "data")
    return (
        <Root>

            <form className='form' onSubmit={handleSubmit}>
                <h1 className='heading'>
                    LogIn Page
                </h1>
                <div className='main_div'>

                   
                    <div className='child_div'>
                        <label className='label'>Email:</label>
                        <input className="input"
                        placeholder='Enter you email'
                            type="email"
                            name='email'
                            value={data.email}
                            onChange={handleChange} />
                        {errors.email && <p className="error">{errors.email}</p>}
                    </div>


                    <div className='child_div'>
                        <label className='label'>Password:</label>
                        <input className="input"
                        placeholder='Enter your password'
                            type="password"
                            name='pass'
                            value={data.pass}
                            onChange={handleChange} />
                        {errors.pass && <p className="error">{errors.pass}</p>}
                    </div>
                    

                </div>
                <button className="button" type='submit'>Log In</button>

               <div className='p'>
                 <p>If not register then <Link to="/signup">Sign Up</Link></p>
               </div>

                {submitted && <p className="success">Form submitted successfully!</p>}
                 {loginError && <p className="error">{loginError}</p>}
            </form>
        </Root>
    )
}

const Root = styled.div`
background: #f5f5f5;
height:100vh;
display:flex;
align-items: center;
justify-content: center;
overflow:hidden;

.form{
display:flex;
flex-direction:column;
background: #fff;
box-shadow: 0 0 10px rgba(0,0,0,0.2);
padding:20px;
border-radius:10px;
gap:10px;
align-items: center;
height:450px;
justify-content: center;
}

.heading{
text-align: center;
color: #333;
}

.main_div{
display:flex;
flex-direction:column;
padding: 8px;
justify-content: center;
width: 300px;

}

.label{
padding:8px;
}

.input{
width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 3px;
  box-shadow: 0 0 10px rgba(0,0,0,0.2);
}

.child_div{
display: flex;
flex-direction: column;
// gap: 20px;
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
color:green

}

.error{
color:red
}

.p{
    display: flex;
    flex-direction: column;
    margin-top: 30px;
}


 @media (max-width: 768px) {
    .form {
      max-width: 90%;
      padding: 20px;
    }

    .heading {
      font-size: 20px;
    }

    .button {
      font-size: 14px;
      padding: 10px;
    }
  }

  @media (max-width: 480px) {
    .form {
      max-width: 100%;
      padding: 15px;
      border-radius: 8px;
    }

    .heading {
      font-size: 18px;
    }

    .input {
      font-size: 13px;
      padding: 8px;
    }

    .button {
      font-size: 13px;
      padding: 8px;
    }

    .p {
      font-size: 13px;
      text-align: center;
    }
  }



`