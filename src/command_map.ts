import { ShallowLocations } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandMap(state: State) {
    const response: ShallowLocations = await state.api.fetchLocations(state.nextLocationsURL);
    state.nextLocationsURL = response.next;
    state.prevLocationsURL = response.previous;

    for (const location of response.results) {
        console.log(location.name);
    }
}