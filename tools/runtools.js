import { productTool } from "../tools/productTools.js";
import { customerTool } from "../tools/customerTools.js";
import { orderTool } from "../tools/orderTools.js";

export async function runtools(call) {

    if (call.name === "getProductData") {

        return await productTool.invoke(call);

    } else if (call.name === "getCustomerData") {

        return await customerTool.invoke(call);

    } else if (call.name === "getOrderData") {

        return await orderTool.invoke(call);

    } else {

        throw new Error(`Unknown tool: ${call.name}`);
    }
}