import { Route, Routes } from "react-router";
import Home from "./Components/pages/Home";
import Layout from "./Components/common/Outlet";
import UseState from "./Components/pages/UseState";
import ErrorPage from "./Components/pages/ErrorPage";
import UseContext from "./Components/pages/ContextApi";
import UseEffect from "./Components/pages/UseEffect";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/usestate" element={<UseState />} />
        <Route path="/usecontext" element={<UseContext />} />
        <Route path="/useeffect" element={<UseEffect />} />
      </Route>

      <Route path="*" element={<ErrorPage />} />
    </Routes>
  );
}
