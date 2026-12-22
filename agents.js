import { createAgent } from "langchain";
import { productTool } from "./tools/productTools.js";
import { customerTool } from "./tools/customerTools.js";
import { orderTool } from "./tools/orderTools.js";
import { model } from "./models/model.js";

const agent = createAgent({
    model: model,
    tools: [productTool, customerTool, orderTool],
    systemPrompt: `You are a helpful e-commerce assistant.
    Use the appropriate tools when retrieving customer,
    product or order information.
    Do not invent data.`
});

const res = await agent.invoke(
    {
        messages: [
            {
                role: "user",
                content: "how many quantities are available for mac m4?"
            }
        ]
    },
    {
        recursionLimit: 20
    }
);

console.log("Agent response:", res.messages.at(-1).text);