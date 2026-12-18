import { NextResponse, type NextRequest } from "next/server";
import { kindOf, type Weather } from "@/lib/weather";

const KARACHI = { lat: "24.86", lon: "67.01", city: "Karachi" }; // Used locally, where Vercel adds no location

export async function GET(request: NextRequest) {
    const header = (name: string) => request.headers.get(`x-vercel-ip-${name}`);
    const lat = Number(header("latitude") ?? KARACHI.lat);
    const lon = Number(header("longitude") ?? KARACHI.lon);
    const city = header("city") ? decodeURIComponent(header("city")!) : header("latitude") ? "" : KARACHI.city;
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return NextResponse.json(null);

    // Rounded to about 10 km, so nearby visitors share one cached answer
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(1)}&longitude=${lon.toFixed(1)}&current=temperature_2m,weather_code`;
    try {
        const response = await fetch(url, { next: { revalidate: 900 } });
        if (!response.ok) return NextResponse.json(null);
        const { current } = await response.json();
        const weather: Weather = { kind: kindOf(current.weather_code), temp: Math.round(current.temperature_2m), city, south: lat < 0 };
        return NextResponse.json(weather, { headers: { "Cache-Control": "private, max-age=900" } });
    } catch {
        return NextResponse.json(null); // The street stays clear
    }
}
