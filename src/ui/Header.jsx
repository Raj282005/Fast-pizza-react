import { Link } from "react-router-dom";
import { SearchOrder } from "../features/order/SearchOrder";
import { UserName } from "../features/user/UserName";

const Header = ({ name }) => {
  return (
    <header className="sm:px-6 flex justify-between items-center bg-yellow-400 p-5 border-b border-stone-400 uppercase">
      <Link to="/">Rajesh-pizza.co</Link>
      <SearchOrder />
      <UserName/>
    </header>
  );
};
export default Header;
