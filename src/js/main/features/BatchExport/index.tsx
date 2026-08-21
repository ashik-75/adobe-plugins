import { Button } from "@/js/components/ui/button";

import { useState } from "react";
import { toast } from "sonner";
import {
  batchExportArtboard,
  chooseFolder,
  openFolder,
} from "./BatchExport.script";

export default function BatchExport() {
  const [folderPath, setFolderPath] = useState("");
  const [isExporting, setIsExporting] = useState(false);

  const handleChooseFolder = async () => {
    const path = await chooseFolder();
    if (path) setFolderPath(path);
  };

  const handleExport = async () => {
    if (!folderPath) {
      toast.error("Choose an export folder first");
      return;
    }

    setIsExporting(true);
    try {
      const message = await batchExportArtboard(
        folderPath,
        ["png", "jpg", "svg", "pdf"],
        [100, 200, 300],
      );
      toast.success(message);
    } catch (error) {
      console.error("Export failed:", error);
      toast.error("Export failed");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="p-6 space-y-5 max-w-md">
      <div className="space-y-1">
        <h1 className="text-lg font-bold">Batch Export</h1>
        <p className="text-sm text-zinc-400">
          Export every artboard to PNG, JPG, SVG and PDF at 1x, 2x and 3x — in
          one click.
        </p>
      </div>

      <div className="space-y-2">
        <label className="text-sm block">Export folder path:</label>
        <div className="flex gap-3 items-center">
          {folderPath ? (
            <button
              type="button"
              onClick={() => openFolder(folderPath)}
              className="text-sm underline underline-offset-2 flex-1 truncate text-left outline-none"
            >
              {folderPath}
            </button>
          ) : (
            <span className="text-sm text-zinc-400 flex-1">
              No folder chosen
            </span>
          )}

          <Button variant="outline" onClick={handleChooseFolder}>
            Choose
          </Button>
        </div>
      </div>

      <Button
        onClick={handleExport}
        disabled={!folderPath || isExporting}
        className="w-full"
      >
        {isExporting ? "Exporting..." : "Export all artboards"}
      </Button>
    </div>
  );
}

{
  /* <Button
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
        </Button> */
}
