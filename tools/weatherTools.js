import { readFile} from "fs/promises";

export async function getWeatherData() {
    try {
        const data = await readFile("./data/weather.json", "utf-8");
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading weather data:", error);
        return [];
    }
}

