import { ChatGoogle } from "@langchain/google";
import dotenv from "dotenv";
import { productTool } from "../tools/productTools.js";
import { customerTool } from "../tools/customerTools.js";
import { orderTool } from "../tools/orderTools.js";
dotenv.config();


export const model = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GOOGLE_API_KEY,
});
export const ModelwithTools = model.bindTools([
        productTool,
        customerTool,
        orderTool
]);
    
