// require('dotenv').config()
// const app = require('./src/app')

// app.get('/',(req,res) => {
//     res.send('Hello ji')
// })





// app.listen(3000,() => {
//     console.log('server is running on port 3000')
// })






require('dotenv').config()
const app = require('./src/app')



app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000')
})