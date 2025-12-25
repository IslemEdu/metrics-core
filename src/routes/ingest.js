const pool = require('../db/pool');

module.exports = async (req, res) => {
  const { service_name, metrics } = req.body;

  if (!service_name || !Array.isArray(metrics)) {
    return res.status(400).json({ 
      error: 'service_name (string) and metrics (array) required' 
    });
  }
  try{
    const placeholder=metrics.map((_,i)=>{
      const base=i*3+1;
      return `($${base}, $${base+1}, $${base+2}, NOW())`
    })
    .join(', ');

    const params=[];
    metrics.forEach(m=>{
      params.push(service_name,m.name,m.value)
    })

    await pool.query(
      `INSERT INTO service_metrics (service_name,metric_name,value,created_at) VALUES ${placeholder}`,params
    )
    return res.status(201).json({status:'ingested',count:metrics.length})

  }catch(err){
    return res.status(500).json({error:'error'})
  }
}