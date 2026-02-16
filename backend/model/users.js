const mongoose = require('mongoose')
const userSchema = new mongoose.Schema({
    username:{type: String, required: true, unique: true},
    password:{type: String, required: true},
    role:{type: String, enum:["Teacher", "Admin"], default: "Teacher"}
})
const Users = new mongoose.model("users", userSchema)
module.exports = Users
