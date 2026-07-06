import React, { useRef } from 'react'

const FormHandle = () => {
    let usernameRef=useRef();
    let passwordRef=useRef();

    let handleFormData=(e)=>{
        e.preventDefault()
        console.log(usernameRef.current.value)
        console.log(passwordRef.current.value)

    }
    return (
        <div>
            <form onSubmit={handleFormData}>
                <fieldset>
                    <legend>Form</legend>
                    <label htmlFor="un">Username:</label>
                    <input type="text" ref={usernameRef} id='un' name='username' placeholder='Enter Username'/>
                    <br /><br />
                    <label htmlFor="pwd">Password:</label>
                    <input type="password" id='pwd' name='password' placeholder='Enter Password' ref={passwordRef}/>
                    <br /><br />
                    <button>Submit</button>
                    <button>Reset</button>
                </fieldset>
            </form>
        </div>
    )
}

export default FormHandle