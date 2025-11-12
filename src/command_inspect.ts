import { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]) {
    if (args.length === 0) throw new Error("Pokemon name is required");

    const pokemon = state.pokedex[args[0]];
    if (!pokemon) {
        console.log("you have not caught that pokemon");
        return;
    }

    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);
    console.log("Stats:")
    for (const prop of pokemon.stats) {
        console.log(`  -${prop.stat.name}: ${prop.base_stat}`);
    }
    console.log("Types:")
    for (const { type } of pokemon.types) {
        console.log(`  - ${type.name}`)
    }
}