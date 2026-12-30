export default function Useref() {
  console.log("Hello");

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
        <h2>Ex:</h2>

        <h1>Baaki che fckri Niyudi dont say where example.</h1>
      </section>
    </div>
  );
}
