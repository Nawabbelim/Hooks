import { IoMenu } from "react-icons/io5";
import Buzz from "../../assets/sound/cute.mp3";
import { NavLink } from "react-router";
export default function Header() {
  const Sound = () => {
    const audio = new Audio(Buzz);
    audio.play();
  };
  return (
    <div className="items-center h-[10vh] flex flex-rows justify-between bg-amber-100 p-3">
      <button
        onClick={Sound}
        className="active:scale-95 active:translate-y-0.5"
      >
        <div className=" bg-purple-200 p-1 rounded-lg shadow-sm shadow-black">
          Hello
        </div>
      </button>
      <ul className="md:flex hidden flex-row gap-10">
        <NavLink to="/">
          <li>Home</li>
        </NavLink>
        <NavLink to="/usestate">
          <li>useState</li>
        </NavLink>
        <NavLink to="/useeffect">
          <li>useEffect</li>
        </NavLink>
        <NavLink to="/usecontext">
          <li>useContext</li>
        </NavLink>

        <li>useRef</li>
        <li>useMemo</li>
      </ul>
      <div className="md:hidden">{<IoMenu />}</div>
    </div>
  );
}
