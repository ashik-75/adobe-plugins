import { Button } from "@/js/components/ui/button";
import { createArtboards, exportArtboardsToPNG } from "@/js/lib/utils/common";
import { toast } from "sonner";

export default function Homepage() {
  return (
    <div>
      <div className="bg-orange-500 p-4 text-white font-bold">
        Convert 100+ artboards to PNG in 1 click. do it
      </div>
      <div className="p-5 flex gap-5">
        <Button
          onClick={async () => {
            await createArtboards();
            toast.success("100 artboards created successfully!");
          }}
        >
          create a 100 artboards
        </Button>

        <Button
          onClick={async () => {
            const _path = "/Users/ashik/Desktop/100_file";
            const message = await exportArtboardsToPNG(_path);
            console.log({ message });
            toast.success(message);
          }}
        >
          Export 100 as PNG
        </Button>
      </div>
    </div>
  );
}
