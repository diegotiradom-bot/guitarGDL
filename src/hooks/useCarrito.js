
 import { useState, useEffect, useMemo } from 'react'
 import {db} from '../data/db'


export const useCarrito = () => {

   const initialCarrito = () =>{
          const localStorageCarrito = localStorage.getItem('carrito')
          return localStorageCarrito ? JSON.parse(localStorageCarrito) : []
      }
  
      const [data] = useState(db)
      const [carrito, setCarrito] = useState(initialCarrito)
      const MAX_QUANTITY = 5
      const MIN_QUANTITY = 1
  
      useEffect(() => {
          localStorage.setItem('carrito', JSON.stringify(carrito))
      }, [carrito])
  
  
      function addToCart(item){
  
          const itemExist = carrito.findIndex((guitar) => guitar.id === item.id)
          
          if(itemExist >= 0){
              if(carrito[itemExist].quantity >= MAX_QUANTITY) return
              const updatedCart = [...carrito]
              updatedCart[itemExist].quantity ++
              setCarrito(updatedCart)
          }else {
              item.quantity = 1
              setCarrito( [...carrito, item])
          }
          
      }
  
      function removeFromCarrito(itemId){
          setCarrito(prevcarrito => prevcarrito.filter(guitar => guitar.id !== itemId))
    
      }
  
      function incrementQuantity(itemId){
          const updatedCart = carrito.map(guitar => {
              if(guitar.id === itemId && guitar.quantity < MAX_QUANTITY){
                  return {...guitar, quantity: guitar.quantity + 1}
              }
              return guitar
          })
          setCarrito(updatedCart)
      }
  
      function decrementQuantity(itemId){
          const updatedCart = carrito.map(guitar => {
              if(guitar.id === itemId && guitar.quantity > MIN_QUANTITY){
                  return {...guitar, quantity: guitar.quantity - 1}
              }
              return guitar
          })
          setCarrito(updatedCart)
      }
  
      function empycarrito(){
          setCarrito([])
      }

          //state derivado
    const isEmpty = useMemo(() => carrito.length === 0, [carrito])
    const carritoTotal = useMemo(() => carrito.reduce((total, item) => total + (item.quantity * item.price), 0), [carrito])
  
  
    return {
        data,
        carrito,
        addToCart,
        removeFromCarrito,
        incrementQuantity,
        decrementQuantity,
        empycarrito,
        isEmpty,
        carritoTotal
    }

}

