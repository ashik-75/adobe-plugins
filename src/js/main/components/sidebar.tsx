import { Link } from "react-router-dom";

import { Button } from "@/js/components/ui/button";
import { showActiveFileName } from "@/js/lib/utils/common";

export const Sidebar = () => {
  return (
    <aside className="bg-gray-800 h-full w-56 flex flex-col p-4 border-r border-gray-700">
      <div className="flex flex-col gap-3">
        <Link to="/">
          <Button variant="ghost" className="w-full justify-start">
            Home
          </Button>
        </Link>
        <Link to="/jobs">
          <Button className="w-full justify-start">Jobs</Button>
        </Link>
        <Link to="/library">
          <Button className="w-full justify-start">Library</Button>
        </Link>
        <Button onClick={showActiveFileName} className="w-full justify-start">
          Show Active File
        </Button>
      </div>
    </aside>
  );
};
