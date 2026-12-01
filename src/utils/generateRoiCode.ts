import { ROIHistory } from '../models/RoiHistory.model.js';

export const generateRoiCode = async ():Promise<string> => {
    const latestROI = await ROIHistory.findOne().sort({ createdAt: -1 });

    if(!latestROI) return "0001"

    let lastCode = Number(latestROI.roiCode);

    let newCode = ++lastCode;

    const code:string = String(newCode).padStart(4, "0")

    return code;
}; 