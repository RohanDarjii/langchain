import { ChatGoogle } from "@langchain/google";
import dotenv from "dotenv";
dotenv.config();

export async function model() { 
    const model = new ChatGoogle({
        model: "gemini-3.5-flash-lite",
        apiKey: process.env.GOOGLE_API_KEY,
    });
    return model;
}
