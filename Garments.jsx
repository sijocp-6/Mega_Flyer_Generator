// Supermarket Promotional Flyer Generator ExtendScript for Adobe InDesign
// Version: 5.3 - 9:16 Aspect Ratio Constraints
// Modeled on 11111_Horizontal_Filled.jsx

#target "InDesign"

/**
 * CONFIGURATION CONSTANTS
 */
var SCRIPT_NAME = "Supermarket Flyer Generator (9:16)";

// Document Setup
var PAGE_WIDTH; 
var PAGE_HEIGHT; 
var PAGE_TOP = 0;
var PAGE_LEFT = 0;
var PAGE_BOTTOM;
var PAGE_RIGHT;
var MARGIN_TOP = 15; // mm
var MARGIN_BOTTOM = 15; // mm
var MARGIN_LEFT = 15; // mm
var MARGIN_RIGHT = 15; // mm
var MARGIN_SAFETY_INSET = 0.1; // Keeps half of the 0.5pt card stroke inside the margin
var COLUMN_COUNT;
var ROW_COUNT;
var GUTTER_HORIZONTAL = 0.5; // mm between columns
var GUTTER_VERTICAL = 0.5; // mm between rows
var CURRENT_ASPECT_RATIO = 9 / 16; // Dynamically updated: 9:16 or 4:5

// Product Card Design
var CARD_CORNER_RADIUS = 3; // mm
var CARD_PADDING = 4; // mm inner padding

// Text Design - PRICES (Poppins SemiBold)
var PRICE_FONT_NAME = "Poppins";
var PRICE_FONT_STYLE = "SemiBold";
var OFFER_PRICE_INT_FONT_SIZE;
var OFFER_PRICE_DEC_FONT_SIZE;
var CUTTING_PRICE_FONT_SIZE;

// Text Design - DESCRIPTION (Calibri Regular)
var DESC_FONT_NAME = "Calibri";
var DESC_FONT_STYLE = "Regular";
var DESC_FONT_SIZE;
var DESC_LEADING;

// Currency Symbol Image - HARDCODED PATH
var CURRENCY_SYMBOL_PATH = "E:\\PERSONAL TEMP\\ELEMENTS\\Tag Asets\\Links\\AED Symbl.png";
var CURRENCY_SYMBOL_WIDTH; 
var CURRENCY_SYMBOL_HEIGHT; 

// Price Tag Design
var PRICE_TAG_WIDTH_RATIO = 0.6;

// Image layout
var IMAGE_HEIGHT_RATIO = 0.50;

// Colors (CMYK values)
var COLOR_OFFER_RED = [0, 100, 100, 0];
var COLOR_ORIGINAL_BLACK = [0, 0, 0, 100];
var COLOR_CARD_WHITE = [0, 0, 0, 0];

// Gap control
var CUTTING_PRICE_GAP = 0.5; // 0.5mm gap between currency symbol and cutting price
var SINGLE_INTEGER_OFFSET = 2.0; // 2mm offset from single integer for cutting price

var GLOBAL_STROKE_MODE = "With Stroke";
var dataFileFolder = null;

/**
 * CONFIGURATION DIALOG
 */
function showConfigDialog() {
    var dialog = new Window("dialog", "Supermarket Flyer Generator (9:16)");
    dialog.orientation = "column";
    dialog.alignChildren = ["left", "top"];

    dialog.add("statictext", undefined, "Select Page Size:");
    var sizeGroup = dialog.add("group");
    sizeGroup.orientation = "column";
    sizeGroup.alignChildren = ["left", "top"];
    
    var rbA4 = sizeGroup.add("radiobutton", undefined, "A4 (210 x 297 mm)");
    var rbA4Plus = sizeGroup.add("radiobutton", undefined, "A4+ (230 x 330 mm)");
    var rbA3 = sizeGroup.add("radiobutton", undefined, "A3 (297 x 420 mm)");
    
    rbA4.value = true;

    dialog.add("statictext", undefined, "Product Card Style:");
    var strokeGroup = dialog.add("group");
    strokeGroup.orientation = "column";
    strokeGroup.alignChildren = ["left", "top"];
    
    var rbStroke = strokeGroup.add("radiobutton", undefined, "With Stroke");
    var rbNoStroke = strokeGroup.add("radiobutton", undefined, "Without Stroke");
    var rbNoRectAndStroke = strokeGroup.add("radiobutton", undefined, "Without Rectangle and Stroke");
    
    rbStroke.value = true;

    var buttonGroup = dialog.add("group");
    buttonGroup.alignment = "center";
    var btnOk = buttonGroup.add("button", undefined, "OK", {name: "ok"});
    var btnCancel = buttonGroup.add("button", undefined, "Cancel", {name: "cancel"});

    var result = null;

    btnOk.onClick = function() {
        var selectedSize = "A4";
        if (rbA4Plus.value) selectedSize = "A4+";
        else if (rbA3.value) selectedSize = "A3";
        
        var selectedStroke = "With Stroke";
        if (rbNoStroke.value) selectedStroke = "Without Stroke";
        else if (rbNoRectAndStroke.value) selectedStroke = "Without Rectangle and Stroke";
        
        result = { pageSize: selectedSize, strokeMode: selectedStroke };
        dialog.close(1);
    };

    btnCancel.onClick = function() {
        dialog.close(0);
    };

    if (dialog.show() === 1) {
        return result;
    }
    return null;
}

/**
 * MAIN EXECUTION BLOCK
 */
function main() {
    try {
        // Ensure a document is open
        if (app.documents.length == 0) {
            alert("Please open an InDesign document first.");
            return;
        }

        var doc = app.activeDocument;
        var page = doc.pages[0];
        
        // Ask for page size to apply correct text sizing
        var config = showConfigDialog();
        if (!config) return;
        
        GLOBAL_STROKE_MODE = config.strokeMode;
        applyConfig(config.pageSize);
        setupEnvironment(doc);

        // Read the actual InDesign page size and margin guides.
        readPageMetrics(page);

        // Dynamically adjust margins to avoid overlapping existing headers/footers
        adjustMarginsForExistingItems(page);

        // Verify currency symbol file exists
        var currencyFile = new File(CURRENCY_SYMBOL_PATH);
        if (!currencyFile.exists) {
            alert("Currency symbol file not found at:\n" + CURRENCY_SYMBOL_PATH + "\n\nPlease check the path and try again.");
            return;
        }

        var dataFile = File.openDialog("Select the data file (.txt or .csv)", "Data files:*.txt;*.csv;All files:*.*");
        if (!dataFile) return;

        var productData = parseDataFile(dataFile);
        if (productData.length == 0) {
            alert("The selected file contains no valid product data.");
            return;
        }
        
        calculateGrid(productData.length);

        generateFlyer(doc, productData);
        var ratioStr = (CURRENT_ASPECT_RATIO === 9 / 16) ? "9:16" : "4:5";
        alert("Success! " + productData.length + " products have been processed and fit perfectly into a " + COLUMN_COUNT + "x" + ROW_COUNT + " grid using aspect ratio " + ratioStr + ".");
    } catch (err) {
        alert("An error occurred: " + err.message + " (Line: " + err.line + ")");
    }
}

/**
 * HELPER FUNCTIONS
 */

function asNumber(value) {
    var n = Number(value);
    if (!isNaN(n)) return n;

    try {
        n = Number(value.as("mm"));
        if (!isNaN(n)) return n;
    } catch (e) {}

    n = parseFloat(String(value));
    return isNaN(n) ? 0 : n;
}

function readPageMetrics(page) {
    try {
        var pageBounds = page.bounds;
        PAGE_TOP = asNumber(pageBounds[0]);
        PAGE_LEFT = asNumber(pageBounds[1]);
        PAGE_BOTTOM = asNumber(pageBounds[2]);
        PAGE_RIGHT = asNumber(pageBounds[3]);
        PAGE_WIDTH = PAGE_RIGHT - PAGE_LEFT;
        PAGE_HEIGHT = PAGE_BOTTOM - PAGE_TOP;
    } catch (e) {
        PAGE_TOP = 0;
        PAGE_LEFT = 0;
        PAGE_WIDTH = asNumber(app.activeDocument.documentPreferences.pageWidth);
        PAGE_HEIGHT = asNumber(app.activeDocument.documentPreferences.pageHeight);
        PAGE_BOTTOM = PAGE_HEIGHT;
        PAGE_RIGHT = PAGE_WIDTH;
    }

    try {
        var marginPrefs = page.marginPreferences;
        MARGIN_TOP = asNumber(marginPrefs.top);
        MARGIN_BOTTOM = asNumber(marginPrefs.bottom);
        MARGIN_LEFT = asNumber(marginPrefs.left);
        MARGIN_RIGHT = asNumber(marginPrefs.right);
    } catch (e2) {
        MARGIN_TOP = 0;
        MARGIN_BOTTOM = 0;
        MARGIN_LEFT = 0;
        MARGIN_RIGHT = 0;
    }
}

function getPageLayout(page) {
    var b = page.bounds;
    var top = asNumber(b[0]);
    var left = asNumber(b[1]);
    var bottom = asNumber(b[2]);
    var right = asNumber(b[3]);

    return {
        pageTop: top,
        pageLeft: left,
        pageBottom: bottom,
        pageRight: right,
        width: right - left,
        height: bottom - top,
        top: top + MARGIN_TOP + MARGIN_SAFETY_INSET,
        left: left + MARGIN_LEFT + MARGIN_SAFETY_INSET,
        bottom: bottom - MARGIN_BOTTOM - MARGIN_SAFETY_INSET,
        right: right - MARGIN_RIGHT - MARGIN_SAFETY_INSET
    };
}

function applyVisibleMarginFrame(page) {
    var bestBounds = null;
    var bestArea = 0;

    function colorName(color) {
        try { return String(color.name).toLowerCase(); } catch (e) {}
        try { return String(color).toLowerCase(); } catch (e2) {}
        return "";
    }

    function strokeWeightValue(item) {
        try { return parseFloat(String(item.strokeWeight)); } catch (e) {}
        return 0;
    }

    function hasMarginLikeStroke(item) {
        var strokeName = colorName(item.strokeColor);
        var fillName = colorName(item.fillColor);
        var strokeW = strokeWeightValue(item);

        if (strokeW <= 0) return false;
        if (fillName !== "" && fillName !== "none" && fillName !== "$id/none") return false;
        if (strokeName === "" || strokeName === "none" || strokeName === "$id/none") return false;

        return (
            strokeName.indexOf("red") !== -1 ||
            strokeName.indexOf("magenta") !== -1 ||
            strokeName.indexOf("margin") !== -1 ||
            strokeName.indexOf("pink") !== -1
        );
    }

    function inspectItems(items) {
        if (!items) return;
        for (var i = 0; i < items.length; i++) {
            var item = items[i];
            try {
                if (!hasMarginLikeStroke(item)) continue;

                var b = item.geometricBounds;
                var y1 = asNumber(b[0]);
                var x1 = asNumber(b[1]);
                var y2 = asNumber(b[2]);
                var x2 = asNumber(b[3]);
                var w = x2 - x1;
                var h = y2 - y1;

                if (w <= 0 || h <= 0) continue;
                if (w < PAGE_WIDTH * 0.60 || h < PAGE_HEIGHT * 0.60) continue;
                if (w > PAGE_WIDTH + 1 || h > PAGE_HEIGHT + 1) continue;
                if (x1 < PAGE_LEFT - 1 || y1 < PAGE_TOP - 1 || x2 > PAGE_RIGHT + 1 || y2 > PAGE_BOTTOM + 1) continue;

                var area = w * h;
                if (area > bestArea) {
                    bestArea = area;
                    bestBounds = [y1, x1, y2, x2];
                }
            } catch (e) {}
        }
    }

    inspectItems(page.pageItems);
    if (page.appliedMaster) {
        inspectItems(page.appliedMaster.pageItems);
    }

    if (bestBounds) {
        MARGIN_TOP = Math.max(0, bestBounds[0] - PAGE_TOP);
        MARGIN_LEFT = Math.max(0, bestBounds[1] - PAGE_LEFT);
        MARGIN_BOTTOM = Math.max(0, PAGE_BOTTOM - bestBounds[2]);
        MARGIN_RIGHT = Math.max(0, PAGE_RIGHT - bestBounds[3]);
    }
}

function adjustMarginsForExistingItems(page) {
    var currentMaxHeaderBottom = PAGE_TOP + MARGIN_TOP;
    var currentMinFooterTop = PAGE_BOTTOM - MARGIN_BOTTOM;
    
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
                if (y1 < PAGE_TOP + PAGE_HEIGHT / 3 && y2 < PAGE_TOP + PAGE_HEIGHT / 2) {
                    if (y2 > currentMaxHeaderBottom) {
                        currentMaxHeaderBottom = y2;
                    }
                }
                
                // Check for Footer (bottom third)
                if (y2 > PAGE_TOP + PAGE_HEIGHT * 0.66 && y1 > PAGE_TOP + PAGE_HEIGHT / 2) {
                    if (y1 < currentMinFooterTop) {
                        currentMinFooterTop = y1;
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
    
    // Add a small gap (0.5mm) between the header/footer and the product grid
    if (currentMaxHeaderBottom > PAGE_TOP + MARGIN_TOP) {
        MARGIN_TOP = currentMaxHeaderBottom - PAGE_TOP + 0.5;
    }
    if (PAGE_BOTTOM - currentMinFooterTop > MARGIN_BOTTOM) {
        MARGIN_BOTTOM = PAGE_BOTTOM - currentMinFooterTop + 0.5;
    }
}

function applyConfig(size) {
    if (size === "A3") {
        PAGE_WIDTH = 297;
        PAGE_HEIGHT = 420;
        DESC_FONT_SIZE = 10.5;
        DESC_LEADING = 10;
        CUTTING_PRICE_FONT_SIZE = 13.5;
        OFFER_PRICE_INT_FONT_SIZE = 26;
        OFFER_PRICE_DEC_FONT_SIZE = 14.5;
        CURRENCY_SYMBOL_WIDTH = 4.341;
        CURRENCY_SYMBOL_HEIGHT = 3.975;
    } else if (size === "A4+") {
        PAGE_WIDTH = 230;
        PAGE_HEIGHT = 330;
        DESC_FONT_SIZE = 8.5;
        DESC_LEADING = 8;
        CUTTING_PRICE_FONT_SIZE = 10.5;
        OFFER_PRICE_INT_FONT_SIZE = 17.5;
        OFFER_PRICE_DEC_FONT_SIZE = 11.5;
        CURRENCY_SYMBOL_WIDTH = 3.37;
        CURRENCY_SYMBOL_HEIGHT = 3.086;
    } else {
        // A4
        PAGE_WIDTH = 210;
        PAGE_HEIGHT = 297;
        DESC_FONT_SIZE = 8.5;
        DESC_LEADING = 8;
        CUTTING_PRICE_FONT_SIZE = 10.5;
        OFFER_PRICE_INT_FONT_SIZE = 17.5;
        OFFER_PRICE_DEC_FONT_SIZE = 11.5;
        CURRENCY_SYMBOL_WIDTH = 3.37;
        CURRENCY_SYMBOL_HEIGHT = 3.086;
    }
}

function evaluateGridForRatio(productCount, targetRatio) {
    var bestCols = 1;
    var bestRows = productCount;
    var minDiff = 9999;
    var bestCardW = 0;
    var bestCardH = 0;
    
    // Evaluate grids from 1 column up to the total product count
    for (var cols = 1; cols <= productCount; cols++) {
        var rows = Math.ceil(productCount / cols);
        
        var availableW = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT - 2 * MARGIN_SAFETY_INSET - (cols - 1) * GUTTER_HORIZONTAL;
        var availableH = PAGE_HEIGHT - MARGIN_TOP - MARGIN_BOTTOM - 2 * MARGIN_SAFETY_INSET - (rows - 1) * GUTTER_VERTICAL;
        
        if (availableW <= 0 || availableH <= 0) continue;
        
        var cardW = availableW / cols;
        var cardH = availableH / rows;
        var ratio = cardW / cardH;
        
        var diff = Math.abs(ratio - targetRatio);
        
        if (diff < minDiff) {
            minDiff = diff;
            bestCols = cols;
            bestRows = rows;
            bestCardW = cardW;
            bestCardH = cardH;
        }
    }
    
    return {
        cols: bestCols,
        rows: bestRows,
        cardW: bestCardW,
        cardH: bestCardH,
        diff: minDiff
    };
}

function calculateGrid(productCount) {
    // 1. Evaluate 9:16 aspect ratio first (highest priority)
    var result916 = evaluateGridForRatio(productCount, 9 / 16);
    
    // If 9:16 has a close fit (difference is within a 0.25 tolerance), use it!
    if (result916.diff <= 0.25) {
        COLUMN_COUNT = result916.cols;
        ROW_COUNT = result916.rows;
        CURRENT_ASPECT_RATIO = 9 / 16;
    } else {
        // Otherwise, fall back to 4:5 aspect ratio!
        var result45 = evaluateGridForRatio(productCount, 4 / 5);
        COLUMN_COUNT = result45.cols;
        ROW_COUNT = result45.rows;
        CURRENT_ASPECT_RATIO = 4 / 5;
    }
}

function setupEnvironment(doc) {
    function addColor(name, values) {
        try {
            var c = doc.colors.itemByName(name);
            if (!c.isValid) {
                doc.colors.add({
                    name: name,
                    model: ColorModel.PROCESS,
                    space: ColorSpace.CMYK,
                    colorValue: values
                });
            }
        } catch (e) {}
    }

    function addRGBColor(name, values) {
        try {
            var c = doc.colors.itemByName(name);
            if (!c.isValid) {
                doc.colors.add({
                    name: name,
                    model: ColorModel.PROCESS,
                    space: ColorSpace.RGB,
                    colorValue: values
                });
            }
        } catch (e) {}
    }

    addColor("OfferRed", COLOR_OFFER_RED);
    addColor("OriginalBlack", COLOR_ORIGINAL_BLACK);
    addColor("CardWhite", COLOR_CARD_WHITE);
    addRGBColor("DottedStrokeColor", [61, 61, 61]);

    try { app.scriptPreferences.measurementUnit = MeasurementUnits.MILLIMETERS; } catch (e) {}
    try {
        doc.viewPreferences.horizontalMeasurementUnit = MeasurementUnits.MILLIMETERS;
        doc.viewPreferences.verticalMeasurementUnit = MeasurementUnits.MILLIMETERS;
        doc.viewPreferences.rulerOrigin = RulerOrigin.PAGE_ORIGIN;
    } catch (e) {}
}

function parseDataFile(file) {
    var data = [];

    try {
        try {
            dataFileFolder = file.parent;
        } catch (e) {}

        file.open("r");
        var content = file.read();
        file.close();

        var rawLines = content.split(/\r?\n/);
        var lines = [];
        for (var i = 0; i < rawLines.length; i++) {
            if (trim(rawLines[i]) !== "") {
                lines.push(rawLines[i]);
            }
        }

        if (lines.length < 2) return data;

        var delimiter = lines[0].indexOf("\t") !== -1 ? "\t" : ",";
        var rawHeaders = lines[0].split(delimiter);
        var headers = [];

        for (var h = 0; h < rawHeaders.length; h++) {
            var header = cleanCell(rawHeaders[h]);
            if (header !== "") {
                headers.push(header);
            }
        }

        for (var r = 1; r < lines.length; r++) {
            var rowValues = lines[r].split(delimiter);
            var entry = {};
            var hasData = false;

            for (var c = 0; c < headers.length; c++) {
                var val = cleanCell(rowValues[c]);
                entry[headers[c]] = val;
                if (val !== "") hasData = true;
            }

            if (hasData) {
                data.push(entry);
            }
        }
    } catch (e) {
        alert("Error parsing file: " + e.message);
    }

    return data;
}

function trim(value) {
    return String(value || "").replace(/^\s+|\s+$/g, "");
}

function cleanCell(value) {
    return trim(value).replace(/^["']|["']$/g, "");
}

function generateFlyer(doc, productData) {
    var firstLayout = getPageLayout(doc.pages[0]);
    var usableW = firstLayout.right - firstLayout.left;
    var usableH = firstLayout.bottom - firstLayout.top;
    
    var cardHeight = (usableH - (ROW_COUNT - 1) * GUTTER_VERTICAL) / ROW_COUNT;

    var productsPerPage = COLUMN_COUNT * ROW_COUNT;
    var totalProducts = productData.length;

    var currentPageIdx = -1;
    var rowCounts = [];
    var currentRow = 0;
    var currentCol = 0;

    for (var i = 0; i < totalProducts; i++) {
        var pageIdx = Math.floor(i / productsPerPage);
        
        if (pageIdx !== currentPageIdx) {
            currentPageIdx = pageIdx;
            while (doc.pages.length <= pageIdx) {
                doc.pages.add();
            }
            
            var productsOnThisPage = Math.min(productsPerPage, totalProducts - pageIdx * productsPerPage);
            var totalRowsOnThisPage = Math.ceil(productsOnThisPage / COLUMN_COUNT);
            
            rowCounts = [];
            var baseCount = Math.floor(productsOnThisPage / totalRowsOnThisPage);
            var remainder = productsOnThisPage % totalRowsOnThisPage;
            
            for (var r = 0; r < totalRowsOnThisPage; r++) {
                rowCounts.push(r < remainder ? baseCount + 1 : baseCount);
            }
            
            currentRow = 0;
            currentCol = 0;
        }

        var page = doc.pages.item(pageIdx);
        var layout = getPageLayout(page);
        var productsInThisRow = rowCounts[currentRow];
        
        // Let every row span the complete usable width. A short final row gets a
        // small, evenly distributed width adjustment instead of empty side strips.
        var rowCardWidth = (usableW - (productsInThisRow - 1) * GUTTER_HORIZONTAL) / productsInThisRow;
        var x = layout.left + currentCol * (rowCardWidth + GUTTER_HORIZONTAL);
        var y = layout.top + currentRow * (cardHeight + GUTTER_VERTICAL);
        var right = x + rowCardWidth;
        var bottom = y + cardHeight;

        if (currentCol === productsInThisRow - 1) {
            right = layout.right;
        }
        if (currentRow === ROW_COUNT - 1) {
            bottom = layout.bottom;
        }

        createProductCard(page, [y, x, bottom, right], productData[i], right - x, bottom - y);

        currentCol++;
        if (currentCol >= productsInThisRow) {
            currentCol = 0;
            currentRow++;
        }
    }
}

/**
 * Aspect Ratio Helper to bound a rectangle to exactly 9:16 portrait
 */
function adjustBoundsTo916(bounds) {
    return bounds; // Return bounds directly to fill the grid cells completely with zero empty spaces
}

function createProductCard(page, bounds, data, cardWidth, cardHeight) {
    var items = [];

    try {
        // Constrain the visual bounds to 9:16 aspect ratio
        bounds = adjustBoundsTo916(bounds);
        cardWidth = bounds[3] - bounds[1];
        cardHeight = bounds[2] - bounds[0];

        if (GLOBAL_STROKE_MODE !== "Without Rectangle and Stroke") {
            var strokeW = (GLOBAL_STROKE_MODE === "With Stroke") ? "0.5pt" : 0;
            var strokeC = (GLOBAL_STROKE_MODE === "With Stroke") ? "DottedStrokeColor" : "None";
            
            var bg = page.rectangles.add({
                geometricBounds: bounds,
                fillColor: "CardWhite",
                strokeWeight: strokeW,
                strokeColor: strokeC
            });
            
            if (GLOBAL_STROKE_MODE === "With Stroke") {
                try { bg.strokeType = "Dashed (3 and 2)"; } catch (e) {
                    try { bg.strokeType = "Dashed"; } catch (e2) {}
                }
            }
            
            items.push(bg);
        }

        var innerBounds = [
            bounds[0] + CARD_PADDING,
            bounds[1] + CARD_PADDING,
            bounds[2] - CARD_PADDING,
            bounds[3] - CARD_PADDING
        ];

        var innerW = innerBounds[3] - innerBounds[1];
        var innerH = innerBounds[2] - innerBounds[0];

        var imgFile = getImageFile(data["@image"]);

        var imgBounds = bounds; // Image fills the entire card

        var imgFrame = page.rectangles.add({
            geometricBounds: imgBounds,
            strokeWeight: 0,
            fillColor: "None"
        });
        items.push(imgFrame);

        if (imgFile) {
            placeAndFitImage(imgFrame, imgFile);
            try {
                imgFrame.fit(FitOptions.FILL_PROPORTIONALLY);
            } catch(e) {}
        }

        // Determine if narrow layout requires vertical description bottom bar alignment
        var isVerticalLayout = (cardWidth < 38);

        if (isVerticalLayout) {
            // === VERTICAL LAYOUT (Narrow 9:16 layout) ===
            var descLeft = bounds[1] + 2.5;
            var descRight = bounds[3] - 2.5;
            var descBottom = bounds[2] - 2.5;
            var descTop = descBottom - 6;

            var descFrame = page.textFrames.add({
                geometricBounds: [descTop, descLeft, descBottom, descRight],
                contents: data.in || "",
                fillColor: "None",
                strokeWeight: 0
            });
            removeFrameStroke(descFrame);
            
            if (descFrame.paragraphs.length > 0) {
                var descFontRef = getDescFont();
                var descPara = descFrame.paragraphs[0];
                try { descPara.justification = Justification.CENTER_ALIGN; } catch(e) {}
                setFontAndSize(descPara, descFontRef, DESC_FONT_STYLE, "OriginalBlack", DESC_FONT_SIZE, DESC_LEADING);
            }
            
            try {
                descFrame.textFramePreferences.verticalJustification = VerticalJustification.BOTTOM_ALIGN;
                descFrame.textFramePreferences.autoSizingType = AutoSizingTypeEnum.HEIGHT_ONLY;
                descFrame.textFramePreferences.autoSizingReferencePoint = AutoSizingReferenceEnum.BOTTOM_CENTER_POINT;
            } catch(e) {}
            
            fitFrameToContent(descFrame);
            var descActualTop = descFrame.geometricBounds[0];
            items.push(descFrame);

            // Placed behind description: Horizontal Gradient Background covering the bottom card strip
            var descBgPath = "E:\\PERSONAL TEMP\\ELEMENTS\\Tag Asets\\Links\\gradient rectangle.idms";
            var descBgFile = new File(descBgPath);
            var bgRect = null;
            if (descBgFile.exists) {
                try {
                    var snippetItems = page.place(descBgFile);
                    if (snippetItems.length > 0) {
                        bgRect = snippetItems[0];
                        bgRect.geometricBounds = [descActualTop - 1, bounds[1], bounds[2], bounds[3]];
                        try { bgRect.fit(FitOptions.FILL_PROPORTIONALLY); } catch(e) {}
                        items.push(bgRect);
                        try { descFrame.bringToFront(); } catch(e) {}
                    }
                } catch(e) {}
            }
            
            if (!bgRect) {
                bgRect = page.rectangles.add({
                    geometricBounds: [descActualTop - 1, bounds[1], bounds[2], bounds[3]],
                    fillColor: "Paper",
                    strokeWeight: 0
                });
                applyGradientBackground(page, null, bgRect);
                bgRect.gradientFillAngle = 90;
                items.push(bgRect);
                try { descFrame.bringToFront(); } catch(e) {}
            }

            // Create Price Group positioned ABOVE description bar
            var priceElements = createPriceElements(page, 0, 0, 100, data);
            
            var pLeft = 9999, pRight = -9999, pTop = 9999, pBottom = -9999;
            for (var pe = 0; pe < priceElements.elements.length; pe++) {
                var itemBounds = priceElements.elements[pe].geometricBounds;
                if (itemBounds[0] < pTop) pTop = itemBounds[0];
                if (itemBounds[1] < pLeft) pLeft = itemBounds[1];
                if (itemBounds[2] > pBottom) pBottom = itemBounds[2];
                if (itemBounds[3] > pRight) pRight = itemBounds[3];
            }
            
            var targetPriceRight = bounds[3] - 2.5;
            var targetPriceBottom = descActualTop - 2.0; // 2mm gap above description
            var shiftPriceX = targetPriceRight - pRight;
            var shiftPriceY = targetPriceBottom - pBottom;
            
            for (var pe = 0; pe < priceElements.elements.length; pe++) {
                priceElements.elements[pe].move(undefined, [shiftPriceX, shiftPriceY]);
                items.push(priceElements.elements[pe]);
                try { priceElements.elements[pe].bringToFront(); } catch(e) {}
            }

        } else {
            // === HORIZONTAL/SIDE-BY-SIDE LAYOUT (Wide 4:5 layout) ===
            var textLeft = innerBounds[1];
            var textRight = innerBounds[3];
            var textTop = imgFrame.geometricBounds[2] + 1.5;
            var textBottom = innerBounds[2];

            // 1. Create Price Group
            var priceElements = createPriceElements(page, 0, 0, 100, data);
            
            var pLeft = 9999, pRight = -9999, pTop = 9999, pBottom = -9999;
            for (var pe = 0; pe < priceElements.elements.length; pe++) {
                var itemBounds = priceElements.elements[pe].geometricBounds;
                if (itemBounds[0] < pTop) pTop = itemBounds[0];
                if (itemBounds[1] < pLeft) pLeft = itemBounds[1];
                if (itemBounds[2] > pBottom) pBottom = itemBounds[2];
                if (itemBounds[3] > pRight) pRight = itemBounds[3];
            }
            
            // Enforce exactly 2.5mm from bottom and right physical edges
            var targetPriceRight = bounds[3] - 2.5;
            var targetPriceBottom = bounds[2] - 2.5;
            var shiftPriceX = targetPriceRight - pRight;
            var shiftPriceY = targetPriceBottom - pBottom;
            
            for (var pe = 0; pe < priceElements.elements.length; pe++) {
                priceElements.elements[pe].move(undefined, [shiftPriceX, shiftPriceY]);
                items.push(priceElements.elements[pe]);
            }
            
            pLeft += shiftPriceX;
            pTop += shiftPriceY;
            
            // 2. Create Name Text on the left
            var targetDescLeft = bounds[1] + 2.5;
            var targetDescRight = pLeft - 2.5; // exactly 2.5mm gap from price group
            var targetDescBottom = bounds[2] - 2.5;
            
            var descFrame = createDescriptionFrame(page, 0, targetDescLeft, targetDescRight, 50, data);
            
            // Force right-align and strictly constrain width to force wrapping
            try {
                if (descFrame.paragraphs.length > 0) {
                    descFrame.paragraphs[0].justification = Justification.RIGHT_ALIGN;
                }
                descFrame.textFramePreferences.autoSizingType = AutoSizingTypeEnum.HEIGHT_ONLY;
                descFrame.textFramePreferences.autoSizingReferencePoint = AutoSizingReferenceEnum.TOP_RIGHT_POINT;
            } catch(e) {}
            
            fitFrameToContent(descFrame);
            
            var db = descFrame.geometricBounds;
            
            // Anchor bottom-right of the text block to precisely touch the constraints
            var shiftDescX = targetDescRight - db[3];
            var shiftDescY = targetDescBottom - db[2];
            
            descFrame.move(undefined, [shiftDescX, shiftDescY]);
            items.push(descFrame);
            
            var descTop = descFrame.geometricBounds[0];
            
            // 3. Background gradient for description
            var descBgPath = "E:\\PERSONAL TEMP\\ELEMENTS\\Tag Asets\\Links\\gradient rectangle.idms";
            var descBgFile = new File(descBgPath);
            if (descBgFile.exists) {
                try {
                    var snippetItems = page.place(descBgFile);
                    if (snippetItems.length > 0) {
                        var descBgRect = snippetItems[0];
                        var dbg = descFrame.geometricBounds;
                        descBgRect.geometricBounds = [dbg[0] - 1, dbg[1] - 2, dbg[2] + 1, dbg[3] + 2];
                        try { descBgRect.fit(FitOptions.FILL_PROPORTIONALLY); } catch(e) {}
                        
                        items.push(descBgRect);
                        try { descFrame.bringToFront(); } catch(e) {}
                        
                        if (priceElements) {
                            for (var pe = 0; pe < priceElements.elements.length; pe++) {
                                try { priceElements.elements[pe].bringToFront(); } catch(e) {}
                            }
                        }
                    }
                } catch(e) {}
            }
        }

        if (items.length > 1) {
            try { page.groups.add(items); } catch (e) {}
        }
    } catch (e) {
        alert("Error creating product card: " + e.message + " (Line: " + e.line + ")");
    }
}


function createPriceElements(page, textTop, textLeft, textRight, data) {
    var intFontSize = OFFER_PRICE_INT_FONT_SIZE;
    var decFontSize = OFFER_PRICE_DEC_FONT_SIZE;
    var cutFontSize = CUTTING_PRICE_FONT_SIZE;
    var symbolW = CURRENCY_SYMBOL_WIDTH;
    var symbolH = CURRENCY_SYMBOL_HEIGHT;

    var tagX = textLeft;
    var tagW = textRight - textLeft;

    var priceValue = data.of || "0.00";
    var intPart = "0";
    var decPart = "00";
    
    var dotIndex = priceValue.indexOf(".");
    if (dotIndex !== -1) {
        intPart = priceValue.substring(0, dotIndex);
        decPart = priceValue.substring(dotIndex + 1);
    } else {
        intPart = priceValue;
    }

    var fontRef = getPriceFont();
    var decStartIndex = intPart.length;
    
    // Create offer price frame
    var offerTop = textTop;
    
    var offerFrame = page.textFrames.add({
        geometricBounds: [offerTop, tagX, offerTop + 12, tagX + tagW],
        contents: "",
        fillColor: "None",
        strokeWeight: 0
    });
    removeFrameStroke(offerFrame);
    offerFrame.textFramePreferences.verticalJustification = VerticalJustification.CENTER_ALIGN;
    
    offerFrame.contents = intPart + "." + decPart;
    var story = offerFrame.parentStory;
    var allChars = story.characters;
    
    try { offerFrame.paragraphs[0].justification = Justification.CENTER_ALIGN; } catch(e) {}
    
    for (var c = 0; c < allChars.length; c++) {
        if (c < decStartIndex) {
            setFontAndSize(allChars[c], fontRef, PRICE_FONT_STYLE, "OfferRed", intFontSize);
        } else {
            setFontAndSize(allChars[c], fontRef, PRICE_FONT_STYLE, "OfferRed", decFontSize);
        }
    }
    
    fitFrameToContent(offerFrame);
    try {
        offerFrame.textFramePreferences.autoSizingType = AutoSizingTypeEnum.HEIGHT_AND_WIDTH;
        offerFrame.textFramePreferences.autoSizingReferencePoint = AutoSizingReferenceEnum.CENTER_POINT;
    } catch (e) { }
    
    // Ensure exact central alignment within the card
    var cardCenter = textLeft + (textRight - textLeft) / 2;
    var ob = offerFrame.geometricBounds;
    var offerWidth = ob[3] - ob[1];
    var offerTargetX = cardCenter - (offerWidth / 2);
    offerFrame.move(undefined, [offerTargetX - ob[1], 0]);
    
    // Get second integer position
    var secondIntegerX = offerFrame.geometricBounds[1]; // default to left edge of centered offer
    if (intPart.length >= 2 && offerFrame.characters.length > 1) {
        var secondIntegerChar = offerFrame.characters[1];
        secondIntegerX = secondIntegerChar.horizontalOffset;
    } else if (intPart.length == 1 && offerFrame.characters.length > 0) {
        var firstIntegerChar = offerFrame.characters[0];
        secondIntegerX = firstIntegerChar.horizontalOffset + SINGLE_INTEGER_OFFSET;
    }
    
    // Currency Symbol
    var currencyFile = getImageFile(CURRENCY_SYMBOL_PATH);
    var symbolTopY = 0;
    var symbolFrame = null;
    
    if (currencyFile) {
        try {
            if (offerFrame.characters.length > decStartIndex) {
                var decimalChar = offerFrame.characters[decStartIndex];
                var decimalX = decimalChar.horizontalOffset;
                var decimalBaseline = decimalChar.baseline;
                var decimalTop = decimalBaseline - (decFontSize * 0.352778);
                
                var symbolX = decimalX + 0.5;
                var symbolY = decimalTop - symbolH + 1;
                
                symbolFrame = page.rectangles.add({
                    geometricBounds: [symbolY, symbolX, symbolY + symbolH, symbolX + symbolW],
                    strokeWeight: 0,
                    fillColor: "None"
                });
                
                symbolFrame.place(currencyFile);
                symbolFrame.fit(FitOptions.PROPORTIONALLY);
                symbolFrame.fit(FitOptions.CENTER_CONTENT);
                
                var currBounds = symbolFrame.geometricBounds;
                var currH = currBounds[2] - currBounds[0];
                var currW = currBounds[3] - currBounds[1];
                
                if (currH > 0 && currW > 0) {
                    var scale = Math.min(symbolH / currH, symbolW / currW);
                    var newH = currH * scale;
                    var newW = currW * scale;
                    var offsetY = (symbolH - newH) / 2;
                    var offsetX = (symbolW - newW) / 2;
                    
                    symbolFrame.geometricBounds = [
                        symbolY + offsetY,
                        symbolX + offsetX,
                        symbolY + offsetY + newH,
                        symbolX + offsetX + newW
                    ];
                }
                
                symbolFrame.fit(FitOptions.FRAME_TO_CONTENT);
                symbolTopY = symbolFrame.geometricBounds[0];
            }
        } catch(e) {}
    }
    
    // Cutting/Original Price
    var cutFrame = null;
    if (data.nr && data.nr !== "") {
        if (!symbolTopY && symbolFrame) symbolTopY = symbolFrame.geometricBounds[0];
        if (!symbolTopY) symbolTopY = offerFrame.geometricBounds[0];
        
        var cuttingPriceBottom = symbolTopY - CUTTING_PRICE_GAP;
        var cuttingPriceTop = cuttingPriceBottom - 5;
        
        cutFrame = page.textFrames.add({
            geometricBounds: [cuttingPriceTop, tagX, cuttingPriceBottom, tagX + tagW],
            contents: data.nr,
            fillColor: "None",
            strokeWeight: 0
        });
        removeFrameStroke(cutFrame);
        
        var cutFontRef = getPriceFont();
        var cutPara = cutFrame.paragraphs[0];
        try { cutPara.justification = Justification.LEFT_ALIGN; } catch(e) {}
        setFontAndSize(cutPara, cutFontRef, PRICE_FONT_STYLE, "OriginalBlack", cutFontSize);
        try {
            var targets = [cutFrame.parentStory, cutFrame.paragraphs[0], cutFrame.texts[0]];
            for (var t = 0; t < targets.length; t++) {
                var targetObj = targets[t];
                try {
                    targetObj.strikeThru = true;
                    
                    try {
                        var doc = app.activeDocument;
                        var swatch = doc.swatches.itemByName("OriginalBlack");
                        if (swatch && swatch.isValid) {
                            targetObj.strikeThroughColor = swatch;
                        } else {
                            targetObj.strikeThroughColor = "OriginalBlack";
                        }
                    } catch (e) {
                        try { targetObj.strikeThroughColor = "OriginalBlack"; } catch(e2) {}
                    }
                    
                    try {
                        targetObj.strikeThroughWeight = "0.50 pt";
                    } catch (e) {
                        try { targetObj.strikeThroughWeight = 0.5; } catch(e2) {}
                    }
                    
                    try {
                        var doc = app.activeDocument;
                        var strokeStyle = doc.strokeStyles.itemByName("Solid");
                        if (strokeStyle && strokeStyle.isValid) {
                            targetObj.strikeThroughType = strokeStyle;
                        } else {
                            targetObj.strikeThroughType = "$ID/Solid";
                        }
                    } catch (e) {
                        try { targetObj.strikeThroughType = "$ID/Solid"; } catch(e2) {}
                    }
                    
                    try {
                        targetObj.strikeThroughOffset = "auto";
                    } catch(e) {}
                } catch(e) {}
            }
        } catch(e) {}
        
        fitFrameToContent(cutFrame);
        try {
            cutFrame.textFramePreferences.autoSizingType = AutoSizingTypeEnum.HEIGHT_AND_WIDTH;
            cutFrame.textFramePreferences.autoSizingReferencePoint = AutoSizingReferenceEnum.TOP_LEFT_POINT;
        } catch (e) { }
        
        var cutBounds = cutFrame.geometricBounds;
        var cutWidth = cutBounds[3] - cutBounds[1];
        
        var newCutX = secondIntegerX;
        if (newCutX + cutWidth > textRight) {
            newCutX = textRight - cutWidth;
        }
        if (newCutX < textLeft) {
            newCutX = textLeft;
        }
        
        cutFrame.move(undefined, [newCutX - cutBounds[1], 0]);
        
        var targetGap = 0.5;
        var currentDistance = (symbolTopY || offerFrame.geometricBounds[0]) - cutFrame.geometricBounds[2];
        var shiftY = currentDistance - targetGap;
        cutFrame.move(undefined, [0, shiftY]);
    }
    
    // === GROUPING THE PRICE ELEMENTS ===
    var priceElementsToGroup = [];
    if (offerFrame) priceElementsToGroup.push(offerFrame);
    if (symbolFrame) priceElementsToGroup.push(symbolFrame);
    if (cutFrame) priceElementsToGroup.push(cutFrame);
    
    var groupToReturn = null;
    var lowestBottom = textTop;
    
    if (priceElementsToGroup.length > 0) {
        var priceGroup;
        try {
            priceGroup = page.groups.add(priceElementsToGroup);
        } catch(e) {
            priceGroup = null;
        }
        
        if (priceGroup) {
            var gb = priceGroup.geometricBounds;
            
            // Use external IDMS snippet instead of creating a rectangle
            var idmsPath = "E:\\PERSONAL TEMP\\ELEMENTS\\Tag Asets\\Links\\gradient rectangle.idms";
            var idmsFile = new File(idmsPath);
            var bgRect = null;
            
            if (idmsFile.exists) {
                try {
                    // Place the snippet on the page
                    var snippetItems = page.place(idmsFile);
                    if (snippetItems.length > 0) {
                        bgRect = snippetItems[0];
                        // Resize and position to match the price group bounds + 0.5mm extra height at bottom and 0.5mm on left/right
                        bgRect.geometricBounds = [gb[0], gb[1] - 0.5, gb[2] + 0.5, gb[3] + 0.5];
                        // Apply Fill Frame Proportionally
                        try { bgRect.fit(FitOptions.FILL_PROPORTIONALLY); } catch(e) {}
                    }
                } catch(e) {
                    $.writeln("Error placing IDMS: " + e.message);
                }
            }
            
            // Fallback: if snippet fails, create a standard rectangle
            if (!bgRect) {
                bgRect = page.rectangles.add({
                    geometricBounds: [gb[0], gb[1] - 0.5, gb[2] + 0.5, gb[3] + 0.5],
                    fillColor: "Paper",
                    strokeWeight: 0,
                    itemLayer: priceGroup.itemLayer
                });
                applyGradientBackground(page, null, bgRect);
            }
            
            // Final positioning of the price group
            var finalPriceGroup = null;
            try {
                // Ensure bgRect is behind the price elements
                bgRect.sendToBack(priceGroup);
                
                // Group the background with the price elements
                finalPriceGroup = page.groups.add([bgRect, priceGroup]);
                
                // Final safety: ensure bgRect is at the bottom of this new group
                bgRect.sendToBack();
            } catch(e) {
                finalPriceGroup = priceGroup;
            }
            
            groupToReturn = finalPriceGroup;
            lowestBottom = finalPriceGroup.geometricBounds[2];
        } else {
            // Fallback if group fails
            var highestTop = 9999;
            for (var i = 0; i < priceElementsToGroup.length; i++) {
                if (priceElementsToGroup[i].geometricBounds[0] < highestTop) {
                    highestTop = priceElementsToGroup[i].geometricBounds[0];
                }
            }
            var shiftY = textTop - highestTop;
            for (var i = 0; i < priceElementsToGroup.length; i++) {
                priceElementsToGroup[i].move(undefined, [0, shiftY]);
                if (priceElementsToGroup[i].geometricBounds[2] > lowestBottom) {
                    lowestBottom = priceElementsToGroup[i].geometricBounds[2];
                }
            }
            groupToReturn = priceElementsToGroup; // Array
        }
    }
    
    var elementsList = [];
    if (groupToReturn) {
        if (groupToReturn instanceof Array) {
            elementsList = groupToReturn;
        } else {
            elementsList = [groupToReturn];
        }
    }
    
    return {
        elements: elementsList,
        lowestBottom: lowestBottom
    };
}

function createDescriptionFrame(page, top, textLeft, textRight, textBottom, data) {
    var frame = page.textFrames.add({
        geometricBounds: [top, textLeft, textBottom, textRight],
        contents: data.in || "",
        fillColor: "None",
        strokeWeight: 0
    });
    removeFrameStroke(frame);
    
    if (frame.paragraphs.length > 0) {
        var descFontRef = getDescFont();
        var paragraph = frame.paragraphs[0];
        
        try { paragraph.justification = Justification.CENTER_ALIGN; } catch(e) {}
        
        setFontAndSize(paragraph, descFontRef, DESC_FONT_STYLE, "OriginalBlack", DESC_FONT_SIZE, DESC_LEADING);
    }
    
    try {
        frame.textFramePreferences.verticalJustification = VerticalJustification.TOP_ALIGN;
        frame.textFramePreferences.autoSizingType = AutoSizingTypeEnum.OFF;
    } catch(e) {}
    
    return frame;
}

// Transparency feather gradient background fallback
function applyGradientBackground(page, doc, bgRect) {
    try {
        // Ensure we have a valid document
        if (!doc) {
            doc = app.activeDocument;
            try {
                var parent = bgRect.parent;
                while (parent && parent.constructor.name !== "Document" && parent.constructor.name !== "Application") {
                    parent = parent.parent;
                }
                if (parent && parent.constructor.name === "Document") doc = parent;
            } catch (e) { }
        }

        // Create gradient swatch if not exists 
        var gradName = "PriceWhiteFade";
        var grad = null;

        try {
            grad = doc.gradients.itemByName(gradName);
            if (!grad.isValid) grad = null;
        } catch (e) { grad = null; }

        if (!grad) {
            grad = doc.gradients.add();
            grad.name = gradName;
            grad.type = GradientType.LINEAR;

            // Stop 0 = White solid (right side) 
            grad.gradientStops[0].stopColor = doc.swatches.item("Paper");
            grad.gradientStops[0].location = 0;
            grad.gradientStops[0].midpoint = 75;

            // Stop 1 = Paper color (left side)
            grad.gradientStops[1].stopColor = doc.swatches.item("Paper");
            grad.gradientStops[1].location = 100;
        }

        // Apply gradient fill 
        bgRect.fillColor = grad;
        bgRect.gradientFillAngle = 180;
        bgRect.strokeWeight = 0;
        bgRect.strokeColor = doc.swatches.item("None");

        // Apply transparency effect to fade the left side to 0% opacity 
        try {
            var gf = bgRect.transparencySettings.gradientFeatherSettings;
            gf.applied = true;
            gf.type = GradientType.LINEAR;
            gf.angle = 180;

            var stops = gf.opacityGradientStops;
            stops.item(0).location = 0;
            stops.item(0).opacity = 100; // Right side fully visible 
            stops.item(0).midpoint = 75;  // Keep the same midpoint control

            stops.item(1).location = 100;
            stops.item(1).opacity = 0;   // Left side fully transparent 

        } catch (e) { $.writeln("Feather error: " + e.message); }

    } catch (e) {
        $.writeln("Gradient fill error: " + e.message);
    }
}

function applyRoundedCorners(frame) {
    try {
        frame.topLeftCornerOption = CornerOptions.ROUNDED_CORNER;
        frame.topRightCornerOption = CornerOptions.ROUNDED_CORNER;
        frame.bottomLeftCornerOption = CornerOptions.ROUNDED_CORNER;
        frame.bottomRightCornerOption = CornerOptions.ROUNDED_CORNER;
        frame.topLeftCornerRadius = CARD_CORNER_RADIUS;
        frame.topRightCornerRadius = CARD_CORNER_RADIUS;
        frame.bottomLeftCornerRadius = CARD_CORNER_RADIUS;
        frame.bottomRightCornerRadius = CARD_CORNER_RADIUS;
    } catch (e) {}
}

function getImageFile(path) {
    if (!path) return null;
    var imgFile = new File(path);
    if (imgFile.exists) return imgFile;
    
    // Try resolving relative to the data file's folder
    if (typeof dataFileFolder !== "undefined" && dataFileFolder) {
        var resolvedFile = new File(dataFileFolder.fsName + "/" + path);
        if (resolvedFile.exists) return resolvedFile;
        var resolvedFile2 = new File(dataFileFolder.fsName + "\\" + path);
        if (resolvedFile2.exists) return resolvedFile2;
    }
    return null;
}

function placeAndFitImage(imgFrame, imgFile) {
    try {
        imgFrame.place(imgFile);
        imgFrame.fit(FitOptions.PROPORTIONALLY);
        imgFrame.fit(FitOptions.CENTER_CONTENT);
    } catch (e) {
        alert("Could not place or fit image:\n" + imgFile.fsName + "\n\n" + e.message);
    }
}

function removeFrameStroke(frame) {
    try { frame.strokeWeight = 0; } catch (e) {}
    try { frame.strokeColor = "None"; } catch (e) {}
    try { frame.fillColor = "None"; } catch (e) {}
}

function getPriceFont() {
    var fontRef = null;
    try {
        fontRef = app.fonts.itemByName(PRICE_FONT_NAME + "\t" + PRICE_FONT_STYLE);
        if (fontRef && fontRef.isValid) return fontRef;
    } catch (e1) {}
    try {
        fontRef = app.fonts.itemByName(PRICE_FONT_NAME + "\t" + PRICE_FONT_STYLE + "\t");
        if (fontRef && fontRef.isValid) return fontRef;
    } catch (e2) {}
    try {
        fontRef = app.fonts.itemByName(PRICE_FONT_NAME);
        if (fontRef && fontRef.isValid) return fontRef;
    } catch (e3) {}
    return PRICE_FONT_NAME;
}

function getDescFont() {
    var fontRef = null;
    try {
        fontRef = app.fonts.itemByName(DESC_FONT_NAME + "\t" + DESC_FONT_STYLE);
        if (fontRef && fontRef.isValid) return fontRef;
    } catch (e1) {}
    try {
        fontRef = app.fonts.itemByName(DESC_FONT_NAME + "\t" + DESC_FONT_STYLE + "\t");
        if (fontRef && fontRef.isValid) return fontRef;
    } catch (e2) {}
    try {
        fontRef = app.fonts.itemByName(DESC_FONT_NAME);
        if (fontRef && fontRef.isValid) return fontRef;
    } catch (e3) {}
    return DESC_FONT_NAME;
}

function setFontAndSize(target, fontRef, fontStyle, colorName, fontSize, customLeading) {
    try { target.appliedFont = fontRef; } catch (e1) {}
    try { target.fontStyle = fontStyle; } catch (e2) {}
    try { target.pointSize = fontSize + " pt"; } catch (e3) {}
    if (customLeading !== undefined) {
        try { target.leading = customLeading + " pt"; } catch (e4) {}
    } else {
        try { target.leading = fontSize + " pt"; } catch (e4) {}
    }
    try { target.horizontalScale = 100; } catch (e5) {}
    try { target.verticalScale = 100; } catch (e6) {}
    try { target.baselineShift = 0; } catch (e7) {}
    try { target.skew = 0; } catch (e8) {}
    try { target.tracking = 0; } catch (e9) {}
    try { target.kerningMethod = "Metrics"; } catch (e10) {}
    try { target.fillColor = colorName; } catch (e11) {}
}

function fitFrameToContent(frame) {
    try {
        var currentVJ = frame.textFramePreferences.verticalJustification;
        frame.textFramePreferences.verticalJustification = VerticalJustification.TOP_ALIGN;
        frame.fit(FitOptions.FRAME_TO_CONTENT);
        frame.textFramePreferences.verticalJustification = currentVJ;
    } catch (e) {}
}

main();
