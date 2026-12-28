export default function UseEffect() {
  return (
    <div className="pl-1">
      <h1>UseEffect</h1>

      <ul className="text-blue-600 flex flex-cols align-middle justify-center gap-20 pl-1 list-disc list-insid">
        <li>
          built-in React Hook <br /> <p>improved -Old Lifecycle Methods</p>{" "}
        </li>
        <li>
          let you run Side effects
          <p>
            Side effects:
            <ul>
              <li>Fetching data | Setting timers or </li>
              <li></li>
              <li>Connecting to external systems</li>
            </ul>
          </p>
        </li>
        <li>
          In Easy Words:
          <p>
            when re-render happens bcause of state changes. <br />
            it dont re-render and fail the procedure by sending new request
          </p>
        </li>
      </ul>
      <h3 className="text-pink-500 font-bold">Syntex:</h3>
      <div className="w-70 whitespace-pre-line bg-black p-1 ml-5 text-green-500">
        {`useEffect(()={   
            //   call function Here
        },[] //Dependancy/control)`}
      </div>

      <div className="flex flex-row justify-center  gap-10 bg-pink-800 rounded-md p-1 m-2">
        <div className="p-1 bg-red-300 text-sm text-green-800 h-50 w-70 whitespace-pre-line">
          {` let [count,setcount] = UseState(0);
                let [switch,setswitch] = UseState(true);

             useEffect( () ={   
            // call function Here
        },[ ]) //Dependancy/control`}
          <p className="mt-2">
            here Dependancy is <strong>EMPTY</strong> so it will render only
            once.
          </p>
        </div>
        <div className="p-1 bg-red-300 text-sm text-green-800 h-50 w-70 whitespace-pre-line">
          {`let [count,setcount] = UseState(0);
            let [switch,setswitch] = UseState(true);

           useEffect( () ={   
            // call function Here
        },[count]) //Dependancy/control`}
          <p className="mt-2">
            here Dependancy is <strong>count State</strong> so it will render
            Each time count state update and re-render.
          </p>
        </div>

        <div className="p-1 bg-red-300 text-sm text-green-800 h-50 w-70 whitespace-pre-line">
          {`let [count,setcount] = UseState(0);
            let [switch,setsswitch] = UseState(true);

           useEffect( () ={   
            // call function Here
        },[count,switch])  //Dependancy/control`}
          <p className="mt-2">
            here Dependancy is <strong>count & switch</strong> so it will render
            Each time btoh state update and re-render.
          </p>
        </div>
      </div>


    </div>
  );
}
