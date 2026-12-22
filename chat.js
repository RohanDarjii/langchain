import { ModelwithTools } from "./models/model.js";
import { runtools } from "./tools/runtools.js";

const messages = [{
        role: "system",
        content: "You are a helpful assistant. You have access to the following tools: getProductData, getCustomerData, and getOrderData. You can use these tools to retrieve information about products, customers, and orders. When you receive a request, you should first determine which tool is appropriate to use based on the information provided. If the request is related to products, use getProductData. If it is related to customers, use getCustomerData. If it is related to orders, use getOrderData. You can also combine information from multiple tools if necessary. Please provide clear and concise responses based on the data retrieved from these tools. If you need to retrieve data, please use the appropriate tool and provide the necessary parameters. If you are unable to find the requested information, please inform the user that the data is not available.",
    },
    {
        role: "human",
        content: "which customer lives in berlin?",
    },   
];

const res = await ModelwithTools.invoke(
    messages
);



const calls = res.tool_calls;

if (calls.length === 0) {
    console.log("No tool calls were made.");
    console.log("llm response: ", res.text);
} else {
    console.log("Tool calls made:", calls);
    const toolresults = await runtools(calls[0]);
    console.log("Tool results:", toolresults);
    const finalResponse = await ModelwithTools.invoke([...messages, res, toolresults]);
    console.log("Final response from model:", finalResponse.text);
}