import { useState } from "react";

export const FormValidate = ( {title} ) => {
    const[name,setName] = useState(" ");
    const[email,setEmail] = useState(" ");
    const[password,setPassword] = useState(" ");
    const[confirmPassword,setConfirmPassword] = useState(" ");

    const [touched, setTouched] = useState({
        name : false,
        email : false,
        password : false,
        confirmPassword : false
    })

    const passwordError = () =>{
        password === " " ? "Password is needed" 
        : password.length < 8 
        ? "Password must contain atleast 8 characters"
        : !/\d/ .test(password)
        ? "Password must contain atleast one number"
        : " ";    
    }

    const confirmPasswordError = () =>{
        confirmPassword === " " ? "Confirm your password"
        : password !== confirmPassword
        ? "Passwords do not match"
        : " ";
    }

    const isFormValid = password.length > 8 && /\d/ .test(password) && password === confirmPassword;

    const handleSubmit = () =>{
        if(isFormValid){
            console.log("Form Submitted");
            console.log(name, email, password, confirmPassword);
        }
    }
    return(
        <form className="contact-form">
            <h2> {title}</h2>
            <label htmlFor="username">Username</label>
            <input type="text" id="username" className="form-input" value={name} onChange={(e) => setName(e.target.value)}  />
            <br />
            <label htmlFor="email">EMail</label>
            <input type="email" id="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)}  />
            <br />
            <label htmlFor="password">Password</label>
            <input type="password" id="password" className="form-input" value={password} onChange={(e) => setPassword(e.target.value)}  />
            <br />
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input type="password" id="confirmPassword" className="form-input" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}  />
            <br />
            <button type ="submit" disabled ={!isFormValid}> Submit</button>

        </form>
    )

}