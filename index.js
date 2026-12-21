import { model } from "./model.js";

const chatModel = await model();

const res = await chatModel.invoke([
    ["system", "You are a helpful assistant."],
    ["human", "What is the capital of France?"],
]);

console.log(res.text);