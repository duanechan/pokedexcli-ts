import { State } from './state.js'

export async function commandHelp(state: State) {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n");

    for (const [k, v] of Object.entries(state.commands)) {
        console.log(`${k}: ${v.description}`)
    }
}