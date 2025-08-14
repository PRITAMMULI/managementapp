const mongoose = require("mongoose");   

const mongoURL = "mongodb://localhost:27017/mamagement"

const connectDb = async () => {
    try {
        const connection = await mongoose.connect(mongoURL, {
            useUnifiedTopology: true,
            useNewUrlParser: true
        }) 
        console.log(`MongoDB connected: ${connection.connection.host}`)
    } catch (error) {
        console.log("Error", error.message)
        process.exit(1)
    }
}


module.exports = connectDb