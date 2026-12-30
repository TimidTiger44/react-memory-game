
export const getPokemonInfo = async (pokemonName) => {

    const baseUrl = "https://pokeapi.co/api/v2/pokemon/";
    try {
        const response = await fetch(`${baseUrl}${pokemonName.trim().toLowerCase()}`);
        
        if(!response.ok) {
            throw new Error(`HTTP Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();

        if (!data?.name) {
            // chaining operator prevents an error if data is null or undefined
            throw new Error(`Pokemon info not found for ${pokemonName}`);
        } 

        return {
            id: data.id,
            name: data.name,
            type: data.types[0].type.name,
            ability: data.abilities[0].ability.name,
            image: data.sprites.other["official-artwork"].front_default
            // had to use the ["official-artwork"] bracket notation because of the hypen
        }

    } catch(error) {
        console.error(`Failed to fetch Pokemon data:`, error.message);
        throw error
    }

}