const express = require('express')
const bcrypt = require('bcrypt')
const Users = require('../model/users')
const jwt = require('jsonwebtoken')


exports.register = async (req, res) => {
    try{
        const {username, password, role} = req.body
        const userExist = await Users.findOne({username})
        if (userExist) return res.status(400).json ({msg: "UserName Already Exist"})
            const HashedPassword = await bcrypt.hash(password, 10)
        const NewUser = await new Users({username, password:HashedPassword, role})
        await NewUser.save()
        res.status(200).json({msg: "User registered successfully"})
        
    }catch(error){
        res.status(400).json({msg:"There is an error", error: error.message})
    }

}

exports.login = async (req, res) => {
    try{
        const {username, password} = req.body
        //Checking If User Exist
        const user = await Users.findOne({username})
        if(!user) return res.json({msg: "User does not exist"})
            //Checking If A Password Matches
     const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch) return res.json ({msg: "Invalid Credentials"})
    const token = jwt.sign({id: user._id, role:user.role},
    "SecretKey",
    {expiresIn: "1h"}
    )
    res.json ({token, user:{username: user.username, role:user.role}})

    }catch(error){
        res.status(400).json({msg: "The token is Invalid", error: error.message})
    }
}

exports.getUser = async (req, res) => {
    try{
        const users = await Users.find({}, "-password")
        const totalUser = users.length;
        res.status(200).json({msg:"All users fetched", users, totalUser})
    }catch(error){
        res.status(500).json ({msg: "Error fetching users", error: error.message})
    }
}