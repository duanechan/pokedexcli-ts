import { createInterface } from "node:readline";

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
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > "
    });

    rl.prompt()
    rl.on("line", (input) => {
        const args = cleanInput(input)
        if (args.length === 0) {
            rl.prompt();
            return;
        }
        console.log("Your command was:", args[0])
        rl.prompt();
    })
}