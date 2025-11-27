import { formatCurrency } from "../../utils/helpers";
import {Button} from "../../ui/Button"
import { useDispatch, useSelector } from "react-redux";
import { addItmes, getCurrentQunatityById,  } from "../cart/cartSlice";
import { DeleteItems } from "../cart/DeleteItems";
import { UpdateItmesQunatity } from "../cart/UpdateItmesQunatity";
function MenuItem({ pizza }) {
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;
  const dispatch=useDispatch()
const currentQuantity=useSelector(getCurrentQunatityById(id))
const isInCart=currentQuantity>0
  const handleAddItems=()=>{
  const newItems={
      pizzaId:id,
      name,
      quantity:1,
      unitPrice,
      totalPrice:unitPrice*1
  }
  dispatch(addItmes(newItems))
}
  return (
    <li className="flex gap-4 py-2 ">
      <img src={imageUrl} alt={name} className={`h-24 ${soldOut?"opacity-70 grayscale":""}`}/>
      <div className="flex flex-col grow pt-0.5">
        <p className="font-medium">{name}</p>
        <p className="text-sm italic text-stone-500 capitalize">{ingredients.join(", ")}</p>
        <div className="mt-auto flex items-center justify-between">
          {!soldOut ? <p className="text-sm">{formatCurrency(unitPrice)}</p> : <p className="text-sm uppercase font-medium text-stone-500">Sold out</p>}
          {isInCart && <div className="flex items-center gap-3 sm:gap-8">
<UpdateItmesQunatity pizzaId={id} currentQuantity={currentQuantity}/>
            <DeleteItems pizzaId={id} />
          </div> }
      {!soldOut && !isInCart &&( <Button onClick={handleAddItems} type="small">add to cart</Button>)}

        </div>
      </div>
    </li>
  ); 
}
export default MenuItem;
