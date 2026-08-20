// ExtendScript to export all open InDesign documents to PDF using the "For Printing" preset
#target "InDesign"

function main() {
    // 1. Check if there are open documents
    if (app.documents.length === 0) {
        alert("No documents are currently open.", "Export Open Documents");
        return;
    }

    // 2. Locate the "For Printing" PDF export preset
    var presetName = "For Printing";
    var pdfPreset = app.pdfExportPresets.itemByName(presetName);
    if (!pdfPreset || !pdfPreset.isValid) {
        alert("Error: The PDF Preset '" + presetName + "' does not exist.\n\nPlease create or import it in InDesign (File > PDF Export Presets > Define...) before running this script.", "Preset Missing");
        return;
    }

    // 3. Prompt the user for the destination folder (first time only)
    var exportFolder = Folder.selectDialog("Choose the destination folder where all PDFs will be saved:");
    if (!exportFolder) {
        // User cancelled the folder picker dialog
        return;
    }

    var successCount = 0;
    var errorMessages = [];

    // 4. Take a snapshot of all open documents
    var docs = [];
    for (var i = 0; i < app.documents.length; i++) {
        docs.push(app.documents[i]);
    }

    // 5. Loop through and export each document to the chosen folder
    for (var i = 0; i < docs.length; i++) {
        var doc = docs[i];
        try {
            // Get clean document name (strip .indd extension if present)
            var docName = doc.name;
            if (docName.match(/\.indd$/i)) {
                docName = docName.replace(/\.indd$/i, "");
            }

            // Create target file path in the selected folder
            var pdfFile = new File(exportFolder + "/" + docName + ".pdf");

            // Export silently (showingOptions = false) using the custom preset
            doc.exportFile(ExportFormat.PDF_TYPE, pdfFile, false, pdfPreset);
            successCount++;
        } catch (err) {
            errorMessages.push("Failed to export '" + doc.name + "': " + err.message);
        }
    }

    // 6. Report results to the user
    var resultMsg = "Export Process Completed!\n\nSuccessfully exported " + successCount + " of " + docs.length + " documents to PDF.";
    if (errorMessages.length > 0) {
        resultMsg += "\n\nErrors encountered:\n" + errorMessages.join("\n");
    }
    alert(resultMsg, "Export to PDF Results");
}

main();
