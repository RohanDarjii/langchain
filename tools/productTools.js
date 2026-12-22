import { readFile} from "fs/promises";
import { tool } from "@langchain/core/tools";
import { z } from "zod";

export async function getProductData() {
    try {
        const data = await readFile("./data/products.json", "utf-8");
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading product data:", error);
        return [];
    }
}

export const productTool = tool( (productId) => getProductData(), {
    name: "getProductData",
    description: "Find all products for a given product ID.",
    schema: z.object({
        productId: z.number(),
    }),
});