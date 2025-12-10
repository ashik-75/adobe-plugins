import CSInterface from "../cep/csinterface";

type ExtendScriptCallback = (result: string) => void;

// Utility function for error handling and user feedback
function executeExtendScript(
  script: string,
  callback: ExtendScriptCallback
): void {
  const csInterface = new CSInterface();
  csInterface.evalScript(script, callback);
}

export const runExtendscriptAndReturnResult = async (
  script: string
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
      doc.artboards.add(rect);
    }

    alert(count + " artboards created (" + artboardWidth + "x" + artboardHeight + " px each)");
  }
  createArtboards();`;

  await runExtendscriptAndReturnResult(script);
};
