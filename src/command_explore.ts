import { Location } from "./model.js";
import { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
    if (args.length === 0) throw Error("Location name/id is required");

    try {
        for (const arg of args) {
            const response: Location = await state.api.fetchLocation(arg.trim());
            console.log(`Exploring ${response.name}...`)
            console.log("Found Pokemon:")
            for (const { pokemon } of response.pokemon_encounters) {
                console.log(` - ${pokemon.name}`)
            }
        }
    } catch (e) {
        console.log(e instanceof Error ? e.message : String(e));
    }
}