import { useState } from "react";

function Nikhil() {
  const [username, setUsername] = (useState = "");
  const [password, setPassword] = (useState = "");
  const handelSubmit = (e) => {
    e.preventDefault();
    console.log({ username, password });
  };
  return (
    <form onSubmit={handelSubmit}>
      <label>Username</label>
      <input
        type="text"
        value={password}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="enter password"
      ></input>
    </form>
  );
}

export default Nikhil;
