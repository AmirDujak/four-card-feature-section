import '../css/cardsGrid.css'
import Card from './Card.jsx'

const CardsData= [
    {title: "Supervisor", description: "Monitors activity to identify project roadblocks", img: '/images/icon-supervisor.svg', id: 1},
    {title: "Team Builder", description: "Scans our talent network to create the optimal team for your project", img: '/images/icon-team-builder.svg', id: 2},
    {title: "Karma", description: "Regularly evaluates our talent to ensure quality", img: '/images/icon-karma.svg', id: 3},
    {title: "Calculator", description: "Uses data from past projects to provide better delivery estimates", img: '/images/icon-calculator.svg', id: 4}
]

function CardsGrid() {
    return (
        <section className="cards-grid">
            {CardsData.map((cardData) => 
                <Card key={cardData.id} cardData={cardData} /> 
            )}
        </section>
    );
}

export default CardsGrid;