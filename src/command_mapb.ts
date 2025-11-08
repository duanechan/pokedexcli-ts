import { ShallowLocations } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandMapb(state: State) {
    const response: ShallowLocations = await state.api.fetchLocations(state.prevLocationsURL);
    state.nextLocationsURL = response.next;
    state.prevLocationsURL = response.previous;

    for (const location of response.results) {
        console.log(location.name);
    }
}