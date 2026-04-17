import '../css/mainPage.css'
import CardsGrid from './CardsGrid.jsx'

function MainPage() {
    return (
        <main>
            <section className="main-text">
                <h1 className="main-title">Reliable, efficient delivery</h1>
                <h2 className="main-sub-title">Powered by Technology</h2>
                <p className="main-paragraph">Our Artificial Intelligence powered tools use millions of project data points to ensure that your project is successful</p>
            </section>
            <CardsGrid />
        </main>
    );
}

export default MainPage;