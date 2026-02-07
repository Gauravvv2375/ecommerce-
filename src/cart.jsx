import { useParams } from "react-router-dom"

const cart = () =>{
   

    const {name} = useParams();
    let username = name
    
   return(
    <div>
        <h3> welcome {username} </h3>
        <h4>Items in cart </h4>
    </div>
   )



}

export default cart