const mongoose = require("mongoose")

module.exports = {

    dbConnect: async () => {
        const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/QRify"
        try {
            await mongoose.connect(uri).then(() => {
                console.log("Database connected succefully")
            })
        } catch (err) {
            console.log(err)
        }
    },


}