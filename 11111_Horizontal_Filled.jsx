// Supermarket Promotional Flyer Generator ExtendScript for Adobe InDesign
// Version: 5.2 - Cutting price positioned 1mm above AED currency symbol
// Fixed: Vertical layout text wrapping with right alignment, cutting price aligned to second integer

#target "InDesign"

/**
 * CONFIGURATION CONSTANTS
 */
var SCRIPT_NAME = "Supermarket Flyer Generator";

// Document Setup
var PAGE_WIDTH; 
var PAGE_HEIGHT; 
var MARGIN_TOP = 15; // mm
var MARGIN_BOTTOM = 15; // mm
var MARGIN_LEFT = 15; // mm
var MARGIN_RIGHT = 15; // mm
var COLUMN_COUNT;
var ROW_COUNT;
var GUTTER_HORIZONTAL = 0.8; // mm between columns
var GUTTER_VERTICAL = 0.8; // mm between rows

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
    var dialog = new Window("dialog", "Supermarket Flyer Generator");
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

        // Get page dimensions and margins from the active document
        PAGE_WIDTH = doc.documentPreferences.pageWidth;
        PAGE_HEIGHT = doc.documentPreferences.pageHeight;
        
        var marginPrefs = page.marginPreferences;
        MARGIN_TOP = marginPrefs.top;
        MARGIN_BOTTOM = marginPrefs.bottom;
        MARGIN_LEFT = marginPrefs.left;
        MARGIN_RIGHT = marginPrefs.right;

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
        setupEnvironment(doc);

        generateFlyer(doc, productData);
        alert("Success! " + productData.length + " products have been processed and fit perfectly into a " + COLUMN_COUNT + "x" + ROW_COUNT + " grid.");
    } catch (err) {
        alert("An error occurred: " + err.message + " (Line: " + err.line + ")");
    }
}

/**
 * HELPER FUNCTIONS
 */

function adjustMarginsForExistingItems(page) {
    var currentMaxHeaderBottom = MARGIN_TOP;
    var currentMinFooterTop = PAGE_HEIGHT - MARGIN_BOTTOM;
    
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
                    }
                }
                
                // Check for Footer (bottom third)
                if (y2 > PAGE_HEIGHT * 0.66 && y1 > PAGE_HEIGHT / 2) {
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
    if (currentMaxHeaderBottom > MARGIN_TOP) {
        MARGIN_TOP = currentMaxHeaderBottom + 0.5;
    }
    if (PAGE_HEIGHT - currentMinFooterTop > MARGIN_BOTTOM) {
        MARGIN_BOTTOM = PAGE_HEIGHT - currentMinFooterTop + 0.5;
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

function calculateGrid(productCount) {
    var bestCols = 1;
    var bestRows = productCount;
    var maxArea = 0;
    
    // Evaluate grids from 1 column up to the total product count
    for (var cols = 1; cols <= productCount; cols++) {
        var rows = Math.ceil(productCount / cols);
        
        var availableW = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT - (cols - 1) * GUTTER_HORIZONTAL;
        var availableH = PAGE_HEIGHT - MARGIN_TOP - MARGIN_BOTTOM - (rows - 1) * GUTTER_VERTICAL;
        
        if (availableW <= 0 || availableH <= 0) continue;
        
        var cardW = availableW / cols;
        var cardH = availableH / rows;
        var area = cardW * cardH;
        
        var ratio = cardH / cardW;
        // Prefer sensible product card aspect ratios (e.g. 0.8 to 2.5)
        if (ratio >= 0.7 && ratio <= 3.0) {
            if (area > maxArea) {
                maxArea = area;
                bestCols = cols;
                bestRows = rows;
            }
        }
    }
    
    // Fallback if no reasonable ratio matches
    if (maxArea === 0) {
        bestCols = Math.ceil(Math.sqrt(productCount * (PAGE_WIDTH / PAGE_HEIGHT)));
        if (bestCols < 1) bestCols = 1;
        bestRows = Math.ceil(productCount / bestCols);
    }
    
    COLUMN_COUNT = bestCols;
    ROW_COUNT = bestRows;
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
    var cardHeight = (PAGE_HEIGHT - MARGIN_TOP - MARGIN_BOTTOM - (ROW_COUNT - 1) * GUTTER_VERTICAL) / ROW_COUNT;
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
        var productsInThisRow = rowCounts[currentRow];
        var rowCardWidth = (PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT - (productsInThisRow - 1) * GUTTER_HORIZONTAL) / productsInThisRow;

        var x = MARGIN_LEFT + currentCol * (rowCardWidth + GUTTER_HORIZONTAL);
        var y = MARGIN_TOP + currentRow * (cardHeight + GUTTER_VERTICAL);

        createProductCard(page, [y, x, y + cardHeight, x + rowCardWidth], productData[i], rowCardWidth, cardHeight);

        currentCol++;
        if (currentCol >= productsInThisRow) {
            currentCol = 0;
            currentRow++;
        }
    }
}

function createProductCard(page, bounds, data, cardWidth, cardHeight) {
    var items = [];

    try {
        if (GLOBAL_STROKE_MODE === "With Stroke") {
            var strokeW = "0.5pt";
            var strokeC = "DottedStrokeColor";
            
            var bg = page.rectangles.add({
                geometricBounds: bounds,
                fillColor: "CardWhite",
                strokeWeight: strokeW,
                strokeColor: strokeC
            });
            
            try { bg.strokeType = "Dashed (3 and 2)"; } catch (e) {
                try { bg.strokeType = "Dashed"; } catch (e2) {}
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

        var imgBounds = bounds; // Horizontal layout: Image fills the entire card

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

        // Set text area bounds (Horizontal layout: Text area BELOW image)
        var textLeft = innerBounds[1];
        var textRight = innerBounds[3];
        var textTop = imgFrame.geometricBounds[2] + 1.5;
        var textBottom = innerBounds[2];

        // Create price and description elements
        // Horizontal layout: Side-by-side text and price at the bottom
        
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
        var useStackedDescription = (targetDescRight - targetDescLeft) < 18;

        // Narrow cards cannot support readable text beside the price. Give the
        // description the full card width above the price instead.
        if (useStackedDescription) {
            targetDescRight = bounds[3] - 2.5;
            targetDescBottom = pTop - 1.0;
        }

        var maxDescHeight = Math.max(8, cardHeight * (useStackedDescription ? 0.30 : 0.26));
        var descFrame = createDescriptionFrame(page, 0, targetDescLeft, targetDescRight, maxDescHeight, data);
        
        // Preserve the intended alignment while keeping the frame width fixed.
        try {
            if (descFrame.paragraphs.length > 0) {
                descFrame.paragraphs[0].justification = useStackedDescription
                    ? Justification.CENTER_ALIGN
                    : Justification.RIGHT_ALIGN;
            }
            descFrame.textFramePreferences.autoSizingType = AutoSizingTypeEnum.HEIGHT_ONLY;
            descFrame.textFramePreferences.autoSizingReferencePoint = AutoSizingReferenceEnum.TOP_RIGHT_POINT;
        } catch(e) {}
        
        shrinkDescriptionToFit(descFrame, 5.5, maxDescHeight);
        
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
                    // Cover the full product name text with 1mm extra vertical and 2mm extra horizontal
                    var dbg = descFrame.geometricBounds;
                    descBgRect.geometricBounds = [dbg[0] - 1, dbg[1] - 2, dbg[2] + 1, dbg[3] + 2];
                    try { descBgRect.fit(FitOptions.FILL_PROPORTIONALLY); } catch(e) {}
                    
                    items.push(descBgRect);
                    // Ensure descFrame is above the new background
                    try { descFrame.bringToFront(); } catch(e) {}
                    
                    // If price group needs to be on top of the image too
                    if (priceElements) {
                        for (var pe = 0; pe < priceElements.elements.length; pe++) {
                            try { priceElements.elements[pe].bringToFront(); } catch(e) {}
                        }
                    }
                }
            } catch(e) {}
        }

        if (items.length > 1) {
            try { page.groups.add(items); } catch (e) {}
        }
    } catch (e) {
        alert("Error creating product card: " + e.message + " (Line: " + e.line + ")");
    }
}

// Function for horizontal layout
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
            var targets = [cutFrame.parentStory, cutFrame.paragraphs[0]];
            for (var t = 0; t < targets.length; t++) {
                var targetObj = targets[t];
                try {
                    targetObj.strikeThru = true;
                    try {
                        var activeDoc = app.activeDocument;
                        var swatch = activeDoc.swatches.itemByName("OriginalBlack");
                        if (swatch && swatch.isValid) {
                            targetObj.strikeThroughColor = swatch;
                        } else {
                            targetObj.strikeThroughColor = "OriginalBlack";
                        }
                    } catch (e) {
                        try { targetObj.strikeThroughColor = "OriginalBlack"; } catch(e2) {}
                    }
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
            // Position the group so its top is exactly textTop (imgBottom + 1.5mm)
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
        contents: String(data.in || "").replace(/\s+/g, " "),
        fillColor: "None",
        strokeWeight: 0
    });
    removeFrameStroke(frame);
    
    if (frame.paragraphs.length > 0) {
        var descFontRef = getDescFont();
        var paragraph = frame.paragraphs[0];
        
        try { paragraph.justification = Justification.CENTER_ALIGN; } catch(e) {}
        try { paragraph.hyphenation = false; } catch(e2) {}
        try { paragraph.composer = "$ID/Adobe Paragraph Composer"; } catch(e3) {}
        
        setFontAndSize(paragraph, descFontRef, DESC_FONT_STYLE, "OriginalBlack", DESC_FONT_SIZE, DESC_LEADING);
    }
    
    try {
        frame.textFramePreferences.verticalJustification = VerticalJustification.TOP_ALIGN;
        frame.textFramePreferences.autoSizingType = AutoSizingTypeEnum.OFF;
        frame.textFramePreferences.noWrap = false;
        frame.textFramePreferences.insetSpacing = [0, 0, 0, 0];
        try { frame.textFramePreferences.firstBaselineOffset = FirstBaseline.ASCENT_OFFSET; } catch(e2) {}
    } catch(e) {}
    
    return frame;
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

/** Shrinks description typography only when its fixed-width frame grows too tall. */
function shrinkDescriptionToFit(frame, minFontSize, maxHeight) {
    var attempts = 0;
    var horizontalScale = 100;

    while (attempts < 40) {
        try { frame.parentStory.recompose(); } catch (composeErr) {}

        var bounds = frame.geometricBounds;
        var currentHeight = bounds[2] - bounds[0];
        var overflows = false;
        try { overflows = frame.overflows; } catch (overflowErr) {}
        if (!overflows && currentHeight <= maxHeight + 0.05) break;

        var text;
        try { text = frame.parentStory.texts[0]; } catch (textErr) { break; }
        var currentSize = 0;
        try { currentSize = parseFloat(text.pointSize); } catch (sizeErr) {}

        if (currentSize > minFontSize) {
            var nextSize = Math.max(minFontSize, currentSize - 0.25);
            try { text.pointSize = nextSize + " pt"; } catch (pointErr) {}
            try { text.leading = Math.max(minFontSize, nextSize * 0.95) + " pt"; } catch (leadingErr) {}
        } else if (horizontalScale > 82) {
            horizontalScale -= 2;
            try { text.horizontalScale = horizontalScale; } catch (scaleErr) {}
        } else {
            break;
        }

        attempts++;
    }

    try { frame.parentStory.recompose(); } catch (finalComposeErr) {}
}

main();
