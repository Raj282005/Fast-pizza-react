import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const SearchOrder = () => {
  const navigate = useNavigate();
  const [query, setquery] = useState("");
  const handleInput = (e) => {
    setquery(e.target.value);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query) return;
    navigate(`/order/${query}`);
    setquery("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        className=" rounded-full px-4 py-2 text-sm bg-yellow-100 sm:focus:w-72 focus:ring focus:ring-yellow-500 focus:ring-opcity-50 transition-all placeholder:text-stone-400 sm:w-64 focus:outline-none"
        type="text"
        placeholder="Search Your Order#"
        onChange={handleInput}
        value={query}
      />
    </form>
  );
};
