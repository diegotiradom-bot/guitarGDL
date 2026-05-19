

import './App.css'

import Header from './componentes/Header'
import Guitar from './componentes/Guitar'
import { useCarrito } from './hooks/useCarrito'


function App() {

    const{data, carrito, addToCart, removeFromCarrito, incrementQuantity, decrementQuantity, empycarrito, isEmpty, carritoTotal} = useCarrito()
    



  return (
    <>
      <Header 
      carrito={carrito}
      removeFromCarrito={removeFromCarrito}
      incrementQuantity={incrementQuantity}
      decrementQuantity={decrementQuantity}
      empycarrito={empycarrito}
      isEmpty={isEmpty}
      carritoTotal={carritoTotal}
      />
     
    

    <main className="container-xl mt-5">
        <h2 className="text-center">Our Collection</h2>

        <div className="row mt-5">

            {data.map((guitar)=>( 
                <Guitar 
                key={guitar.id}
                guitar={guitar}
                addToCart={addToCart}
                />) )}
            
         
            
        </div>
    </main>


    <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
            <p className="text-white text-center fs-4 mt-4 m-md-0"> Guitar<span style={{ color: 'orange' }}>GDL</span> - All rights reserved</p>
        </div>
    </footer>

    </>
  )
}

export default App
