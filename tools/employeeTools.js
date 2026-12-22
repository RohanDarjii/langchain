import { readFile} from "fs/promises";

export async function getEmployeeData() {
    try {
        const data = await readFile("./data/employees.json", "utf-8");
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading employee data:", error);
        return [];
    }
}
