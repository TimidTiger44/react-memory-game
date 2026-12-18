import '../styles/Card.css';

export function Card({name, type, url, ability}) {

    return (
        <button className={`card ${type} front`}>
            <h3 className="pokemon-name">{name}</h3>
            <div className="pokemon-photo-container">
                <img src={url} alt={`Sticker of ${name}`} />
            </div>
            <p className="pokemon-type">{`${type.charAt(0).toUpperCase() + type.slice(1)} Type`}</p>
            <p className="pokemon-ability">{`Main attack: ${ability.charAt(0).toUpperCase() + ability.slice(1)}`}</p>
        </button>
    )
}