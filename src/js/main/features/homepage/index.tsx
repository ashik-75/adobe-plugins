import { Button } from "@/js/components/ui/button";
import { createArtboards } from "@/js/lib/utils/common";
import { toast } from "sonner";

export default function Homepage() {
  return (
    <div>
      <div className="bg-orange-500 p-4 text-white font-bold">
        Convert 100+ artboards to PNG in 1 click.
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

        <Button>Export 100 as PNG</Button>
      </div>
    </div>
  );
}
