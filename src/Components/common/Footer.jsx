export default function Footer() {
  return (
    <div className="md:h-[20vh] h-[15vh] bg-amber-100 p-1">
      <div className="flex flex-row-3 justify-between md:gap-20 h-[80%]">
        <div className="flex-1 min-w-0">
          <h1 className="md: p-1 font-bold md:text-lg! text-base! text-center">
            Location
          </h1>
          <p className="wrap-normal md:line-clamp-3 md:text-xs! text-[9px]!">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores
            debitis laboriosam
          </p>
        </div>
        <div className="flex-1">
          <h1 className="md:p-1 font-bold md:text-lg! text-base! text-center">
            Contact
          </h1>
          <p className="wrap-normal md:line-clamp-3 md:text-xs! text-[9px]!">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores
            debitis laboriosam eiu
          </p>
        </div>
        <div className="flex-1">
          <h1 className="md:p-1 font-bold md:text-lg! text-base! text-center">
            About Us
          </h1>
          <p className="wrap-normal md:line-clamp-3 md:text-xs! text-[9px]!">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores
            debitis laboriosam
          </p>
        </div>
      </div>
      <p className="text-center text-[10px]! pt-1">
        Footer @2027 all rights reserved
      </p>
    </div>
  );
}
