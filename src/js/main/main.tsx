import { HashRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/layout";
import Homepage from "./features/homepage";
import Jobs from "./features/jobs/jobs";
import Library from "./features/library/library";

export const App = () => {
  return (
    <HashRouter>
      {" "}
      {/* Changed from BrowserRouter */}
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Homepage />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/library" element={<Library />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};
