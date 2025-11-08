import { State } from "./state.js";

export async function commandClear(state: State) {
    state.rl.write("\n\n\n\n\n\n\n\n")
    state.rl.prompt();
}