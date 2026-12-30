export function shuffleCards(cards) {
    const shuffled = [...cards];

    for (let i = shuffled.length - 1; i > 0; i--) {
        // iterate backwards through the array

        const j = Math.floor(Math.random() * (i + 1));
        // choose a random position within the array (includes 0, excludes 1)
        // Math.random() * (i+1) scales the number to a number between 0 and i+1 (excludes i+1)
        // Math.floor() rounds down to nearest integer

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        // swap spots
    }

    return shuffled;
}