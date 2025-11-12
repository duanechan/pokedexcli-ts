import { State } from "./state.js";

export async function commandClear(state: State) {
    process.stdout.write("\x1Bc");
    state.rl.prompt();
}