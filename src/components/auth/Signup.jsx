import { useState } from "react";
function Signup() {
  let [fullName, setfullName] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [Cpassword, setCPassword] = useState("");
  

//   let [signUp, setSignUp] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    if(password !== Cpassword){
      alert("Match your password")
      return;
    } 
    if (password.length > 7) {
      alert("Your password is too long please reduce  it to 07");
      console.log(
        "Your password is too long please reduce  it to 07 " + email + password
      );
    } else {
      localStorage.setItem("Name",fullName)
      localStorage.setItem("Email",email)
      localStorage.setItem("Password",password)
      console.log("Welcome User");
    }
   
  }
  return (
    <>
      <form onSubmit={handleSubmit} className="bg-orange-600 ">
        <label>FullName:</label>
        <input
          type="fullName"
          id="fullName"
          className="border rounded-md text-white"
          onChange={(e) => setfullName(e.target.value)}
        />{" "}
        <br />
        <label>Email:</label>
        <input
          type="email"
          id="email"
          className="border rounded-md text-white "
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <label>Password:</label>
        <input
          type="password"
          id="password"
          className="border rounded-md text-white"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <label>Confirm Password:</label>
        <input type="password" onChange={(e)=>setCPassword(e.target.value)} className="border rounded-md  text-white" />
        <button
          className="bg-blue-700 border-4 text-amber-50 rounded-2xl px-2 py-2 "
          onChange={(e) => onsubmit(e)}
        >
          Sign in
        </button>
      </form>
    </>
  );
}
export default Signup;
