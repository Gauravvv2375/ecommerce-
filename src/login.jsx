import { isValid, useEffect, useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import Products from "./products"



const Login = () => {
    let username = " "
    let password = " "
    

    const navigate = useNavigate();

    const [params] = useSearchParams();
    console.log(params.get('message'))

    useEffect (() => {
        if(params.get('message'))
        setMessage(params.get('message'))}, [params.get('message')])


    const handleFormSubmission = (e) => {
        if(username == 'admin' && password == 'admin'){
            setMessage('Login Success')
            navigate('/Products')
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