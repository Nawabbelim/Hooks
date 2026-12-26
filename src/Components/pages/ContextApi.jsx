export default function UseContext() {
  return (
    <div className="md:min-h-[70vh] min-h-[75vh]">
      <h1>ContextApi</h1>
      <p className="text-center">
        A situation Where you have App inside Parent component inside it a child
        component inside it grandchild component. <br />
        Now, Grandchild Needs a something from App. it cant access directly as
        its parent is child not APP. So they do <strong>Prop Drilling</strong>.
      </p>
      <p className="pt-2 text-center">
        Prop Drilling is a passing data through multiple component via props.
        <br />
        even mediators dont need that data they just - FORWARD it
        <br />
        Disadvantages of Prop drilling: 1.Hard to maintain code , 2. error
        occurs, if forgot to forward prop so better option is..
        <strong>ContextApi</strong>
      </p>

      <ul className="mt-2 text-blue-600 flex flex-cols align-middle justify-center gap-20 pl-1 list-disc list-insid">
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

      <ul>
        <li></li>
        <li></li>
        <li></li>
      </ul>
    </div>
  );
}
