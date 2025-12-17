import { useState } from "react";
function Login() {
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  // let [login, setLogin] = useState("");

  const storeDname = localStorage.getItem("Name");
  const storedEmail = localStorage.getItem("Email");
  const storedPassword = localStorage.getItem("Password");
  function handleSubmit(e) {
    e.preventDefault(); 
    if (email === storedEmail && password === storedPassword) {
      alert("Welcome! ",storeDname);
      console.log("Welcome! ");
      
    }
     else {
      alert("User not found. Please create an account.");
    }
  }
  return (
    <>
      <form onSubmit={handleSubmit} className="bg-green-600 " >
        <label>Email:</label>
        <input
          type="email"
          className="border rounded-md text-white "
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <label>Password:</label>
        <input
          type="password"
          className="border rounded-md  text-white"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          className="bg-blue-700 border-4 text-amber-50 rounded-2xl px-2 py-2 "
          onClick={(e) => setLogin(e.target.value)}
        >
          Log In
        </button>
      </form>
    </>
  );
}
export default Login;
