// Test ID: IIDSAT

import { useLoaderData } from "react-router-dom";
import { getOrder } from "../../services/apiRestaurant";
import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from "../../utils/helpers";
import OrderItem from "../order/OrderItem"
import { useSelector } from "react-redux";
import { getCartData, getTotalCartPrice } from "../cart/cartSlice";

function Order() {
  const order = useLoaderData();
  const price=useSelector(getTotalCartPrice)
const carts= useSelector(getCartData)
  // Everyone can search for all orders, so for privacy reasons we're gonna gonna exclude names or address, these are only for the restaurant staff
  const {
    id,
    status,
    priority,
    priorityPrice,
    orderPrice,
    estimatedDelivery,
    cart,
  } = order;
  const deliveryIn = calcMinutesLeft(estimatedDelivery);

  return (
    <div className="py-6 px-6 space-y-9 ">
      <div className="flex justify-between items-center flex-wrap">
        <h2 className="text-xl font-semibold">Order #{id} status</h2>

        <div className="space-x-2">
          {priority && <span className= "tracking-wide bg-red-500 text-red-50 uppercase text-sm rounded-full py-1 px-4">Priority</span>}
          <span  className="bg-green-500 mx-3 text-green-50 uppercase text-sm rounded-full py-1 px-4">{status} order</span>
        </div>
      </div>

      <div className="flex items-center flex-wrap justify-between gap-2 bg-stone-200 py-4 px-3">
        <p className="font-medium">
          {deliveryIn >= 0
            ? `Only ${calcMinutesLeft(estimatedDelivery)} minutes left 😃`
            : "Order should have arrived"}
        </p>
        <p className="text-xs text-stone-500">(Estimated delivery: {formatDate(estimatedDelivery)})</p>
      </div>
<ul className="divide-stone-200 divide-y-2 border-b border-t">
  {carts.map((item)=><OrderItem item={item} key={item}/>)}
</ul>
      <div className="flex items-start justify-between flex-col text-sm bg-stone-200 py-6 px-6">
        <p className="mb-2 text-stone-600">Price pizza: {formatCurrency(price)}</p>
        {priority && <p className="mb-2  text-stone-600">Price priority: {formatCurrency(priorityPrice)}</p>}
        <p className="mb-2 text-stone-950 text-sm font-semibold">To pay on delivery: {formatCurrency(price + priorityPrice)}</p>
      </div>
    </div>
  );
}
export async function loader({ params }) {
  const order = await getOrder(params.orderID);
  return order;
}
export default Order;
