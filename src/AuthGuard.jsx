import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {Link,} from "react-router-dom"

const AuthGuard = (props) => {

    const navigate = useNavigate();
    const isLoggedin = True;

    if(isLoggedin){
        return <>{props.children}</>
    }
    else{
       useEffect(() => {navigate("/login?message=Please login first");},[])
    }
    return <>
    
    </>
}




export default AuthGuard