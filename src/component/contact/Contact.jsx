import React, { useState } from 'react'
import './Contact.css'
import { useAuth0 } from "@auth0/auth0-react";

export default function Contact() {
    const { logout, user, isAuthenticated, } = useAuth0();
       const { loginWithRedirect } = useAuth0();
    const [users, setUser] = useState(
        {
            Name: '', Email: '', Subject: '', Message: ''
        }
    )

    let name, value
    const data = (e) => {
        name = e.target.name;
        value = e.target.value;

        setUser({ ...user, [name]: value })
    }

    const sendData = async (e) => {
        const { Name, Email, Subject, Message } = users
        e.preventDefault();

        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                Name, Email, Subject, Message
            })
        }

        const res = await fetch('https://e-commence-contact-default-rtdb.firebaseio.com/Message.json', options)
        console.log(res)

        if (res) {
            alert("Your message is sent")
        }
        else {
            alert(" Ann Error this submision")
        }
    }
    return (

        <>
            <div className='contact_container'>
                <div className='contant'>
                    <h2> # Contact Us</h2>
                    <div className='form'>
                        <form action="" method='POST'>
                            <input type="text" name='Name' value={users.Name} placeholder='Enter Your Full name' onChange={data} required />
                            <input type="email" name='Email' value={users.Email} placeholder='Enter Your Email Address' autoComplete='off' required onChange={data} />
                            <input type="text" name='Subject' value={users.Subject} placeholder='Enter Your Subject ' autoComplete='off' required onChange={data} />
                            <textarea name='Message' value={users.Message} placeholder='Your Messge' autoComplete='off' onChange={data} required > </textarea>
                            {
                                isAuthenticated ? 
                                <button type='submit' onClick={sendData}> Send</button>
                                :
                                <button type='submit' onClick={() => loginWithRedirect()}> Login to Send</button>
                            }
                           
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
