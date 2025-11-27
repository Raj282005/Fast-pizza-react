import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getTotalCartPrice, getTotalCartQuantity } from "./cartSlice";

function CartOverview() {
  const totalCartQuantity=useSelector(getTotalCartQuantity)
  const totalCartPrice=useSelector(getTotalCartPrice)
 if (!totalCartQuantity)return null
  return (
    <div className="flex justify-between items-center p-3 bg-stone-800 text-stone-200 md:text-base sm:px-3s text-sm uppercase">
      <p className="space-x-4 sm:space-x-6 font-semibold text-stone-300">
        <span>{totalCartQuantity} pizzas</span>
        <span>$ {totalCartPrice}</span>
      </p>
      <Link to="/cart">Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;
