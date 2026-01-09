import { useState } from "react";
import signup from '../assets/signup.png'
import Template from "../Components/Template";

export default function Signup({setisLoggedIn}) {
  return (
    <div>
      <Template 
        title={'Join the millions learning to code with StudyNotion for free'} 
        desc1={'Build Skills for today, tommorow, and beyond.'} 
        desc2={'Education to future-proof your career.'} 
        image={signup} 
        formtype={'signup'} 
        setisLoggedIn={setisLoggedIn}/>
    </div>
  );
}
