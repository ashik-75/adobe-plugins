import { Button } from "../components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "../components/ui/dialog";
import { showActiveFileName } from "../lib/utils/common";
import "./main.css";
export const App = () => {
  return (
    <div className="bg-gray-600 h-screen text-white">
      <Button onClick={showActiveFileName}>Hey, Akash</Button>
      <Dialog>
        <DialogTrigger>Press</DialogTrigger>

        <DialogContent>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur
            expedita tempora dolor, a porro incidunt nulla reiciendis ea
            accusantium consequuntur.
          </p>
        </DialogContent>
      </Dialog>
    </div>
  );
};
