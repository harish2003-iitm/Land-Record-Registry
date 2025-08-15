import axios from 'axios';
import React, {useState} from 'react'
import { Link } from 'react-router-dom';


export default function MainpageREG() {

  const [classotp,setclassotp] = useState('ru-OTP-before');
  const [resBack , setresBack] = useState();
  const [Name,setname] = useState();
  const [email, setemail] = useState();
  const [phone, setphone] = useState();
  const [profilen,setprofilen] = useState();
  const [profilep,setprofilep] = useState();
  const [confirmp, setconfirmp] = useState();
  // const [otpp, setotpp] = useState();
  const [validotpe, setvalidotpe] = useState();
  const [otpe, setotpe] = useState();

  const generateOTP = () =>{
    const number = Math.floor(Math.random()*1000000);
    setvalidotpe(number);
    return number;
  }
  const viewOTPsec =(e)=>{
    if(e === 'OK'){
      setclassotp('ru-OTP-sec');
    }
    else{
      window.alert('Something went wrong , TRY again.')
    }
  }


  const sendemail = async () => {
    if(profilep === confirmp){
      const OTPnumber = generateOTP();
      window.Email.send({
        Host : "smtp.elasticemail.com",
        Username : "na21b004@smail.iitm.ac.in",
        Password : "180E355A23A76CCA8B7294E08BBC199D6FCF",
        To : email,
        From : "na21b004@smail.iitm.ac.in",
        Subject : "USER Registration" ,
        Body : "your otp is" +" "+ OTPnumber,
    }).then(
      (e)=>{viewOTPsec(e)}
    );
}
      else{
        window.alert('entered something wrong')
      }
   
     // smtpserver = smtp.elasticemail.com  , port = 2525 ,       Username : "na21b004@smail.iitm.ac.in", Password : "180E355A23A76CCA8B7294E08BBC199D6FCF",
  };
  

  const submitdiv = async () =>{
    if(+otpe === +validotpe){
      const array = {Name : Name , Email : email, Phone : phone , ProfileName : profilen , ProfilePassword : profilep , Address : "Null"};
      const res = await axios.post('/RegisteruserINFO', array);
      const confirm = await res.data;
      console.log(confirm);
      setresBack(confirm);
  }
    else{
      window.alert('wrong otp, Try Again')
    }
  }

  if(resBack==='success'){
    return(
      <>
      <div className='desktop-navbargap'>

      </div>
      <div className='phone-userreg-headinggap'>

      </div>
      <div className='ru-main-div'>
        <h1 className='ru-main-div-heading'>
          Register User
        </h1>
        <h2 className='ru-confirm'>
          User successfully Registered
        </h2>
      </div>
      <div className='ru-address-pagelink'>
        <div>
         Register Your Wallet for land related transections, here.
        </div>
        <Link className='ru-address-link' to='/RegisterWallet'>
        <button >
          Register Wallet
        </button>
        </Link>
        
      </div>
      </>
    )
  }
  else{
    return (
      <>
      <div className='desktop-navbargap'>

      </div>
      <div className='phone-userreg-headinggap'>

      </div>
        <div  className='ru-main-div'>
          <h1 className='ru-main-div-heading'>
            Register User
          </h1>
            <div className='ru-main-div-div-div'>
                <div>
                    <p>
                        Name
                    </p>
                    <input type='text' onChange={(e)=> {setname(e.target.value)} }>
                    </input>
                </div>
                <div>
                    <p>
                        E-mail Address
                    </p>
                    <input type='text' onChange={(e)=> {setemail(e.target.value)}}>
                    </input>
                </div>
                <div>
                    <p>
                        Phone Number
                    </p>
                    <input type='text' onChange={(e)=> {setphone(e.target.value)}}>
                    </input>
                </div>
                <div>
                    <p>
                        Profile Name
                    </p>
                    <input type='text' onChange={(e)=> {setprofilen(e.target.value)}}>
                    </input>
                </div>
                <div>
                    <p>
                      Profile Passward
                    </p>
                    <input type='text' onChange={(e)=> {setprofilep(e.target.value)}}>
                    </input>
                </div>
                <div>
                    <p>
                      Confirm Passward
                    </p>
                    <input type='text' onChange={(e)=> {setconfirmp(e.target.value)}}>
                    </input>
                </div>
                <button className='ru-main-div-submit' onClick={sendemail}>
                  Submit
                </button>
            </div>
          </div>
        <div className={classotp}>
          <div>
            <div>
              <div>
                OTP
              </div>
              <input type='text' onChange={(e)=> {setotpe(e.target.value)}}>
              </input>
            </div>
            <p>
              *OTP was send through E-mail.
            </p>
            <button className='ru-main-div-submit' onClick={submitdiv}>
            Confirm OTP
            </button>
          </div>
      </div>
      <div className='ru-address-pagelink'>
        <div>
          have you already registered?you can verify your <span>wallet Address</span> here.
        </div>
        <Link className='ru-address-link' to='/RegisterWallet'>
        <button >
          Register Wallet
        </button>
        </Link>
        
      </div>
      <div className='phone-userreg-bottomnav'>

      </div>
      </>
    )
  }
  
}