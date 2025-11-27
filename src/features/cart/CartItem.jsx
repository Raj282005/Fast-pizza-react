
import { useSelector } from "react-redux";
import { formatCurrency } from "../../utils/helpers";
import { DeleteItems } from "./DeleteItems";
import { UpdateItmesQunatity } from "./UpdateItmesQunatity";
import { getCurrentQunatityById } from "./cartSlice";
function CartItem({ item }) {
  const { pizzaId, name, quantity, totalPrice } = item;
const currentQuantity=useSelector(getCurrentQunatityById(pizzaId))
  return (
    <li className="py-3 sm:flex sm:items-center sm:justify-between space-x-2">
      <p className="mb-1 sm:mb-0">
        {quantity}&times; {name}
      </p>
      <div className="flex gap-6 justify-between items-center">
        <p className="text-sm font-bold">{formatCurrency(totalPrice)}</p>
        {/* <Button type="small">Delete</Button> */}
        <UpdateItmesQunatity pizzaId={pizzaId} currentQuantity={currentQuantity}/>
        <DeleteItems pizzaId={pizzaId}/>
      </div>
    </li>
  );
}

export default CartItem;
