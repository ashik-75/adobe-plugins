import { createArtboards } from "@/js/lib/utils/common";
import { toast } from "sonner";

export default function Jobs() {
  return (
    <div className="text-white">
      <h1 className="text-2xl font-bold">Jobs Page</h1>
      <p>This is the Jobs section.</p>

      <button
        onClick={async () => {
          await createArtboards();
          toast.success("100 artboards created successfully!");
        }}
        className="border px-2 py-1 rounded"
      >
        Create 100 artboards
      </button>
    </div>
  );
}
