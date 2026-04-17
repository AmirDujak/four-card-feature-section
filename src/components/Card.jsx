import '../css/card.css'

function Card({ cardData }) {
    const colorArriba = ["border-cyan", "border-red", "border-orange", "border-blue"];

    return (
        <article className={"card " + colorArriba[(cardData.id -1)]}>
            <div className="card-text">
                <p className="card-title">{cardData.title}</p>
                <p className="card-description">{cardData.description}</p>
            </div>
            <div className="card-image-div">
                <img src={cardData.img} alt={cardData.title} className="card-image" />
            </div>
        </article>
    );
}

export default Card