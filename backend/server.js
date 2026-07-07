const app = require('./src/app');
const figlet = require('figlet');
const connectDB = require('./src/config/db');
require("dotenv").config();

const PORT = process.env.PORT;

const startServer = async ()=>{
    figlet('Express JS', (err, data)=>{
        if (err) {
            console.log(err);
            return;
        }

        console.log(data);
    });
    
    connectDB();

    app.listen(PORT , ()=>{
        console.log(`Server started at port : ${PORT}`);
    })
}

startServer();