import { useState } from "react";
import { Button } from "../../ui/Button";
import { updateName } from "./UserSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

function CreateUser() {
  const [username, setUsername] = useState("");
  const navigate=useNavigate()
const dispatch=useDispatch()
  function handleSubmit(e) {
    e.preventDefault();
if(!username)return null
   dispatch( updateName(username))
   setUsername("")
   navigate("/menu")
  }
  return (
    <form onSubmit={handleSubmit} className="text-center ">
      <p className="mb-4 text-sm text-stone-600 md:text-base">👋 Welcome! Please start by telling us your name:</p>

      <input
        type="text"
        placeholder="Your full name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="w-72 h-8 mb-8 rounded-full input text-sm"
      />

      {username !== "" && (
        <div>
          <Button type="small">Start Ordering</Button>
        </div>
      )}
    </form>
  );
}

export default CreateUser;
