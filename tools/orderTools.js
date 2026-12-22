import { readFile} from "fs/promises";
import { tool } from "@langchain/core/tools";
import { z } from "zod";

export async function getOrderData() {
    try {
        const data = await readFile("./data/orders.json", "utf-8");
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading order data:", error);
        return [];
    }
}

export const orderTool = tool( (customerId) => getOrderData(), {
    name: "getOrderData",
    description: "Find all orders for a given customer ID.",
    schema: z.object({
        customerId: z.number(),
    }),
});

