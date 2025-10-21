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
