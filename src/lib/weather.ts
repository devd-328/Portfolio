export type Weather = { kind: "clear" | "cloudy" | "fog" | "rain" | "snow" | "storm"; temp: number; city: string };

/** Turns a WMO weather code, as Open-Meteo returns it, into what the street draws */
export function kindOf(code: number): Weather["kind"] {
    if (code >= 95) return "storm";
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
    if (code >= 51) return "rain";
    if (code === 45 || code === 48) return "fog";
    if (code >= 2) return "cloudy";
    return "clear";
}
