import UseStat from "./UseState";
export default function Home() {
  let state = [
    "useState",
    "use",
    "uses",
    "use",
    "use",
    "use",
    "use",
    "use",
    "use",
  ];

  return (
    <>
      <div className="md:min-h-[70vh] min-h-[75vh]">
        <h1>Hooks</h1>
        <p className="text-center">
          Hooks are special fun let use components react features.
        </p>
        <div className="grid grid-cols-5 gap-5 m-5 place-items-center">
          {state.map((data, key) => {
            return <Card data={data} key={key} />;
          })}
        </div>
      </div>
      <UseStat />
    </>
  );
}

function Card({ data }) {
  return (
    <div className="bg-red-300 size-30 rounded-full grid place-items-center hover:animate-bounce shadow-lg shadow-black active:shadow-inner ">
      <h2 className="p-1.5 text-white bg-black no-underline! rounded-lg">
        {data}
      </h2>
    </div>
  );
}
