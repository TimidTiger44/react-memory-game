import '../styles/Card.css';
import fallbackImage from '../assets/gold-question-mark.png';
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
                    <img src={url || fallbackImage} 
                        alt={`Sticker of ${name}`} 
                        onError={e => {
                            // onError handler executes when the browser fails to load the image
                            // and replaces its source with your local fallback image
                            // this handles both missing URLs and failed image requests 
                            if (e.currentTarget.src !== fallbackImage) {
                                e.currentTarget.src = fallbackImage;
                            }
                        }}
                    />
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