import frameImage from '../assets/frame.png'
import LoginForm from './LoginForm'
import SignupForm  from './SignupForm'

const Template = ({title,desc1,desc2,image,formtype,setisLoggedIn}) => {
    return(
        <div className='flex justify-evenly text-white'>
            <div>
                <h1 className='text-2xl font-bold'>{title}</h1>
                <p className='flex flex-col'>
                    <span>
                        {desc1}
                    </span>
                    <span className='italic'>
                        {desc2}
                    </span>
                </p>

                {formtype==='signup'?
                (<SignupForm setisLoggedIn={setisLoggedIn}/>):
                (<LoginForm setisLoggedIn={setisLoggedIn}/>)}

                <div className='flex'>
                    <div className='flex items-center'> <hr className='w-30'/></div>
                    <div className='m-2'>OR</div>
                    <div className='flex items-center'> <hr className='w-30'/></div>
                </div>

                <div>Sign Up with Google </div>
            </div>

            <div className='mt-5 relative'>

                <img 
                className=' absolute bottom-5 right-5'
                src={image} alt="Image" 
                width={558}
                height={504}
                loading='lazy'/>

                <img 
                className=''
                src={frameImage} alt="FrameImage" 
                width={558}
                height={504}
                loading='lazy'/>
            </div>
        </div>
    )
}
export default Template