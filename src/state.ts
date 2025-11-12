import { createInterface, Interface } from "readline";
import { getCommands } from "./command.js";
import { PokeAPI } from "./pokeapi.js";
import { Pokemon } from "./model.js";

export type State = {
    rl: Interface;
    commands: Record<string, CLICommand>;
    pokedex: Record<string, Pokemon>;
    api: PokeAPI;
    nextLocationsURL: string;
    prevLocationsURL: string;
};

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(): State {
    return {
        rl: createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: "Pokedex > "
        }),
        pokedex: {},
        commands: getCommands(),
        api: new PokeAPI(30),
        nextLocationsURL: "",
        prevLocationsURL: "",
    }
}

