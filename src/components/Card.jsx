import '../styles/Card.css';

export function Card({name, cardId, pokemonId, type, url, ability, onClick}) {

    return (
        <button 
        className={`card ${type} front`}
        id={cardId}
        data-id={pokemonId}
        onClick={onClick}
        >
            <h3 className="pokemon-name">{name}</h3>
            <div className="pokemon-photo-container">
                <img src={url} alt={`Sticker of ${name}`} />
            </div>
            <p className="pokemon-type">{`${type.charAt(0).toUpperCase() + type.slice(1)} Type`}</p>
            <p className="pokemon-ability">{`Main attack: ${ability.charAt(0).toUpperCase() + ability.slice(1)}`}</p>
        </button>
    )
}