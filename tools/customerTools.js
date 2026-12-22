import { readFile } from "fs/promises"; 
import * as z from "zod"
import { tool } from "langchain"

export async function getCustomerData() {
    try {
        const data = await readFile("./data/customers.json", "utf-8");
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading customer data:", error);
        return [];
    }
}

export const customerTool = tool( ()=> getCustomerData(), {
    name: "getCustomerData",
    description: "Get customer data from customers.json file",
    schema: z.object({}),
});
