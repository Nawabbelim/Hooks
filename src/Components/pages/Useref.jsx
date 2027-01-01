import { useRef } from "react";
import { useState } from "react";
export default function Useref() {
  console.log("Hello");
  let [count, setcount] = useState(0);
  let num = useRef(1);
  let Headingrefrance = useRef(null);
  const changeValue = () => {
    Headingrefrance.current.innerText = `Value Changed, ${num.current++} times`;
  };
  return (
    <div className="pl-1">
      <h1>UseRef</h1>
      <ul className="text-blue-600 flex md:flex-row flex-col align-middle justify-center md:gap-20 gap-5 md:pl-1 pl-5 list-disc list-insid">
        <li>built-in React Hook.</li>
        <li>
          Store & DOM manupulation without re-render:
          <p>
            Can store a Value on render & perform DOM Manupulation <br />{" "}
            without re-rendering Component.
          </p>
        </li>
        <li>
          In Easy Words:
          <p>
            Creates a "Secret box" to hold value. Also Point directly to HTML
            Element. <br />
            without Causing screen/component re-render when it changes.
          </p>
        </li>
      </ul>

      <h2 className="text-center md:text-3xl! text-lg opacity-20">
        "Changes Without disturbing others.Secretly"
      </h2>

      <h3 className="text-pink-500 font-bold mt-5">Syntex:</h3>
      <section className="ml-5 flex flex-col gap-3">
        <div>
          <h2>1. Create</h2>
          <div className="w-80 whitespace-pre-line bg-black p-1 text-sm text-green-500">
            {`import { useRef } from "react";

            const MyRef = useRef(initial Value);`}
          </div>
        </div>

        <div>
          <h2>
            2. Read | Change using <strong>'.current'</strong>
          </h2>
          <div className="w-80 whitespace-pre-line bg-black p-1 text-sm text-green-500">
            {`console.log(myRef.current);`}
          </div>
        </div>
      </section>
      <section className="mt-5">
        <h2>UseCase:</h2>
        <ul className="list-decimal list-inside text-purple-700 text-sm p-1 flex flex-col gap-2">
          <li>dom Manupulation like in js: document.queryselectorbyId().</li>
          <li>
            Remember value Silently. unlike useStae,useRef remember data
            silently.
          </li>
        </ul>
      </section>
      <h2 className="text-center mt-5">useState VS useRef</h2>
      <section className="mb-5 flex flex-row justify-center md:gap-5 gap-2 bg-red-200 rounded-2xl md:mx-60 p-2 ">
        <div>
          <h2 className="text-center">Compare</h2>
          <ul className="text-white font-mono bg-yellow-500 md:p-2 p-1 rounded-2xl md:size-45 h-[84%] w-30 text-sm flex flex-col gap-5 hover:rotate-5">
            <li>Trigger re-render?</li>
            <hr className="md:hidden" />
            <li>How to Update?</li>
            <hr className="md:hidden" />
            <li>Best for:</li>
          </ul>
        </div>
        <div>
          <h2 className="text-center">useState</h2>
          <ul className="text-black font-mono bg-yellow-500 p-2 pt-3 rounded-2xl md:size-45 h-[84%] w-30 text-sm flex flex-col gap-5 hover:rotate-5">
            <li>Yes</li>
            <hr className="md:hidden" />
            <li>
              value, <br className="md:hidden" />
              setvalue()
            </li>
            <hr className="md:hidden" />
            <li>Data want to show on screen</li>
          </ul>
        </div>
        <div>
          <h2 className="text-center">useRef</h2>
          <ul className="text-black font-mono bg-yellow-500 md:p-2 p-1 pt-4 rounded-2xl md:size-45 h-[84%] w-24 text-sm  flex flex-col gap-5 hover:rotate-5">
            <li>NO</li>
            <hr className="md:hidden" />
            <li className="md:text-sm text-[12px] md:p-0 pb-4">
              myref.current
            </li>
            <hr className="md:hidden" />
            <li className="text-[12px] md:text-sm">
              HTML Element & background data
            </li>
          </ul>
        </div>
      </section>

      <section>
        <h2>Ex-1 for DOM:</h2>
        <p>We will change Value below title using useRef by DOM manipulation</p>
        <h1
          className="mt-5 bg-pink-500 text-white! p-2  md:mx-50 rounded-lg"
          ref={Headingrefrance}
        >
          Old Value
        </h1>
        <button
          onClick={changeValue}
          className="block w-30 mx-auto m-5 bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600"
        >
          Change Value
        </button>
        <p className="md:text-center">
          From this Value will change, But component{" "}
          <strong> will not re-render </strong>, bcz we used useRef. Check
          console we print Hello in console, it will not print again & again,
          bcz component is not re-rendering.
        </p>

        <button
          className="block w-50 mx-auto m-5 bg-red-400 text-white p-2 rounded-lg hover:bg-red-500"
          onClick={() => setcount(count + 1)}
        >
          {`Click to change state ${count}`}
        </button>
        <p className="md:text-center">
          From this Value will change and Also component{" "}
          <strong> will re-render </strong>, bcz we used useState. Check console
          it will print again & again, bcz component is re-rendering on Each
          click.
        </p>
      </section>
      <section>
        <h2>Ex-2 for Silently store values:</h2>
        <h2>In Current Code,</h2>
        <div className="bg-purple-100 md:p-10 p-3 md:m-5 m-1 rounded-lg flex md:flex-row flex-col justify-center gap-5 ">
          {" "}
          <ul className="bg-purple-200 rounded-lg hover:rotate-5 list-decimal list-inside text-purple-700 text-sm p-1 flex flex-col gap-2">
            When the component first loads:
            <li className="pl-5 text-xs!">React executes your component.</li>
            <li className="pl-5 text-xs!">
              console.log("Hello") prints Hello.
            </li>
            <li className="pl-5 text-xs!">num is created with value 1.</li>
            <li className="pl-5 text-xs!">
              useRef gets a reference to your heading.
            </li>
            <li className="pl-5 text-xs!">React displays your UI.</li>
          </ul>
          <ul className="bg-purple-200 rounded-lg hover:rotate-5 list-decimal list-inside text-purple-700 text-sm p-1 space-y-2 ">
            {" "}
            When you click the{" "}
            <strong className="bg-blue-500 text-white p-1 rounded-lg">
              "Change Value"
            </strong>{" "}
            button:
            <li className="pl-5 text-xs!">
              JavaScript changes the heading directly.
            </li>
            <li className="pl-5 text-xs!">num increases.</li>
            <li className="pl-5 text-xs!">
              React doesn't receive any instruction to render again.
            </li>
            <li className="pl-5 text-xs!">
              Therefore, console.log("Hello") doesn't execute again.
            </li>
          </ul>
          <ul className="bg-purple-200 rounded-lg hover:rotate-5 list-decimal list-inside text-purple-700 text-sm p-1 space-y-2">
            {" "}
            When you click the
            <strong className="bg-red-500 text-white p-1 rounded-lg">
              "Change State"
            </strong>{" "}
            button:
            <li className="pl-5 text-xs!">
              setcount() tells React to update state.
            </li>
            <li className="pl-5 text-xs!">
              React executes the entire component again.
            </li>
            <li className="pl-5 text-xs!">
              console.log("Hello") executes again.
            </li>
            <li className="pl-5 text-xs!">
              Therefore, As num is a normal Variable we declared as 1 initially{" "}
              <br /> it will set as 1. to prevent this useRef hook for num.
            </li>
          </ul>
        </div>
        <p className="mt-5">
          {" "}
          To solve this in-place of normal variable "num"{" "}
          <span className="bg-black text-green-400 ">let num = 1; </span>, Use
          useRef hook{" "}
          <span className="bg-black text-green-400 ">let num = useRef(1);</span>{" "}
          & num++ replace with{" "}
          <span className="bg-black text-green-400 ">num.current++;</span>{" "}
          <br /> Now problem solved, bcz useRef hook will remember value
          silently without re-rendering component.
        </p>
      </section>
    </div>
  );
}
