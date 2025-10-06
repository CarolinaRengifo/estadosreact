import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { useState } from 'react'
import styles from './../css/SupCard.module.css'


const SupCard = ({name, valor, description, Stock, img}) =>{
const [numeroStock, setNumeroStock] = useState(Stock)

const handleBuy = () => {
    if (numeroStock > 0) setNumeroStock(numeroStock - 1);
};

const isAvailable = numeroStock > 0;


    return (
        
        <div className={`card bg-transparent ${styles.superCard}`}>
            <div className='card-header bg-transparent border-0 text-center'> 
                <strong>{name}</strong>
            </div> 
        <div className={`card-center`}>
        <img src={img} alt={name}/> 
        </div>
            <div className='card-body bg-transparent border-0 text-center'>
                <p className='priceBox'>${valor}</p>
                <p>{description}</p>
            </div>
        
            <div className='card-footer bg-transparent border-0 text-center'>
            <p className={`fw-semibold ${isAvailable ? "text-success" : "text-danger"}`}>
                    {isAvailable 
                    ? `En Stock: ${numeroStock}` 
                    : "Agotado"}
            </p> 
            </div>

            <div className="card-footer bg-transparent border-0 text-center">
                <button className={`btn ${isAvailable ? "btn-primary" : "btn-secondary"}`} 
                disabled={!isAvailable} onClick={handleBuy}>{isAvailable ? "Comprar" : "Sin Stock"}
                </button>
            </div>
        </div>
    )
} 
export default SupCard