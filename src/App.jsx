import { useState } from 'react';
import SupCard from './components/SupCard';
import './App.css';
import laptop from './assets/laptop.png';
import smartphone from './assets/smartphone.png';
import auriculares from './assets/auriculares.png';
import monitor from './assets/monitor.png';

function App() {

  const supersData = [
  {
    name: "Laptop",
    valor: 1500,
    description: "Una potente laptop para trabajar y jugar.",
    Stock: 10,
    color: "warning",
    img: laptop,
  },
  {
    name: "Smaprtphone",
    valor: 800,
    description: "Un smpartphone de ultima generacion con una de las mejores camaras.",
    Stock: 0,
    color: "dark",
    img: smartphone,
  },
  {
    name: "Auriculares",
    valor: 200,
    description: "Auriculares con cancelacion de ruido no escucharas nada a tu alrededor.",
    Stock: 5,
    color: "primary",
    img: auriculares,
  },
  {
    name: "Monitor",
    valor: 300,
    description: "Monitor 4k para una experiencia visual inigualable.",
    Stock: 7,
    color: "info",
    img: monitor,
  },
];
const [listaSups] = useState(supersData)
  
  return (
    <>
    <h1 className="mb-5 fw-bold text-primary titulo">
        TechStore - Tu Destino para la Mejor Tecnología
      </h1>
    <div className='listaSups'>
        {listaSups.map( 
          (superx, index)=> 
          < SupCard name={superx.name} 
                    valor={superx.valor}
                    description={superx.description} 
                    Stock={superx.Stock} 
                    color={superx.color}
                    img={superx.img}  
                    key={index}
          /> )}
      </div>
      <div>
      </div>
    </>
  )
}

export default App;
