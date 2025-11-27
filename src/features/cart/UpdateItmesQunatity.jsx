import { useDispatch } from "react-redux"
import { Button } from "../../ui/Button"
import { decreseItems, incereaseItems } from "./cartSlice"

export const UpdateItmesQunatity = ({pizzaId,currentQuantity}) => {
  const dispath=useDispatch()
  function handleDecrese(){
dispath(decreseItems(pizzaId))

  }
  function handleIncrease(){
    dispath(incereaseItems(pizzaId))
  }
  return (
    <div className="flex gap-2 items-center md:gap-3">
<Button type="round" onClick={handleDecrese}>-</Button>
<span className="text-sm font-medium ">{currentQuantity}</span>
<Button type="round" onClick={handleIncrease}>+</Button>
    </div>
  )
}
