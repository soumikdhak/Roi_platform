import { Investment } from "../models/investment.model.js";

export const generateInvestmentCode = async ():Promise<string> => {
    const latestInvestment = await Investment.findOne().sort({ createdAt: -1 });

    if(!latestInvestment) return "0001"

    let lastCode = Number(latestInvestment.investmentCode);

    let newCode = ++lastCode;

    const code:string = String(newCode).padStart(4, "0")

    return code;
} 
