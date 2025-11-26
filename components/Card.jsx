import './Card.css';

function Card({ Car }) {

    return (
        <div className="card">
            <h2>{Car.model}</h2>
            <ul>
                <li>
                    <span>Marca:</span> {Car.brand}
                </li>
                <li><span>Categoria:</span> {Car.category}
                </li>
                <li>
                    <span>Ano:</span> {Car.year}
                </li>
                <li>
                    <span>Km:</span> {Car.km} 
                </li>
                <li>
                    <span>Preço:</span> {Car.price}
                </li>
            </ul>
        </div>
    );
}

export default Card;