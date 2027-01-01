import { useState } from "react";

export default function Form() {
  console.log("re-rendering..");
  let [state, setstate] = useState("");
  const SubmitHandler = (e) => {
    e.preventDefault();
    console.log(state);
  };
  return (
    <div className="md:min-h-[70dvh] min-h-[75dvh]">
      <form onSubmit={SubmitHandler} className="grid place-items-center">
        <input
          type="text"
          onChange={(e) => setstate(e.target.value)}
          placeholder="Enter Name"
        />
        <button type="submit">Submit</button>
      </form>
      <h1>Display:</h1>
      <h2>{state}</h2>
    </div>
  );
}
