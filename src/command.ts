import { CLICommand } from "./state.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";

/**
 * Returns the pre-defined map of commands in the Pokedex CLI.
 * 
 * @returns record of commands
 */
export function getCommands(): Record<string, CLICommand> {
    return {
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