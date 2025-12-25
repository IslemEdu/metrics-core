const express=require('express');
const {logger,requestLogger}=require('./middleware/logger')

const health=require('./routes/health');
const ingest=require('./routes/ingest');

const app=express()

app.use(express.json());
app.use(requestLogger);

app.get('/health',health);
app.post('/metrics',ingest);


const PORT=process.env.PORT||4000;
app.listen(PORT,()=>{
    logger.info({port:PORT},'server:started')
})