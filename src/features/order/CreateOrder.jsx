// import { useState } from "react";
import { Form, redirect, useActionData, useNavigation } from "react-router-dom";
import { createOrder } from "../../services/apiRestaurant";
import { Button } from "../../ui/Button";
import { useDispatch, useSelector } from "react-redux";
import { fetchAddress, updateName } from "../user/UserSlice";
import { clearCart, getCartData, getTotalCartPrice, userNameData } from "../cart/cartSlice";
import EmptyCart from "../cart/EmptyCart"
import Store from "../../Store"

// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str
  );


function CreateOrder() {
  // const [withPriority, setWithPriority] = useState(false);
const dispatch=useDispatch()
  // const cart = fakeCart;
  const cart = useSelector(getCartData);
  const navigation = useNavigation();
  const formErrors = useActionData();
  const isSubmiting = navigation.state === "submitting";
  const toatalPrice=useSelector(getTotalCartPrice)
const username=useSelector(userNameData)
 dispatch( updateName(username))
 if(!cart.length) return <EmptyCart/>
  return (
    <div className="px-4 py-4">
      <h2 className="mb-8  text-xl  font-semibold">Ready to order? Lets go!</h2>
      <button onClick={()=>dispatch(fetchAddress)}>Get Position</button>

      <Form method="POST">
        <div className="mb-5 flex gap-2 flex-col sm:flex-row sm:items-center" >
          <label className="sm:basis-40">First Name</label>
          <input value={username} readOnly type="text" name="customer" required className="input grow"/>
        </div>

        <div  className="mb-5 flex gap-2 flex-col sm:flex-row sm:items-center">
          <label  className="sm:basis-40">Phone number</label>
          <div  className="grow">
            <input type="tel" name="phone" required className="input w-full"/>
          {formErrors?.phone && <p className="text-xs mt-2 text-red-700 bg-red-100 p-2 rounded-md">{formErrors.phone}</p>}

          </div>
        </div>

        <div className="mb-5 flex gap-2 flex-col sm:flex-row sm:items-center">
          <label  className="sm:basis-40">Address</label>
          <div  className="grow">
            <input type="text" name="address" required  className={"input w-full"}/>
          </div>
        </div>

        <div  className="mb-12 flex items-center gap-5">
          <input
            type="checkbox"
            name="priority"
            id="priority"
            className="h-6 w-6 accent-yellow-500 focus:ring focus:ring-offset-2 focus:outline-none focus:ring-yellow-400 transition-all duration-300"
            // value={withPriority}
            // onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label className="font-medium " htmlFor="priority">Want to yo give your order priority?</label>
        </div>
        <input type="hidden" value={JSON.stringify(cart)} name="cart" />
        <div>
          <Button disabled={isSubmiting} type="small">
            {isSubmiting ? "placing Order..." : `Order now $ ${toatalPrice}` }
          </Button>
        </div>
      </Form>
    </div>
  );
}
export async function action({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  // console.log(data);
  const order = {
    ...data,
    cart: JSON.parse(data.cart),
    priority: data.priority === "on",
  };
  const erros = {};
  if (!isValidPhone(data.phone)) erros.phone = "Please Check Your Number ";
  if (Object.keys(erros).length > 0) return erros;

  const newOrder = await createOrder(order);

  // Store.dispatch(clearCart())

  return redirect(`/order/${newOrder.id}`);
}

export default CreateOrder;
