import { Link } from "react-router";
export default function Home() {
  let state = [
    "useState",
    "useEffect",
    "useRef",
    "useContext",
    "usereducer",
    "useMemo",
    "useCallback",
  ];

  return (
    <>
      <div className="md:min-h-[70vh] min-h-[75vh]">
        <h1>Hooks</h1>
        <p className="text-center">
          Hooks are special fun let use components react features.
        </p>
        <div className="grid md:grid-cols-5 grid-cols-3 gap-5 m-5 place-items-center">
          {state.map((data, key) => {
            return <Card data={data} key={key} />;
          })}
        </div>
      </div>
    </>
  );
}

function Card({ data }) {
  return (
    <Link
      to={`${data}`}
      className="bg-red-300 md:size-30 size-24 rounded-full grid place-items-center hover:animate-bounce shadow-lg shadow-black active:shadow-inner "
    >
      <h2 className="md:p-1.5 p-0.5 md:text-[25px] text-[15px]! text-xs text-white bg-black no-underline! rounded-lg shadow-sm shadow-white">
        {data}
      </h2>
    </Link>
  );
}
