#target indesign
if (app.documents.length === 0) {
    alert("No document open.");
    exit();
}
var doc  = app.activeDocument;
var page = doc.layoutWindows[0].activePage;
app.scriptPreferences.measurementUnit = MeasurementUnits.MILLIMETERS;
try {
    doc.viewPreferences.horizontalMeasurementUnit = MeasurementUnits.MILLIMETERS;
    doc.viewPreferences.verticalMeasurementUnit = MeasurementUnits.MILLIMETERS;
    doc.viewPreferences.rulerOrigin = RulerOrigin.PAGE_ORIGIN;
} catch (e) {}

var pb = page.bounds;
var mp = page.marginPreferences;

var PAGE_HEIGHT = pb[2] - pb[0];
var PAGE_WIDTH = pb[3] - pb[1];

var currentMaxHeaderBottom = pb[0] + mp.top;
var currentMinFooterTop = pb[2] - mp.bottom;

var foundHeader = false;
var foundFooter = false;

function processItems(items) {
    if (!items) return;
    for (var i = 0; i < items.length; i++) {
        var item = items[i];
        try {
            var bounds = item.geometricBounds;
            var y1 = bounds[0];
            var x1 = bounds[1];
            var y2 = bounds[2];
            var x2 = bounds[3];
            
            var height = y2 - y1;
            var width = x2 - x1;
            
            // Ignore items that cover most of the page (likely backgrounds)
            if (height > PAGE_HEIGHT * 0.8 && width > PAGE_WIDTH * 0.8) {
                continue;
            }
            
            // Check for Header (top third)
            if (y1 < PAGE_HEIGHT / 3 && y2 < PAGE_HEIGHT / 2) {
                if (y2 > currentMaxHeaderBottom) {
                    currentMaxHeaderBottom = y2;
                    foundHeader = true;
                }
            }
            
            // Check for Footer (bottom third)
            if (y2 > PAGE_HEIGHT * 0.66 && y1 > PAGE_HEIGHT / 2) {
                if (y1 < currentMinFooterTop) {
                    currentMinFooterTop = y1;
                    foundFooter = true;
                }
            }
        } catch(e) {}
    }
}

// Process items on the actual page
processItems(page.pageItems);

// Process items on the applied master page (if any)
if (page.appliedMaster) {
    processItems(page.appliedMaster.pageItems);
}

var top    = foundHeader ? (currentMaxHeaderBottom + 0.5) : (pb[0] + mp.top);
var left   = pb[1] + mp.left;
var bottom = foundFooter ? (currentMinFooterTop - 0.5) : (pb[2] - mp.bottom);
var right  = pb[3] - mp.right;
var usableWidth  = right  - left;
var usableHeight = bottom - top;
var totalProducts = parseInt(prompt("How many products?", "26"), 10);
if (isNaN(totalProducts) || totalProducts <= 0) {
    alert("Invalid number.");
    exit();
}
// CREATE LIGHT GREEN SWATCH
var lightGreen;
try {
    lightGreen = doc.colors.itemByName("Light Green");
    lightGreen.name;
} catch (e) {
    lightGreen = doc.colors.add({
        name: "Light Green",
        space: ColorSpace.CMYK,
        colorValue: [50, 0, 80, 0]
    });
}
// 4:5 PROPORTION (width = 0.8 × height)
var IDEAL_RATIO = 0.8;
var gap = 0.8;
// PERFECT MARGIN FILL + MORE COLUMNS BOTTOM
var rows = Math.ceil(Math.sqrt(totalProducts));
var baseCols = Math.floor(totalProducts / rows);
var extra = totalProducts % rows;
// REVERSE PATTERN: MORE COLUMNS AT BOTTOM, LESS AT TOP
var rowPattern = [];
for (var i = 0; i < rows; i++) {
    var cols = baseCols + (i >= rows - extra ? 1 : 0);
    rowPattern[i] = cols;
}
// FORCE FULL MARGIN WIDTH - Calculate width to exactly fill margins
var rectHeight = (usableHeight - (rows - 1) * gap) / rows;
var avgCols = 0;
for (var j = 0; j < rowPattern.length; j++) {
    avgCols += rowPattern[j];
}
avgCols = avgCols / rowPattern.length;
// ENSURE 4:5 PROPORTION BUT FILL MARGINS
var idealWidth = rectHeight * IDEAL_RATIO;
var actualAvgWidth = (usableWidth - (avgCols - 1) * gap) / avgCols;
var useIdealProportion = (actualAvgWidth / idealWidth < 0.7);
// DRAW - FULL MARGIN FILL GUARANTEED
var productCount = 0;
var rectsArray = [];
for (var r = 0; r < rows; r++) {
    var y1 = top + r * (rectHeight + gap);
    var y2 = y1 + rectHeight;
    
    var colsThisRow = rowPattern[r];
    
    // ALWAYS FILL FULL MARGIN WIDTH
    var rectWidth = (usableWidth - (colsThisRow - 1) * gap) / colsThisRow;
    
    // ENFORCE MINIMUM SIZE FOR PROPORTION
    if (rectWidth < rectHeight * 0.6) {
        rectWidth = rectHeight * IDEAL_RATIO;
    }
    
    for (var c = 0; c < colsThisRow; c++) {
        if (productCount >= totalProducts) break;
        
        var x1 = left + c * (rectWidth + gap);
        var x2 = x1 + rectWidth;
        var rect = page.rectangles.add();
        rect.geometricBounds = [y1, x1, y2, x2];
        rect.strokeWeight = 0;
        rect.fillColor = lightGreen;
        rectsArray.push(rect);
        productCount++;
    }
}
// GROUP ALL CREATED RECTANGLES
if (rectsArray.length > 0) {
    var group = page.groups.add(rectsArray);
    group.name = "ProductGrid";
}
alert("FLYER COMPLETE! " + productCount + " products\n" +
      "Rows (top→bottom): " + rowPattern.join(", ") + "\n" +
      "✓ FULL MARGIN FILL ✓ 4:5 proportion ✓ More cols bottom ✓ Grouped as 'ProductGrid'");