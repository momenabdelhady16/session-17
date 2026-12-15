import Nav from "./components/Nav/Nav";
import { Routes, Route } from "react-router";
import Landing from "./pages/Landing";
export default function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<h1>hello home</h1>} />
        <Route path="/landing" element={<Landing />} />
        <Route path="/contact" element={<h1>Contact Page is empty!</h1>} />
      </Routes>
    </>
  );
}
