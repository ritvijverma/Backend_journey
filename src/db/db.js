const mongoose = require('mongoose')

function connectToDB () {


    mongoose.connect("mongodb+srv://ritvijverma18_db_user:Clky9cXJMh4zzyBp@cluster0.krelgmn.mongodb.net/Cohort")
    .then (() => {
        console.log("connected to db ");
    })
}

module.exports = connectToDB;



// in this file we connect server with DB
