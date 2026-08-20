#target indesign

(function () {

    if (app.documents.length === 0) {
        alert("No document open");
        return;
    }

    var doc = app.activeDocument;
    var count = 0;

    for (var p = 0; p < doc.pages.length; p++) {
        var page = doc.pages[p];

        // page.groups = ONLY top-level groups on that page
        var groups = page.groups;

        // Loop backwards because ungroup modifies the collection
        for (var i = groups.length - 1; i >= 0; i--) {
            try {
                groups[i].ungroup();
                count++;
            } catch (e) {}
        }
    }

    alert("Main groups ungrouped: " + count);

})();
