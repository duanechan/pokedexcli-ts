import { initState } from "./state.js";

/**
 * Cleans the user input by trimming, lowercasing the
 * raw input, and then splitting it by whitespace (`/\s+/`).
 * 
 * @param input the raw user input
 * @returns the cleaned input
 */
export function cleanInput(input: string): string[] {
    const s = input.trim().toLowerCase();
    return s === "" ? [] : s.split(/\s+/);
}

/**
 * Starts the Pokedex CLI REPL.
 */
export function startREPL() {
    const state = initState();

    state.rl.prompt();

    state.rl.on("line", async (input: string) => {
        const args = cleanInput(input)
        if (args.length === 0) {
            state.rl.prompt();
            return;
        }

        const command = state.commands[args[0]];
        if (command === undefined) {
            console.log("Unknown command");
        } else {
            await command.callback(state, ...args.slice(1));
        }

        state.rl.prompt();
    });
}