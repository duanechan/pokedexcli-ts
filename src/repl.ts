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