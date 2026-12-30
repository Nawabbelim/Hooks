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
          <li className="hover:font-bold active:text-blue-500 active:scale-91 active:translate-y-0.5">Home</li>
           <div className="bg-black h-1 w-10 blur-sm"></div>
        </NavLink>
        
        <NavLink to="/usestate">
          <li className="hover:font-bold active:text-blue-500 active:scale-91 active:translate-y-0.5">useState</li>
           <div className="bg-black h-1 w-15 blur-sm"></div>
        </NavLink>
        <NavLink to="/useeffect">
          <li className="hover:font-bold active:text-blue-500 active:scale-91 active:translate-y-0.5">useEffect</li>
           <div className="bg-black h-1 w-15 blur-sm"></div>
        </NavLink>
        <NavLink to="/usecontext">
          <li className="hover:font-bold active:text-blue-500 active:scale-91 active:translate-y-0.5">useContext</li>
           <div className="bg-black h-1 w-18 blur-sm"></div>
        </NavLink>

        <NavLink to="/useref">
          <li className="hover:font-bold active:text-blue-500 active:scale-91 active:translate-y-0.5">useRef</li>
           <div className="bg-black h-1 w-18 blur-sm"></div>
        </NavLink>
        
        <li>useMemo</li>
      </ul>
      <div className="md:hidden">{<IoMenu />}</div>
    </div>
  );
}
