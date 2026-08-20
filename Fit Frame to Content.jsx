#target indesign

(function () {

    if (app.documents.length === 0) {
        alert("No document open");
        return;
    }

    var doc = app.activeDocument;
    var count = 0;

    for (var p = 0; p < doc.pages.length; p++) {
        var items = doc.pages[p].allPageItems;

        for (var i = 0; i < items.length; i++) {

            // Only frames that actually contain images
            if (
                items[i] instanceof Rectangle &&
                items[i].images.length > 0
            ) {
                try {
                    items[i].fit(FitOptions.PROPORTIONALLY);
                    items[i].fit(FitOptions.FRAME_TO_CONTENT);
                    count++;
                } catch (e) {}
            }
        }
    }

    alert("Image frames fitted: " + count);

})();
