import { ShallowLocations } from "./model.js";
import { State } from "./state.js";

export async function commandMap(state: State) {
    try {
        const response: ShallowLocations = await state.api.fetchLocations(state.nextLocationsURL);
        state.nextLocationsURL = response.next;
        state.prevLocationsURL = response.previous;

        for (const location of response.results) {
            console.log(location.name);
        }
    } catch (e) {
        console.log(e instanceof Error ? e.message : String(e));
    }
    
}