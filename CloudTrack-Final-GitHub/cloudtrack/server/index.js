import 'dotenv/config';
import mongoose from 'mongoose';
import {createApp} from './app.js';
try {if(!process.env.MONGODB_URI)throw new Error('MONGODB_URI is required');await mongoose.connect(process.env.MONGODB_URI);createApp().listen(process.env.PORT||5000,()=>console.log('CloudTrack API ready'));}catch(error){console.error(error.message);process.exit(1);}
