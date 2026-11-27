const app = require('./app')
const config = require('./utils/config')

app.app.listen(config.PORT, (error) => {
    if(error){
        console.warn(`Error while listening: ${error.message}`)
    }
    console.log(`Server running on port ${config.PORT}`)
})
