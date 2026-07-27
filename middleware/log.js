const fs = require('fs')
const fspromises = require('fs').promises
const {v4:uuid} = require('uuid')
const { format } = require('date-fns')
const path = require('path')

const log = async (msg, pather) => {
    const date = format(new Date, 'hh/mm/ss dd/MM/yyyy')
    const item = `${date}\t${uuid()}\t${msg}\n`
    const logfolder = path.join(__dirname,'..','logs')
    const folderexis = fs.existsSync(logfolder)
    if(folderexis){
        await fspromises.appendFile(path.join(logfolder,pather), item)
    } else{
        await fspromises.mkdir(logfolder)
        await fspromises.appendFile(path.join(logfolder,pather), item)
    }
}
const logger = (req,res,next) => {
    log(`${req.method}\t${req.headers.origin}\t${req.url}`, 'reqlog.txt')
    console.log(`${req.method} ${req.path}`)
    next()
}
module.exports = {logger, log}