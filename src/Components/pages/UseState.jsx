import { useEffect, useState } from "react";

export default function UseState() {
  let [api, setapi] = useState([]);
  let [count, setcount] = useState(0);
  let [which, setwhich] = useState(0);
  const appi = () => {
    try {
      fetch("https://dummyjson.com/quotes")
        .then((res) => res.json())
        .then((data) => setapi(data.quotes));
    } catch (er) {
      console.log("er is", er);
    }
  };

  useEffect(() => {
    appi();
  }, []);

  return (
    <div className="pl-1">
      <h1>UseState</h1>
      <p className="text-center">
        a built-in React Hook that lets you add a state variable to functional
        components <br />
        in before time state managment was done usinf this.state
        this.setstate(), now state managment is done by useState which doesnt
        required to write this.state
      </p>
      <h3>Syntex:</h3>
      <span className="bg-black p-1 text-green-500">
        const[state,setstate] = useStae(initValue)
      </span>
      <p>We will make 3 btns and run it with useState.</p>
      <div className="grid place-items-center">
        <div className="grid place-items-center size-18 rounded-full bg-yellow-200 text-center m-2 shadow-lg ">
          count:{count}
        </div>
      </div>
      <div className="flex justify-center gap-2 m-2 mx-10">
        <button
          onClick={() => {
            setcount(count + 1);
          }}
          className=" bg-yellow-200 rounded-lg"
        >
          Increase
        </button>
        <button
          onClick={() => {
            setcount(count - 1);
          }}
          className="p-1 bg-yellow-200 rounded-lg "
        >
          Decrease
        </button>{" "}
        <button
          onClick={() => {
            setcount(0);
          }}
          className="p-1 bg-yellow-200 rounded-lg "
        >
          Reset
        </button>
      </div>
      <p>
        Here, a basic structure in js we need to do with event listners, in
        react useState to store State and change it.
      </p>
      <hr className="my-5 text-blue-300 mx-20 border-[1.5px]" />
      <h2 className="mb-2">Trying with Api:</h2>
      <div className="bg-gray-300 rounded-lg grid grid-cols-10 m-2">
        {api.map((obj) => {
          return (
            <div className="relative m-2 ">
              <div className="size-15 rounded-full bg-gray-700 text-white grid place-items-center">
                <button
                  onClick={() => {
                    setwhich(obj.id);
                  }}
                >
                  Show
                </button>
              </div>

              <p
                className={`${obj.id == which ? "flex" : "hidden"} p-2 absolute -top-10 right-0 z-100 bg-black font-bold`}
              >
                {obj.quote}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
