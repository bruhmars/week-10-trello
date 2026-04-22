const mongoose = require("mongoose"); 
const { useImperativeHandle } = require("react");

const userSchema = mongoose.Schema({
    username: String, 
    password: String
})

const organizationSchema = mongoose.Schema({
    title: String, 
    description: String, 
    admin: mongoose.Types.ObjectId, //objectId("fewqsdsadadadsa")
    members:[mongoose.Types.ObjectId]
})

const organizationModel = mongoose.model("organization", organizationSchema); 
const userModel = mongoose.model("users", userSchema); 

mpodule.exports = {
    organizationModel, 
    userModel
}