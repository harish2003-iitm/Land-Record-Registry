 const { checkProperties } = require('ethers/lib/utils');
const express = require('express');
const mongoose = require('./mongoosesetup')
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended : false}));    

app.listen(5000 , () =>{ console.log('serving on port 5000')});


app.post('/RegisteruserINFO' ,async (req,res) => {
    const reqq = req.body;
    console.log(reqq)
    const resp = await mongoose.main(reqq);
    console.log(resp);
    if(resp === 'success'){
        res.send(resp);
    }
    else{
        res.send('error in saving data');
    }
})

app.post('/selldata',async (req,res)=>{
    const reqq = req.body;
    console.log(reqq);
    const resp = await mongoose.sellingdata(reqq);
    console.log(resp)
    if(resp === 'success'){
        res.send(resp);
    }
    else{
        res.send('error in saving data');
    }
})

app.post('/getsellers', async (req,res)=>{
    console.log(req.body);
    const sellers = await mongoose.getsellerss();
    res.send(sellers);
})

app.post('/submitAddress', async (req,res)=>{
    console.log(req.body);
    const PN = req.body.ProfileName;
    const PP =  req.body.ProfilePassword;
    const add =  req.body.Address;
    const checkNP = await mongoose.checkRegisteredUserNP(PN , PP);
    const checkAddress = await mongoose.checkRegisteredUserAdd(add);
    if(checkAddress === null && checkNP !== null){
        if(checkNP.Address === 'Null'){
            const result = await mongoose.RegisterAddress(PN ,add);
            res.send(result); 
        }
        else{
            res.send('User has already Registered with some other Wallet Address')
        }
    }
    else{
        res.send('Wallet Address already Registered')
    }
})

app.post('/registerAddress', async (req, res)=>{
    console.log(req.body);
    res.send('success');
// complete it
})
