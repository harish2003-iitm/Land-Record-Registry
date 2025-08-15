import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { getAddress } from '../Ether'

export default function Address() {
    const [add, setadd] = useState('Please Connect Your Metamask wallet')
    const [profilen ,setprofilen] = useState();
    const [profilep ,setprofilep] = useState();
    const [classotp,setclassotp] = useState('ru-OTP-before');
    const [submitAddres, setSubmitAddres] = useState()
    const [validotpe, setvalidotpe] = useState();
    const [otpe, setotpe] = useState();


    useEffect(()=>{
        const main = async ()=>{
            const address = await getAddress();
            setadd(address[0])
        };
        main();
    });

    const submitAddress = async ()=>{
      if(add !== "Please Connect Your Metamask wallet"){
        const res = await axios.post('/submitAddress',{ProfileName : profilen , ProfilePassword : profilep, Address : add});
        setSubmitAddres(res.data);
        console.log(res.data);
      }
      else{
        alert('Please connect your Metamask wallet');
      }

    }
    if(submitAddres){
      return(
        <div>
          <div className='desktop-navbargap'>

          </div>
          <div className='phone-userreg-headinggap'>

          </div>
          <div className='ru-main-div'>
            <h1 className='ru-main-div-heading'>
              Register wallet
            </h1>
            <h2 className='ru-confirm'>
              {submitAddres}
            </h2>
          </div>
        </div>
      )
    }
    else{
      return(
    <div>
      <div className='desktop-navbargap'>

      </div>
      <div className='phone-userreg-headinggap'>

      </div> 
      <div className='ru-main-div'>
        <h1 className='ru-main-div-heading'>
            Register Wallet
        </h1>
        <h3 className='ru-address-sub'>
            register your wallet for Land related transections
        </h3>
        <div className='ru-address-confirm'>
            <div className='ru-address-warn'>
                <div>
                    Wallet Address - <span className='ru-address'>{add}</span>
                </div>
            </div>
            <div className='ru-address-confirmation'>
                <div>
                Profile Name
                </div>
                <input type='text' onChange={(e)=>{setprofilen(e.target.value)}}>
                </input>
            </div>
            <div className='ru-address-confirmation'>
                <div>
                Profile Passward
                </div>
                <input type='text' onChange={(e)=>{setprofilep(e.target.value)}}>
                </input>
            </div>
            <div className='ru-address-otpplace'>
                OTP was sent through Registered Email Address<br></br><br></br>
                *Note - This wallet Address will be used for Land transections.
            </div>
            <button className='ru-address-submit' onClick={submitAddress}>
                Submit
            </button>
        </div>
      </div>
    </div>
    )}
}
