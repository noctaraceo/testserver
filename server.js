const express = require('express')
const {logger, log} = require('./middleware/log')
const errhandler = require('./middleware/errhandle')
const path = require('path')
const cors = require('cors')
const fspromises = require('fs').promises
const PORT = process.PORT || 3500
const server = express()
const whitelisted = ['http://127.0.0.1:5500', 'http://localhost:3500', 'https://dreamers.lead.academy']
server.use(express.static(path.join(__dirname, 'public')))
server.use(logger)
server.use(express.json())
server.use(cors({
    origin : (origin, callback) =>{
        console.log(origin)
        if(whitelisted.indexOf(origin) !== -1 | !origin){
            callback(null,true)
        } else{
            callback(new Error('disallowed'))
        }
    },
    optionsSucessStatus : 200
}))
server.get(/^\/$|^(\/index(.html)?)$/, (req,res) =>{
    
    res.sendFile(path.join(__dirname, 'views', 'index.html'))
})
server.get(/^(\/downloads(.html)?)$/, (req,res) =>{
    
    res.sendFile(path.join(__dirname, 'views', 'downloads.html'))
})

server.get(/^(\/credits\/credits(.html)?)$/, (req, res) =>{
    
    res.sendFile(path.join(__dirname, 'views', 'credits', 'credits.html'))
})
server.get(/^(\/downloads\/sf2(.html)?)$/, (req, res) =>{
    
    res.sendFile(path.join(__dirname, 'views', 'downloads', 'sf2.html'))
})
server.get(/^(\/downloads\/gmod(.html)?)$/, (req, res) =>{
    
    res.sendFile(path.join(__dirname, 'views', 'downloads', 'gmod.html'))
})
server.get(/^(\/data(.json)?)$/, async (req, res) =>{
    
    const rawdata = await fspromises.readFile(path.join(__dirname, 'data', 'data.json'))
    const data = JSON.parse(rawdata)
    res.json(data)
})
server.use((req, res, next) => {
    res.status(404)

    if(req.accepts('html')){
        
        res.sendFile(path.join(__dirname, 'views', '404.html'))
    }
    else if(res.accepts('json')){
        res.json({error: '404 not found'})
    } else{
        res.type('txt').send('unfound')
    }
});
server.use(errhandler)
server.listen(3500, ()=>{
    console.log(`server running at port ${PORT}`)
})