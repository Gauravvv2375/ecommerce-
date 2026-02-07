import { useNavigate } from "react-router-dom";
function Logout (){

        const Navigate = useNavigate();

        const HandleLogout = () =>{

        const confirmation = confirm('are you sure to logout')

        if(confirmation){
           Navigate('/login?message=Logout Successfully')
        }

    }

     return <button onClick={() => HandleLogout()}> Logout</button>
    //return HandleLogout()

}
export default Logout