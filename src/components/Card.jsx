import '../styles/Card.css';
import cardBack from '../assets/card-back.png';

export function Card({flipped, name, cardId, pokemonId, type, url, ability, onClick}) {

    return (
        <button 
            className={`card ${flipped ? `${type}  front` : "back"}`}
            id={cardId}
            data-id={pokemonId}
            onClick={onClick}
        >
        { flipped ? (
            <>
                <h3 className="pokemon-name">{name}</h3>
                <div className="pokemon-photo-container">
                    <img src={url} alt={`Sticker of ${name}`} />
                </div>
                <p className="pokemon-type">{`${type.charAt(0).toUpperCase() + type.slice(1)} Type`}</p>
                <p className="pokemon-ability">{`Main attack: ${ability.charAt(0).toUpperCase() + ability.slice(1)}`}</p>
            </>
            ) : (
            <img className="card-back-image" src={cardBack} alt="Face down card" />
                
    )}
        </button>
    )
}