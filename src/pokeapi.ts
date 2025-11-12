import { Cache } from "./pokecache.js";
import { ShallowLocations, Location, Pokemon } from "./model.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    cache: Cache

    constructor(cacheInterval: number) {
        this.cache = new Cache(cacheInterval);
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = !pageURL ? PokeAPI.baseURL + "/location-area" : pageURL
        
        const data = this.cache.get<ShallowLocations>(url)
        if (data) return data;

        const response = await fetch(url, { headers: { Accept: "application/json" } });
        if (!response.ok) throw new Error(`Failed to fetch: ${response.status}`);

        this.cache.add(url, response);

        return response.json();
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

        const data = this.cache.get<Location>(url)
        if (data) return data;

        const response = await fetch(url, { headers: { Accept: "application/json" } });
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error(`Location ${locationName} does not exist.`)
            }
            throw new Error(`Failed to fetch: ${response.status}`);
        }

        this.cache.add(url, response);

        return response.json();
    }

    async fetchPokemon(pokemonName: string): Promise<Pokemon> {
        const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;

        const data = this.cache.get<Pokemon>(url);
        if (data) return data;

        const response = await fetch(url, { headers: { Accept: "application/json" } });
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error(`Pokemon ${pokemonName} does not exist.`)
            }
            throw new Error(`Failed to fetch: ${response.status}`);
        }
        this.cache.add(url, response);

        return response.json();
    }
}
