import { MongoClient, ObjectId } from '../lib/mongolocal';
import { connectDb } from '../server';




const db = connectDb().db('db');
export const User = db.collection<{ username: string; password: string; score: number }>('user');