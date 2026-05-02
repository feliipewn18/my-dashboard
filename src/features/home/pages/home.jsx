import { useCounter } from "../../zustand-example/store/zustand-example-store"

export function HomePage () {
  const{ counter } = useCounter() 
  return (<div>Hola desde Home, este es el valor actual del counter: {counter}</div>)
}