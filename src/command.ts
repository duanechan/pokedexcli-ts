import { CLICommand } from "./state.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandClear } from "./command_clear.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";

/**
 * Returns the pre-defined map of commands in the Pokedex CLI.
 * 
 * @returns record of commands
 */
export function getCommands(): Record<string, CLICommand> {
    return {
        inspect: {
            name: "catch",
            description: "Inspect a Pokemon from the Pokedex",
            callback: commandInspect,
        },
        catch: {
            name: "catch",
            description: "Catch a Pokemon",
            callback: commandCatch,
        },
        clear: {
            name: "clear",
            description: "Clear Pokedex screen",
            callback: commandClear,
        },
        explore: {
            name: "explore <name|id>",
            description: "Explore a location by name or id",
            callback: commandExplore,
        },
        map: {
            name: "map",
            description: "Display next 20 locations",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Display previous 20 locations",
            callback: commandMapb,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        exit: {
            name: "exit",
            description: "Exits the Pokedex",
            callback: commandExit,
        },
    };
}