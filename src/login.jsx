import { isValid, useState } from "react"


const Login = () => {
    let username = " "
    let password = " "

    const handleFormSubmission = (e) => {
        if(username == 'admin' && password == 'admin'){
            setMessage('Login Success')
            console.log(message)
        }
        else{
            setMessage('Bad Credentials')
            console.log(message)
        }

        e.preventDefault()
    }

const [message, setMessage] = useState('Login Pending.....')
const [isValid, setIsValid] = useState(false)

const login = <form onSubmit={ (e) => handleFormSubmission(e) }>
    <input type="text" placeholder="Username" onChange={(e) => {


                            if(e.target.value != ''){
                                username = e.target.value;
                                setIsValid(true)
                            }
                            else{
                                setIsValid(false)
                            }
                        }}/><br/>

     <input type="password" placeholder="Password"
                        onChange={(e) => password = e.target.value}/><br/>
    <input type="submit" disabled = { !isValid}/>

</form>

return <>{login}
{message}
</>
}


export default Login 