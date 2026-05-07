import {Router} from "express";
import { signup, login, updateProfile, getProfile } from "../controllers/authController"

const router = Router();

// router.post("/signup", signup);
// router.post("/login",login);
// router.get("/profile/:username", getProfile);
// router.put("/profile", updateProfile);


export default router;