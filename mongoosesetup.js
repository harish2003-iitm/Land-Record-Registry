const mongoose = require('mongoose');
mongoose.set('strictQuery', true);  
const url = 'mongodb+srv://Blockchain_Land_Registry:blockchainLR@userregistration.gsympyb.mongodb.net/?retryWrites=true&w=majority'
const userSchema = new mongoose.Schema({
    Name : {type : String , required : true },
    Email : {type : String , unique : true},
    Phone : {type : Number, unique : true},
    ProfileName : {type : String , unique:true},
    ProfilePassword : {type : String},
    Address : {type: String},
})

const sellingDataSchema = new mongoose.Schema({
    _Owner : {type : String , require : true , unique : true},
    _LandId : {type : Number , require : true , unique : true},
    _BasePrice : {type : Number, require : true}
})

const user = new mongoose.model('user', userSchema)
const selldata = new mongoose.model('sellingData', sellingDataSchema)

module.exports.main = async (data) =>{
    mongoose.connect(url , { useNewUrlParser: true });
    await user(data).save();
    return "success";
}

module.exports.sellingdata = async (data) =>{
    mongoose.connect(url , {useNewUrlParser: true});
    const s = await selldata(data).save();
    // console.log(s);
    return 'success';
}
module.exports.getsellerss = async () =>{
    mongoose.connect(url , {useNewUrlParser: true});
    const data = await selldata.find();
    return data;
}

module.exports.checkRegisteredUserAdd = async (AD) =>{
    mongoose.connect(url , {useNewUrlParser: true});
    const checkAddress = await user.findOne({Address : AD});
    return checkAddress;
}

module.exports.checkRegisteredUserNP = async (PN, PP) =>{
    mongoose.connect(url , {useNewUrlParser: true});
    const checkNP = await user.findOne({ProfileName : PN, ProfilePassword:PP});
    return checkNP
    
}

module.exports.RegisterAddress = async (PN , add) =>{
    mongoose.connect(url , {useNewUrlParser: true});
    const find = await user.findOne({ProfileName : PN});
    const update = await find.updateOne({Address : add});
    return "wallet Registration Successfull"
}