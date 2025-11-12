import { Pokemon } from './model.js';
import { State } from './state.js'

export async function commandCatch(state: State, ...args: string[]) {
    if (args.length === 0) throw Error("Pokemon name/id is required");

    try {
        const response: Pokemon = await state.api.fetchPokemon(args[0]);
        console.log(`Throwing a Pokeball at ${response.name}...`);
        
        const maxExp = 300;
        const difficulty = Math.min(response.base_experience / maxExp, 1);
        const catchChance = 1 - difficulty * 0.8;
        const roll = Math.random();

        if (roll < catchChance) {
            console.log(`${response.name} was caught!`);
            state.pokedex[response.name] = response;
        } else {
            console.log(`${response.name} escaped!`);
        }
    } catch (e) {
        console.log(e instanceof Error ? e.message : String(e));
    }


} 