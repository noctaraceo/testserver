const fs = require('fs')
const fspromises = require('fs').promises
const {logger,log} = require('./log')

const errhandler = (req, err, res, next)=>{
    if(err){
        log(err,'errlog.txt')
        next()
    } else{
        next()
    }
}

module.exports = errhandler