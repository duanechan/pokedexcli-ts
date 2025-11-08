import { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
    if (args.length === 0) throw Error("Location name/id is required");

    for (const arg of args) {
        const location = await state.api.fetchLocation(arg.trim());
        console.log(`Exploring ${location.name}...`)
        console.log("Found Pokemon:")
        for (const { pokemon } of location.pokemon_encounters) {
            console.log(` - ${pokemon.name}`)
        }
    }
}