import CSInterface from "../cep/csinterface";

type ExtendScriptCallback = (result: string) => void;

// Utility function for error handling and user feedback
function executeExtendScript(
  script: string,
  callback: ExtendScriptCallback,
): void {
  const csInterface = new CSInterface();
  csInterface.evalScript(script, callback);
}

export const runExtendscriptAndReturnResult = async (
  script: string,
): Promise<string> => {
  return await new Promise((resolve) => {
    executeExtendScript(script, (result: string) => {
      resolve(result);
    });
  });
};

export const showActiveFileName = async () => {
  const script = `function showrandomnumber() {
  var activeFile = app.activeDocument.name;
  alert(activeFile);
}
showrandomnumber();`;

  await runExtendscriptAndReturnResult(script);
};

export const createArtboards = async () => {
  const script = `
  function createArtboards() {
    if (app.documents.length === 0) {
      alert("No document is open!");
      return;
    }

    var doc = app.activeDocument;
    var artboardWidth = 200;
    var artboardHeight = 200;
    var count = 100;

    // Calculate grid layout (10x10)
    var cols = 10;
    var rows = Math.ceil(count / cols);
    var x = 0;
    var y = 0;
    var spacing = 50; // gap between artboards

    for (var i = 0; i < count; i++) {
      x = (i % cols) * (artboardWidth + spacing);
      y = Math.floor(i / cols) * (artboardHeight + spacing);

      // Illustrator's coordinate system: top-left origin for artboards
      var rect = [x, -y, x + artboardWidth, -(y + artboardHeight)];
      var newArtboard = doc.artboards.add(rect);
      
      // Set artboard as active
      doc.artboards.setActiveArtboardIndex(doc.artboards.length - 1);
      
      // Create text frame with artboard number
      var textFrame = doc.textFrames.add();
      textFrame.contents = String(i + 1);
      
      // Set text properties
      textFrame.textRange.characterAttributes.size = 48; // Font size
      textFrame.textRange.characterAttributes.fillColor = doc.swatches.getByName("Black").color;
      textFrame.textRange.paragraphAttributes.justification = Justification.CENTER;
      
      // Calculate center position
      var centerX = x + (artboardWidth / 2);
      var centerY = -(y + (artboardHeight / 2));
      
      // Position text at center (accounting for text frame dimensions)
      textFrame.top = centerY + (textFrame.height / 2);
      textFrame.left = centerX - (textFrame.width / 2);
    }

    alert(count + " artboards created (" + artboardWidth + "x" + artboardHeight + " px each) with numbered text");
  }
  createArtboards();`;

  await runExtendscriptAndReturnResult(script);
};

export const exportArtboardsToPNG = async (folderPath: string) => {
  const script = `
function exportArtboardsToPNG(folderPath) {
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

  // Create folder object
  var destFolder = new Folder(folderPath);
  if (!destFolder.exists) {
    destFolder.create();
    $.writeln("Folder created: " + folderPath);
  } else {
    $.writeln("Folder already exists: " + folderPath);
  }

  // PNG export options
  var exportOptions = new ExportOptionsPNG24();
  exportOptions.antiAliasing = true;
  exportOptions.transparency = true;
  exportOptions.artBoardClipping = true;
  exportOptions.horizontalScale = 100;
  exportOptions.verticalScale = 100;

  var startTime = new Date();

  // Export each artboard
  for (var i = 0; i < numArtboards; i++) {
    doc.artboards.setActiveArtboardIndex(i);

    var artboardName = artboards[i].name;

    artboardName = artboardName.replace(/[\\/\\\\:*?"<>|]/g, "_");

    var fileName = artboardName + ".png";
    var destFile = new File(destFolder + "/" + fileName);

    doc.exportFile(destFile, ExportType.PNG24, exportOptions);
  }

  var endTime = new Date();
  var duration = (endTime - startTime) / 1000;

  $.writeln(
    "Exported " +
      numArtboards +
      " artboards in " +
      duration.toFixed(2) +
      " seconds"
  );

  return (
    "Exported " +
    numArtboards +
    " artboards in " +
    duration.toFixed(2) +
    " seconds"
  );
}
  exportArtboardsToPNG('${folderPath.replace(/\\/g, "\\\\")}');`;

  const result = await runExtendscriptAndReturnResult(script);
  return result;
};
