import { useEffect, useState } from "react";

export default function UseState() {
  let [api, setapi] = useState([]);
  let [count, setcount] = useState(0);

  const appi = () => {
    fetch("https://dummyjson.com/quotes")
      .then((res) => res.json())
      .then((data) => setapi(data.quotes))
      .catch((er) => {
        console.log("er is", er);
      });
  };

  useEffect(() => {
    appi();
  }, []);

  return (
    <div className="pl-1 scrollbar-none scrollbar-track-lime-900 ">
      <h1>UseState</h1>
      <ul className="text-blue-600 flex flex-cols align-middle justify-center gap-20 pl-1 list-disc list-insid">
        <li>
          built-in React Hook <br />{" "}
          <p>
            improved -Old this.state Method doesnt required to write this.state
          </p>{" "}
        </li>
        <li>lets you add a state variable to functional components</li>
        <li>
          In Easy Words:
          <p>
            A tool that gives your component a <strong>"memory"</strong>. <br />
            So, it can <strong>store </strong>
            information and automatically <strong>
              update the screen
            </strong>{" "}
            whenever that information changes.
          </p>
        </li>
      </ul>

      <h3 className="text-pink-500 font-bold">Syntex:</h3>
      <span className="bg-black p-1 text-green-500 ml-5">
        const[state,setstate] = useStae(initValue)
      </span>

      <div className="flex md:flex-row flex-col justify-center gap-10 bg-pink-800 rounded-md p-1 m-2">
        <div className="rounded-lg p-1 bg-red-300 md:text-sm text-xs  text-green-800 h-50 md:w-100 w-full whitespace-pre-line">
          {`function example =()=>{ let [count,setcount] = UseState(0);
                let [count,setcount] = UseState(0); //initial value
                  return(
                  <div> <p> {count} </p>
                        <button onClick={()=>setcount(count+1)}>inc</button>
          )}
          `}
          <p className="mt-2">
            This is a example for Number it remember number and display it.
          </p>
        </div>

        <div className="rounded-lg p-1 bg-red-300 md:text-sm text-xs  text-green-800 h-50 md:w-100 w-full whitespace-pre-line">
          {`let [show,setshow] = UseState(false);
              return(
                  <div> 
                        <button onClick={()=>setshow(!show)}>Toggle</button>
                        {show && <p> Happy!</p>}
          )}`}
          <p className="mt-2">
            This is a example for Boolean Value it remember On/off and display
            text when On.
          </p>
        </div>

        <div className="rounded-lg p-1 bg-red-300 md:text-sm text-xs  text-green-800 h-50 md:w-100 w-full whitespace-pre-line">
          {`let [name,setname] = UseState("");
              return(
                  <div> <p> Hello, {name}!</p>
                        <input onChange={(e)=>setname(e.taget.value)}/>
          )}`}
          <p className="mt-2">
            This is a example for String, it stores the strings and display it.
          </p>
        </div>
      </div>
      <p className="mt-3">We will make 3 btns and run it with useState.</p>

      <div className="bg-pink-600 mx-20 rounded-md mt-1">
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

        <p className="text-white! text-center">
          Here, a basic structure in js we need to do with event listners, in
          react useState to store State and change it.
        </p>
      </div>
      <hr className="my-5 text-blue-300 mx-20 border-[1.5px]" />
      <h2 className="mb-2">Trying with Api:</h2>
      <div className="bg-gray-300 rounded-lg grid grid-cols-10 m-5 mx-20">
        {api.length > 0
          ? api.map((obj) => <Card key={obj.id} obj={obj} />)
          : "Loading..."}
      </div>
      <p className="text-center">
        This is done using a api of quotes. useState helps to show/hide data,
        change bg & text everything done using useState. <br /> As it re-render
        with updated State. <br />
        <br />
        Extra Concept: Note here if you click 2 Btns both will remains open this
        happened bcz we created Card if buttons inside a seprate COMPONENT.
        <br />
        it means it gets its own unique state, as we shifted its State which
        manage open/close to its own component. Advantage of component.
      </p>
    </div>
  );
}

const Card = ({ obj }) => {
  let [which, setwhich] = useState(0);
  return (
    <div className="m-2 relative">
      <div
        className={`size-15 rounded-full ${obj.id === which ? "bg-gray-400 text-black!" : "bg-gray-700"} text-white grid place-items-center`}
      >
        <button
          className="shadow-2xl shadow-black"
          onClick={() => {
            setwhich(obj.id === which ? 0 : obj.id);
            console.log("id is ", obj.id);
            console.log("which is ", which);
          }}
        >
          {obj.id === which ? "Hide" : "Show"}
        </button>
      </div>
      <p
        className={`${obj.id == which ? "flex" : "hidden"} p-2 absolute size-41 -top-full -translate-y-2/3 left-4 z-100 bg-black font-bold rounded-tl-4xl rounded-tr-4xl rounded-br-4xl rounded-bl-sm`}
      >
        {obj.quote}
      </p>
    </div>
  );
};
