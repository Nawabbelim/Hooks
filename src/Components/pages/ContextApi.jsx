import { FaLongArrowAltRight } from "react-icons/fa";
import { createContext } from "react";
import "./ContextApi.css";
import { useState } from "react";
import { useContext } from "react";
const myValue = createContext();
export default function UseContext() {
  let [Value] = useState("Lucifer");
  return (
    <div className="md:min-h-[70vh] min-h-[75vh]">
      <h1>ContextApi</h1>
      <p className="md:text-center">
        A situation Where you have App inside Parent component inside it a child
        component inside it grandchild component. <br />
        Now, Grandchild Needs a something from App. it cant access directly as
        its parent is child not APP. So they do <strong>Prop Drilling</strong>.
      </p>
      <p className="pt-2 md:text-center">
        Prop Drilling is a passing data through multiple component via props.
        <br />
        even mediators dont need that data they just - FORWARD it
        <br />
        Disadvantages of Prop drilling: 1.Hard to maintain code , 2. error
        occurs, if forgot to forward prop so better option is..
        <strong>ContextApi</strong>
      </p>

      <ul className="mt-2 text-blue-600 flex md:flex-row flex-col align-middle justify-center md:gap-20 gap-2 md:pl-1 pl-10 list-disc list-insid">
        <li>
          built-in React Hook <br />{" "}
          <p>
            Share data directly without <strong>prop-drilling</strong>
          </p>{" "}
        </li>
        <li>
          Makes Data Globally accesible & Auto Update
          <p>
            Whenever shared context Value updates in provider, <br /> every
            component calling usecontext auto re-render to new value.
          </p>
        </li>
        <li>
          In Easy Words:
          <p>
            think as a internet in homes:
            <li>Prop-drilling: Physical Cable room to room.</li>
            <li>
              useContext: A wifi- on center router <strong>(Provider)</strong>{" "}
              <br /> any component needs just connect & grap it.
            </li>
          </p>
        </li>
      </ul>

      <h3 className="text-pink-500 font-bold mt-4">Syntex: in 3 steps</h3>
      <section className="ml-5 flex md:flex-row flex-col md:gap-20">
        <div>
          <h2>1. Create</h2>
          <div className="w-80 whitespace-pre-line bg-black p-1 text-sm text-green-500">
            {`import{createContext} from "react";

            const MyContext = creatContect();`}{" "}
            <p>File:1(Grand parent)</p>
          </div>
        </div>
        <div>
          <h2>2.Wrap & Provide</h2>
          <div className="w-80 whitespace-pre-line bg-black p-1 text-sm text-green-500">
            {`<MyContext.Provider value={data to share}>
            <Child Component/> `}{" "}
            <span className="text-xs text-green-800">
              // wrap its child not grandchild
            </span>{" "}
            {`
            </MyContext.Provider>`}
            <p>File:1(Grand parent)</p>
          </div>
        </div>
        <div>
          {" "}
          <h2>3. Read | use</h2>{" "}
          <div className="w-80 whitespace-pre-line bg-black p-1 text-sm text-green-500">
            {`import {useContext} from "react";
            
            const value= useContext(MyContext);`}
            <p>File:2(Grand Child)</p>
          </div>
        </div>
      </section>

      <h2>Ex:</h2>
      <section>
        <p>Value is {Value}</p>
        <p className="pl-2">
          We will Make Many component in a Tree formate. this file will be a
          main file with generation of child.
        </p>

        <div className=" h-80 md:h-30 w-100wv border-2 border-red-400 m-3 p-2 flex flex-col md:flex-row items-center">
          <span className="bg-red-300 p-1 rounded-sm">
            This File /UseContext
            <h3 className="text-xs text-purple-900">Value="Lucifer"</h3>
          </span>
          <FaLongArrowAltRight className="text-pink-400 m-1 md:rotate-0 rotate-90" />
          <span className="bg-purple-300 p-1 rounded-sm text-xs">
            Parent File/context1
          </span>
          <FaLongArrowAltRight className="text-pink-400 m-1 md:rotate-0 rotate-90" />
          <span className="bg-purple-300 p-1 rounded-sm">
            Child File/context2
          </span>
          <FaLongArrowAltRight className="text-pink-400 m-1 md:rotate-0 rotate-90" />
          <span className="bg-purple-300 p-1 rounded-sm">
            GrandChild File/context3
          </span>
          <FaLongArrowAltRight className="text-pink-400 m-1 md:rotate-0 rotate-90" />
          <span className="bg-purple-300 p-1 rounded-sm">
            GreatGrandChild File/context4
          </span>
        </div>
        <myValue.Provider value={Value}>
          <Context1 />
        </myValue.Provider>

        <div className="h-6 w-0.5 bg-amber-200" />
      </section>
    </div>
  );
}

function Context1() {
  return (
    <div>
      <h4 className="contexth4">
      Context1
      </h4>
      <p>
        Hi, I am Context 1 file i came from Contex1 component.Also inside me i
        have a child lets call:
      </p>
      <Context2 />
    </div>
  );
}

function Context2() {
  return (
    <div>
      <h4 className="contexth4">
      Context2
      </h4>
      <p>
        Hi, I am Context 2 file i came from Contex2 component. Also inside me i
        have a child lets call:
      </p>
      <Context3 />
    </div>
  );
}

function Context3() {
  return (
    <div>
      <h4 className="contexth4">
      Context3
      </h4>
      <p>
        {" "}
        Hi, I am Context 3 file i came from Contex3 component. Also inside me i
        have a child lets call:
      </p>
      <Context4 />
    </div>
  );
}

function Context4() {
  const Data = useContext(myValue);
  return (
    <div>
      <h4 className="contexth4">
      Context4
      </h4>
      <p>
        Hi, I am Context 4 file i came from Contex4 component. I need access the
        Name my far ansisters have lets try.
      </p>
      <p>Value is </p>
      <p>
        Here, i cant acess value Error:its not defined. bcz its in this file
        main and i need it in mt child inside components, so lets use{" "}
        <strong>ContextApi.</strong>
      </p>
      <p>Value is {Data} </p>
      <p>
        Now i can access data through useContext and exporting/importing the
        myValue. 
      </p>
    </div>
  );
}
