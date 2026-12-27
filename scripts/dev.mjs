// Local preview adapter only (production uses Cloudflare's fetch handler).
import {createServer} from 'node:http';
import worker from '../worker/index.js';
const port=Number(process.env.PORT||3000);
createServer(async(req,res)=>{try{const headers=new Headers();for(const [key,value] of Object.entries(req.headers)){if(value!==undefined)headers.set(key,Array.isArray(value)?value.join(','):value)}const chunks=[];for await(const c of req)chunks.push(c);const body=chunks.length?Buffer.concat(chunks):undefined;const request=new Request(`http://${req.headers.host}${req.url}`,{method:req.method,headers,...(body?{body}: {})});const result=await worker.fetch(request,{},{});res.writeHead(result.status,Object.fromEntries(result.headers));res.end(Buffer.from(await result.arrayBuffer()))}catch{res.writeHead(500);res.end('Preview error')}}).listen(port,'0.0.0.0',()=>console.log(`GlobeTrek preview listening on ${port}`));
