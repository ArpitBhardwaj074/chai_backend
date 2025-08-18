import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
import connectDB from '../db/db.js'
const app = express()







// (async () => {
//     try {
//         await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
//         app.on("error", (error) => {console.log("Error")})
//         app.listen(process.env.PORT, () => {
//             console.log(`App is listening on port ${process.env.PORT}`)
//         })
//     } catch (error) {
//         console.log(error)
//     }
// })()

