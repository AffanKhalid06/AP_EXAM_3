import { Request, Response } from "express";
import {User} from '../models/User'



export const signup = async (req: Request, res:Response) => {
    try {
        const {username, password} = req.body; //grab the data from the request
        //validate the all fields are filled
        if(!username || !password){
            res.status(400).json({success:false,message:"All fields are required."});
            return;
        }
        
        //create the user db entry
        const user = await User.insertOne({ username, password ,  });

        //send the success response 
        res.status(201).json({
            success: true,
            message: "Account created successfully",
            user
        });
    } 
    catch(error){
        //catch the duplicate error
        const err = error as {code?:number ; message?:string};

        if (err.code ===11000){
            res.status(409).json({success:false, message:"Username already taken"});
            return;
        }

        res.status(500).json({success:false, message: "Server error during signup"});

    }      
};

export const login = async (req:Request, res:Response) => {
    try{
        //grab the data from the request
        const {username, password} = req.body;

        //validate that they are entered
        if(!username || !password){
            res.status(400).json({success:false, message:"Both fields are required"});
            return;
        }

        //Ask the DB if the credentials exist 
        //This is the main action the login s doing
        const user = await User.findOne({username});

        //if the user donesnt exists or the password doesnt match
        if(!user||user.password!==password){
            //This is error code 401 from http universal error code lists
            //never say password is wrong always look for both and if any onedoesnt match you throw this error
            res.status(401).json({success:false, message: "Invalid username or Password"});
            return;
        }

        //now everything is fine and matches return the 200 OK code in the response
        res.status(200).json({
            success:true,
            message:"Login Successful",
            user
        });
    }
    catch(error){
        //if something goes bad prolly db crashed
        res.status(500).json({success:false, message:"Server error during login"});
    }
};


export const updateProfile = async (req: Request, res: Response) => {
    try {
        const { username, newPassword } = req.body;

        if (!username) {
            res.status(400).json({ success: false, message: "Username is required" });
            return;
        }

        const user = await User.findOne({ username });
        if (!user) {
            res.status(404).json({ success: false, message: "User not found" });
            return;
        }

        // Only update if they actually typed something new
        if (newPassword) {
            user.password = newPassword;
        }


        res.status(200).json({ success: true, message: "Profile updated successfully!" });

    } catch (error) {
        res.status(500).json({ success: false, message: "Server error updating profile" });
    }
};

export const getProfile = async (req:Request, res:Response) =>{
    try{
        
        const {username} = req.params;

        if(!username){
            res.status(400).json({success:false, message:"Username is required"});
            return;
        }

        const user = await User.findOne({username});

        if (!user){ //nnot found 
            res.status(404).json({ success: false, message: "User not found" });
            return;
        }

        //iffound return success
        res.status(200).json({
            success:true,
            user
        })

    }
    catch(error){
        res.status(500).json({success:false, message:"Server error fetching profile"});
    }
};



