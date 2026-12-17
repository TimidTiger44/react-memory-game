
export function Card(props) {
    return (
        <div className={`card ${props.type} front`}>
            <h3 className="pokemon-name">{props.name}</h3>
            <div className="pokemon-photo-container">
                <img src={props.url} alt={`Sticker of ${props.name}`} />
            </div>
            <p className="pokemon-type">{`${props.type.charat(0).toUpperCase() + props.type.slice(1)} Type`}</p>
            <p className="pokemon-ability">{`Main attack: ${props.ability.toUpperCase()}`}</p>
        </div>
    )
}