import login from '../assets/login.png'
import Template from '../Components/Template'

export default function Login({isLoggedIn,setisLoggedIn}){
    return(
        <div>
            <Template 
                title={'Welcome'}
                desc1={'Build Skills for today, tommorow, and beyond.'} 
                desc2={'Education to future-proof your career.'} 
                image={login} 
                formtype={'login'} 
                setisLoggedIn={setisLoggedIn}/>
        </div>
    )
}