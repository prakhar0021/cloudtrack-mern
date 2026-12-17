import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
export const priorities = ['Critical','High','Medium','Low'];
export const statuses = ['Open','In progress','Resolved'];
const schema = new mongoose.Schema({title:{type:String,required:true,trim:true,maxlength:120},description:{type:String,required:true,trim:true,maxlength:2000},priority:{type:String,enum:priorities,required:true},status:{type:String,enum:statuses,required:true}},{timestamps:true});
export const Incident = mongoose.model('Incident',schema);
export function validate(body){
 if(!body || typeof body !== 'object') return null;
 const {title,description,priority,status}=body;
 if(typeof title !== 'string'|| !title.trim() || title.trim().length>120 || typeof description !== 'string'|| !description.trim() || description.trim().length>2000 || !priorities.includes(priority)||!statuses.includes(status)) return null;
 return {title:title.trim(),description:description.trim(),priority,status};
}
export function createApp(Model=Incident){
 const app=express(); app.use(cors({origin:process.env.CLIENT_ORIGIN || 'http://localhost:5173'})); app.use(express.json({limit:'32kb'}));
 const wrap=fn=>(req,res,next)=>Promise.resolve(fn(req,res)).catch(next);
 app.get('/api/health',(_,res)=>res.json({status:'ok'}));
 app.get('/api/incidents',wrap(async(_,res)=>res.json(await Model.find().sort({createdAt:-1}))));
 app.param('id',(req,res,next,id)=>mongoose.isValidObjectId(id)?next():res.status(400).json({message:'Invalid incident ID'}));
 app.post('/api/incidents',wrap(async(req,res)=>{const data=validate(req.body); if(!data)return res.status(400).json({message:'Provide a valid title, description, priority and status.'});res.status(201).json(await Model.create(data));}));
 app.put('/api/incidents/:id',wrap(async(req,res)=>{const data=validate(req.body);if(!data)return res.status(400).json({message:'Invalid incident fields'});const item=await Model.findByIdAndUpdate(req.params.id,data,{new:true,runValidators:true});if(!item)return res.status(404).json({message:'Incident not found'});res.json(item);}));
 app.delete('/api/incidents/:id',wrap(async(req,res)=>{const item=await Model.findByIdAndDelete(req.params.id);if(!item)return res.status(404).json({message:'Incident not found'});res.status(204).end();}));
 app.use((req,res)=>res.status(404).json({message:'Route not found'}));
 app.use((err,req,res,next)=>{if(err.status===400||err.name==='ValidationError')return res.status(400).json({message:'Invalid request'});if(err.status===413)return res.status(413).json({message:'Request too large'});console.error(err.message);res.status(500).json({message:'Unexpected server error'});});return app;
}
