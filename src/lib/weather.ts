export type Weather = { kind: "clear" | "cloudy" | "fog" | "rain" | "snow" | "storm"; temp: number; city: string; south: boolean };

/** Turns a WMO weather code, as Open-Meteo returns it, into what the street draws */
export function kindOf(code: number): Weather["kind"] {
    if (code >= 95) return "storm";
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
    if (code >= 51) return "rain";
    if (code === 45 || code === 48) return "fog";
    if (code >= 2) return "cloudy";
    return "clear";
}

export type Season = "winter" | "spring" | "summer" | "autumn";

/** month is 0 to 11, as Date.getMonth() gives it. The south has the seasons the other way round. */
export function seasonOf(month: number, south = false): Season {
    const seasons: Season[] = ["winter", "spring", "summer", "autumn"];
    return seasons[(Math.floor(((month + 1) % 12) / 3) + (south ? 2 : 0)) % 4];
}
