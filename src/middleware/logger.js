const pool=require('../db/pool')
const pino=require('pino')

const logger=pino({
    level:'info',
    base:{pid:process.pid},
    timestamp:()=>`,"time":"${new Date().toISOString()}"`,
    redact:['req.headers.authorization']
})

const requestLogger=(req,res,next)=>{
    req.traceId=req.headers['x-trace-id'];
    const traceId=req.traceId;
    const start=Date.now()
    res.on('finish',()=>{
        logger.info({
            traceId,
            method:req.method,
            url:req.url,
            statusCode:res.statusCode,
            duration_ms:Date.now()-start
        })
    })
    next()
}

module.exports={logger,requestLogger}