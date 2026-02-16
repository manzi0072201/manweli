const mongoose = require('mongoose')
const connectDB = async () => {
    try{
        await mongoose.connect('mongodb://127.0.0.1:27017/manzikb_system')
        console.log('Your Database is connected')

    }catch(error){
        console.log('database connection error:', error.message)
    }
}
module.exports = connectDB