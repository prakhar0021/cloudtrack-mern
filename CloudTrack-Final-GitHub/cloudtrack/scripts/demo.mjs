// Adds fictional demonstration incidents only when the local register is empty.
const url = 'http://localhost:5000/api/incidents';
const existing = await fetch(url);
if (!existing.ok) throw new Error(`API unavailable: ${existing.status}`);
if ((await existing.json()).length) throw new Error('Register is not empty; add sample records manually to avoid duplicates.');
const samples = [
 ['Production API unavailable','HTTP 503 errors; review service logs.','Critical','Open'],
 ['Database connection timeout','Review network connectivity and connection pooling.','High','In progress'],
 ['Deployment pipeline failure','Review CI build logs.','High','Open'],
 ['High CPU utilization','Investigate resource usage.','Medium','In progress'],
 ['SSL certificate renewal','Certificate renewed and HTTPS verified.','Medium','Resolved'],
 ['Application logging issue','Logging configuration corrected.','Low','Resolved']
];
for (const [title,description,priority,status] of samples) {
 const res = await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title,description,priority,status})});
 if (!res.ok) throw new Error(`Create failed: ${res.status}; check register before retrying.`);
 console.log(`Created: ${title}`);
}
