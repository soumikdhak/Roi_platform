import { User } from "../models/user.model.js";

export const generateUserCode = async ():Promise<string> => {
    const latestUser = await User.findOne().sort({ createdAt: -1 });

    if(!latestUser) return "0001"

    let lastCode = Number(latestUser.userCode);

    let newCode = ++lastCode;

    const code:string = String(newCode).padStart(4, "0")

    return code;
} 
