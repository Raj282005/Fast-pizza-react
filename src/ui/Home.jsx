import { useSelector } from "react-redux";
import CreateUser from "../features/user/CreateUser";
import { Button } from "./Button";

function Home() {
  const username=useSelector((state)=>state.user.username)
  return (
    <div className="mt-10 text-center md:my16 px-15">
      <h1 className="text-xl font-semibold md:text-3xl sm:text-2xl mb-4">
        The best pizza.
        <span className="text-yellow-400 ">
          <br />
          Straight out of the oven, straight to you.
        </span>
      </h1>
      {username===""?<CreateUser />: <Button type="primary" to="./menu">Continue Ordering, {username}</Button>}
    </div>
  );
}

export default Home;
