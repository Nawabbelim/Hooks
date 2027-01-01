import { FaGithub } from "react-icons/fa";

import { NavLink } from "react-router";

export default function Footer() {
  return (
    <div className="md:h-[20vh] h-[15vh] bg-amber-100 p-1">
      <div className="flex flex-row-3 justify-between md:gap-20 h-[80%] ">
        <div className="flex-1 min-w-0">
          <h1 className=" md:p-1 font-bold md:text-lg! text-xs! text-center">
            Location
          </h1>
          <p className="wrap-normal md:line-clamp-3 md:text-xs! text-[8px]!">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores
            debitis laboriosam
          </p>
        </div>
        <div className="flex-1">
          <h1 className="md:p-1 font-bold md:text-lg! text-xs! text-center">
            Contact
          </h1>
          <p className="wrap-normal md:line-clamp-3 md:text-xs! text-[8px]!">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores
            debitis laboriosam eiu
          </p>
        </div>
        <div className="flex-1">
          <h1 className="md:p-1 font-bold md:text-lg! text-xs! text-center">
            About Us
          </h1>
          <p className="wrap-normal md:line-clamp-3 md:text-xs! text-[8px]!">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores
            debitis laboriosam
          </p>
        </div>
        <div className="flex-1">
          <h1 className="md:p-1 font-bold md:text-lg! text-xs! text-center">
            Learn Extra
          </h1>

          <ul className="text-blue-600 grid md:grid-cols-2 grid-row-3 justify-center md:text-sm! text-xs! list-disc list-insid ">
            <NavLink to="/deployment">
              <li>
                <FaGithub className="md:size-5 size-4 bg-white  rounded-full" />
              </li>
            </NavLink>
            <NavLink to="/form">
              <li>Form</li>
            </NavLink>
            <li>More</li>
            <li>Props</li>
          </ul>
        </div>
      </div>
      <p className="text-center text-[10px]! pt-1">
        Footer @2027 all rights reserved
      </p>
    </div>
  );
}
