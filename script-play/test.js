function exportArtboardsToPNG(folderPath) {
  if (app.documents.length === 0) {
    alert("No document is open!");
    return;
  }

  var doc = app.activeDocument;
  var artboards = doc.artboards;
  var numArtboards = artboards.length;

  alert("Length: " + numArtboards);
}

exportArtboardsToPNG("/Users/ashik/Desktop/100_file");
