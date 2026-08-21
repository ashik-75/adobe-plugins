import { runExtendscriptAndReturnResult } from "@/js/lib/utils/common";

export const chooseFolder = async () => {
  const script = `
function chooseFolder() {
  var folder = Folder.selectDialog("Choose export folder");
  if (folder) {
    return folder.fsName;
  }
  return "";
}

chooseFolder();`;

  const result = await runExtendscriptAndReturnResult(script);
  return result;
};

export const batchExportArtboard = async (
  folderPath: string,
  formats: string[],
  scales: number[],
) => {
  const script = `
function batchExportArtboard(folderPath, formats, scales) {
  if (app.documents.length === 0) {
    alert("No document is open!");
    return;
  }

  var doc = app.activeDocument;
  var artboards = doc.artboards;
  var numArtboards = artboards.length;

  if (numArtboards === 0) {
    alert("No artboards found!");
    return;
  }

  var destFolder = new Folder(folderPath);
  if (!destFolder.exists) destFolder.create();

  function sanitize(str) {
    return str.replace(/[\\/\\\\:*?"<>|]/g, "_");
  }

  //? START: Progress Bar Setup
  // count how many files will actually be produced
  var totalSteps = 0;
  for (var cf = 0; cf < formats.length; cf++) {
    var cFormat = formats[cf].toLowerCase();
    if (cFormat === "svg" || cFormat === "pdf") {
      totalSteps += numArtboards;
    } else {
      totalSteps += numArtboards * scales.length;
    }
  }

  var currentStep = 0;
  var progressWin = new Window("palette", "Batch Export");
  progressWin.progressBar = progressWin.add(
    "progressbar",
    undefined,
    0,
    totalSteps
  );
  progressWin.progressBar.preferredSize.width = 300;
  progressWin.progressText = progressWin.add(
    "statictext",
    undefined,
    "Starting..."
  );
  progressWin.progressText.preferredSize.width = 300;
  progressWin.layout.layout(true);
  progressWin.center();
  progressWin.show();

  function updateProgress(message) {
    currentStep++;
    progressWin.progressBar.value = currentStep;
    progressWin.progressText.text =
      message + " (" + currentStep + " of " + totalSteps + ")";
    progressWin.update();
  }
  // ! END PROGRESS BAR SETUP

  var startTime = new Date();
  var fileCount = 0;

  try {
    for (var i = 0; i < numArtboards; i++) {
      doc.artboards.setActiveArtboardIndex(i);
      var artboardName = sanitize(artboards[i].name);

      for (var f = 0; f < formats.length; f++) {
        var format = formats[f].toLowerCase();

        for (var s = 0; s < scales.length; s++) {
          var scale = scales[s];
          var suffix = scale === 100 ? "" : "@" + scale / 100 + "x";
          var baseName = artboardName + suffix;

          try {
            if (format === "png") {
              var pngOptions = new ExportOptionsPNG24();
              pngOptions.antiAliasing = true;
              pngOptions.transparency = true;
              pngOptions.artBoardClipping = true;
              pngOptions.horizontalScale = scale;
              pngOptions.verticalScale = scale;

              var pngFile = new File(destFolder + "/" + baseName + ".png");
              doc.exportFile(pngFile, ExportType.PNG24, pngOptions);
              fileCount++;
              updateProgress(baseName + ".png");

            } else if (format === "jpg") {
              var jpgOptions = new ExportOptionsJPEG();
              jpgOptions.qualitySetting = 100;
              jpgOptions.antiAliasing = true;
              jpgOptions.artBoardClipping = true;
              jpgOptions.horizontalScale = scale;
              jpgOptions.verticalScale = scale;

              var jpgFile = new File(destFolder + "/" + baseName + ".jpg");
              doc.exportFile(jpgFile, ExportType.JPEG, jpgOptions);
              fileCount++;
              updateProgress(baseName + ".jpg");

            } else if (format === "svg") {
              if (scale !== 100) continue;

              var svgOptions = new ExportOptionsSVG();
              svgOptions.embedRasterImages = true;
              svgOptions.fontSubsetting = SVGFontSubsetting.GLYPHSUSED;

              var svgFile = new File(destFolder + "/" + baseName + ".svg");
              doc.exportFile(svgFile, ExportType.SVG, svgOptions);
              fileCount++;
              updateProgress(baseName + ".svg");

            } else if (format === "pdf") {
              if (scale !== 100) continue;

              var pdfOptions = new PDFSaveOptions();
              pdfOptions.compatibility = PDFCompatibility.ACROBAT8;
              pdfOptions.preserveEditability = false;
              pdfOptions.artboardRange = (i + 1).toString();
              pdfOptions.saveMultipleArtboards = false;

              var pdfFile = new File(destFolder + "/" + baseName + ".pdf");
              doc.saveAs(pdfFile, pdfOptions);
              fileCount++;
              updateProgress(baseName + ".pdf");
            }
          } catch (e) {
            $.writeln("Failed " + format + " for " + baseName + ": " + e.message);
            updateProgress("Skipped " + baseName);
          }
        }
      }
    }
  } finally {
    try {
      progressWin.close();
    } catch (ce) {}
  }

  var endTime = new Date();
  var duration = (endTime - startTime) / 1000;

  $.writeln(fileCount + " files. " + duration.toFixed(1) + " seconds.");

  return fileCount + " files. " + duration.toFixed(1) + " seconds.";
}

batchExportArtboard(
  '${folderPath.replace(/\\/g, "\\\\")}',
  ${JSON.stringify(formats)},
  ${JSON.stringify(scales)}
);`;

  const result = await runExtendscriptAndReturnResult(script);
  return result;
};
export const openFolder = async (folderPath: string) => {
  const script = `
function openFolder(folderPath) {
  var folder = new Folder(folderPath);
  if (folder.exists) {
    folder.execute();
    return "opened";
  }
  return "not found";
}

openFolder('${folderPath.replace(/\\/g, "\\\\")}');`;

  const result = await runExtendscriptAndReturnResult(script);
  return result;
};
