// Supermarket Promotional Flyer Generator ExtendScript for Adobe InDesign
// Version: 5.3 - Robust gradient feather implementation with state management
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

// Central asset settings
var ASSET_PATHS = {
    currencySymbol: CURRENCY_SYMBOL_PATH,
    gradientSnippet: "E:\\PERSONAL TEMP\\ELEMENTS\\Tag Asets\\Links\\gradient rectangle.idms",
    shopOpens: "E:\\PERSONAL TEMP\\ELEMENTS\\Tag Asets\\Links\\Shope Opens.psd",
    logos: {
        alQuoz: "E:\\PERSONAL TEMP\\ELEMENTS\\Al Madina.png",
        mangoMarket6: "E:\\PERSONAL TEMP\\ELEMENTS\\Mango.png",
        bazaarTownMall: "E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\Bazzaar.ai"
    },
    bazaar: {
        logo: "E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\Bazzaar.ai",
        badge1To10: "E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\new\\1 to 10.ai",
        frontFooter: "E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\new\\Front Page Footer.ai",
        innerFooter: "E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\new\\Inner Footer.ai",
        innerHeader: "E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\new\\Inner Footer Header.ai"
    },
    footers: {
        alQuozFront: "E:\\PERSONAL TEMP\\ELEMENTS\\Al Quoz Footers\\Front Page Footer-01.png",
        alQuozInnerFolder: "E:\\PERSONAL TEMP\\ELEMENTS\\Al Quoz Footers\\Inner Page\\",
        alQuozFirstTop: "E:\\PERSONAL TEMP\\ELEMENTS\\Al Quoz Footers\\Inner Page\\Front page footer 1.ai",
        alQuozFirstFooter: "E:\\PERSONAL TEMP\\ELEMENTS\\Al Quoz Footers\\Inner Page\\Front page footer.ai",
        mangoFront: "E:\\PERSONAL TEMP\\ELEMENTS\\Mango Market 6 Footer\\cover footer-01.jpeg",
        mangoInnerFolder: "E:\\PERSONAL TEMP\\ELEMENTS\\Mango Market 6 Footer\\Inner Footer\\",
        mangoFirstTop: "E:\\PERSONAL TEMP\\ELEMENTS\\Mango Market 6 Footer\\Inner Footer\\Inner Footer 1.ai",
        mangoFirstFooter: "E:\\PERSONAL TEMP\\ELEMENTS\\Mango Market 6 Footer\\Inner Footer\\Inner Footer 2.ai"
    },
    tags: [
        "E:\\PERSONAL TEMP\\ELEMENTS\\Tag Asets\\Links\\KILLER PRICE 01.png",
        "E:\\PERSONAL TEMP\\ELEMENTS\\Tag Asets\\Links\\BEST PRICE.png",
        "E:\\PERSONAL TEMP\\ELEMENTS\\Tag Asets\\Links\\HOT DEAL.png",
        "E:\\PERSONAL TEMP\\ELEMENTS\\Tag Asets\\Links\\Hote Price.png",
        "E:\\PERSONAL TEMP\\ELEMENTS\\Tag Asets\\Links\\Maddyy-01.png",
        "E:\\PERSONAL TEMP\\ELEMENTS\\Tag Asets\\Links\\Special Price.png",
        "E:\\PERSONAL TEMP\\ELEMENTS\\Tag Asets\\Links\\Wow 02.png",
        "E:\\PERSONAL TEMP\\ELEMENTS\\Tag Asets\\Links\\Wow Tag.png",
        "E:\\PERSONAL TEMP\\ELEMENTS\\Tag Asets\\Links\\Wow.png",
        "E:\\PERSONAL TEMP\\ELEMENTS\\Tag Asets\\Links\\Snippet_31FE3E9B6.idms"
    ]
};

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
var DESCRIPTION_BOX_GAP = 2.35; // mm from description text frame to product box line
var PRICE_DESCRIPTION_GAP = 2.50; // mm from price tag bottom to description top
var COMPACT_CARD_ASPECT_RATIO = 2 / 3; // Width:height = 2:3 portrait

// Optional light page backgrounds. Template Default preserves existing behavior.
var PAGE_BACKGROUND_COLORS = [
    { name: "Warm Cream", rgb: [255, 249, 244] },
    { name: "Soft Ivory", rgb: [255, 253, 242] },
    { name: "White", rgb: [255, 255, 255] },
    { name: "Blush Mist", rgb: [255, 243, 244] },
    { name: "Rose Mist", rgb: [255, 239, 242] },
    { name: "Soft Peach", rgb: [255, 244, 235] },
    { name: "Light Apricot", rgb: [255, 241, 224] },
    { name: "Lemon Mist", rgb: [255, 252, 225] },
    { name: "Buttercream", rgb: [255, 248, 214] },
    { name: "Mint Mist", rgb: [239, 250, 243] },
    { name: "Soft Sage", rgb: [241, 247, 235] },
    { name: "Pistachio Mist", rgb: [244, 249, 225] },
    { name: "Pale Aqua", rgb: [235, 249, 248] },
    { name: "Ice Blue", rgb: [238, 248, 255] },
    { name: "Soft Sky", rgb: [235, 244, 255] },
    { name: "Powder Blue", rgb: [240, 244, 252] },
    { name: "Lavender Mist", rgb: [247, 241, 255] },
    { name: "Soft Lilac", rgb: [244, 238, 250] },
    { name: "Mauve Mist", rgb: [250, 240, 247] },
    { name: "Silver Mist", rgb: [246, 247, 249] },
    { name: "Cool Gray", rgb: [242, 245, 247] },
    { name: "Warm Gray", rgb: [248, 246, 243] },
    { name: "Light Almond", rgb: [250, 244, 235] },
    { name: "Soft Oat", rgb: [248, 246, 232] },
    { name: "Vanilla Mist", rgb: [255, 250, 235] },
    { name: "Champagne Mist", rgb: [252, 246, 230] },
    { name: "Coral Mist", rgb: [255, 239, 235] },
    { name: "Terracotta Mist", rgb: [250, 240, 233] },
    { name: "Green Mist", rgb: [238, 248, 239] },
    { name: "Teal Mist", rgb: [234, 247, 245] },
    { name: "Blue Mist", rgb: [239, 246, 252] },
    { name: "Purple Mist", rgb: [246, 241, 250] }
];

/**
 * MAIN EXECUTION BLOCK
 */

var globalProductData = [];
var globalProductIndex = 0;
var highlightProducts = [];
var dataFileFolder = null;
var warningMessages = [];
var imageOrientationCache = {};
var imageAspectCache = {};
var trimmedImageCache = {};
var photoshopTrimUnavailable = false;
var trimWarningShown = false;
var editorialPlacementStats = null;

function main() {
    var originalMeasurementUnit = null;
    var originalShowFrameEdges = null;
    try {
        warningMessages = [];
        imageOrientationCache = {};
        imageAspectCache = {};
        trimmedImageCache = {};
        photoshopTrimUnavailable = false;
        trimWarningShown = false;
        editorialPlacementStats = null;

        try { originalMeasurementUnit = app.scriptPreferences.measurementUnit; } catch (prefErr1) { }
        try { originalShowFrameEdges = app.viewPreferences.showFrameEdges; } catch (prefErr2) { }

        // Set measurement units to millimeters at the very beginning
        try { app.scriptPreferences.measurementUnit = MeasurementUnits.MILLIMETERS; } catch (e) { }
        
        // Hide Frame Edges (equivalent to Ctrl+H)
        try { app.viewPreferences.showFrameEdges = false; } catch (viewErr) { }

        var currencyFile = new File(ASSET_PATHS.currencySymbol);
        if (!currencyFile.exists) {
            alert("Currency symbol file not found at:\n" + ASSET_PATHS.currencySymbol);
            return;
        }

        var config = showMegaDialog();
        if (!config) return;
        if (config.templateType === "Hero Template (4 Cards + Auto-Fit)") {
            config.heroAutoFitLowerCardShape = "Non-Curved";
        }

        var dataFile = File.openDialog("Select the product data file (.txt or .csv)", "Data files:*.txt;*.csv;All files:*.*");
        if (!dataFile) return;

        globalProductData = parseDataFile(dataFile);
        if (globalProductData.length == 0) {
            alert("The selected file contains no valid product data.");
            return;
        }

        globalProductIndex = 0;

        applyConfig(config.pageSize);
        preflightAssets(config);
        validateProductData(globalProductData);

        // Execute the appropriate generation logic
        if (config.templateType === "Premium Magazine Template" || config.templateType === "Premium Magazine Categories Only Template" || config.templateType === "Compact Premium Highlight Template" || config.templateType === "4 Hero + Category Magazine Template" || config.templateType === "Electronics Magazine Template" || config.templateType === "Editorial Modular Template") {
            var requiredHighlightCount = 5;
            if (config.templateType === "Premium Magazine Categories Only Template") requiredHighlightCount = 0;
            if (config.templateType === "4 Hero + Category Magazine Template" || config.templateType === "Electronics Magazine Template" || config.templateType === "Editorial Modular Template") requiredHighlightCount = 4;
            if (config.templateType === "Premium Magazine Template") {
                requiredHighlightCount = selectPremiumMagazineHighlightCount();
                if (requiredHighlightCount === null) return;
            }

            highlightProducts = [];
            if (requiredHighlightCount > 0) {
                if (config.templateType === "Editorial Modular Template") {
                    highlightProducts = selectEditorialHighlightProducts(globalProductData, requiredHighlightCount);
                } else {
                    highlightProducts = selectHighlightedProducts(globalProductData, requiredHighlightCount, config.templateType);
                }
                if (!highlightProducts) return;
            }

            var premiumHighlights = [];
            var premiumRemaining = [];
            for (var h = 0; h < highlightProducts.length; h++) {
                premiumHighlights.push(globalProductData[highlightProducts[h]]);
            }
            for (var p = 0; p < globalProductData.length; p++) {
                var isHighlighted = false;
                for (var selectedIndex = 0; selectedIndex < highlightProducts.length; selectedIndex++) {
                    if (p === highlightProducts[selectedIndex]) {
                        isHighlighted = true;
                        break;
                    }
                }
                if (!isHighlighted) premiumRemaining.push(globalProductData[p]);
            }

            if (config.templateType === "Premium Magazine Template" || config.templateType === "Premium Magazine Categories Only Template") {
                var magazineCategories = selectPremiumMagazineCategories(premiumRemaining);
                if (!magazineCategories) return;
                createPremiumMagazineLayout(config, premiumHighlights, premiumRemaining, magazineCategories);
            } else if (config.templateType === "4 Hero + Category Magazine Template") {
                var railCategories = selectPremiumMagazineCategories(premiumRemaining);
                if (!railCategories) return;
                createHeroCategoryMagazineLayout(config, premiumHighlights, railCategories);
            } else if (config.templateType === "Electronics Magazine Template") {
                var electronicsCategories = selectPremiumMagazineCategories(premiumRemaining);
                if (!electronicsCategories) return;
                createElectronicsMagazineLayout(config, premiumHighlights, electronicsCategories);
            } else if (config.templateType === "Editorial Modular Template") {
                var editorialCategories = selectPremiumMagazineCategories(premiumRemaining);
                if (!editorialCategories) return;
                generateEditorialModularTemplate(config, premiumHighlights, editorialCategories);
            } else if (config.templateType === "Compact Premium Highlight Template") {
                createCompactHighlightLayout(config, premiumHighlights, premiumRemaining);
            }
        } else if (config.templateType === "Hero Template (4 Cards + Auto-Fit)") {
            var selectedIndices = showHeroSelectionDialog(globalProductData);
            if (!selectedIndices) return; // User cancelled

            // Extract the 4 hero products
            var heroData = [];
            for (var i = 0; i < selectedIndices.length; i++) {
                heroData.push(globalProductData[selectedIndices[i]]);
            }

            // Remove them from globalProductData
            var newGlobal = [];
            for (var i = 0; i < globalProductData.length; i++) {
                var isHero = false;
                for (var j = 0; j < selectedIndices.length; j++) {
                    if (i === selectedIndices[j]) isHero = true;
                }
                if (!isHero) newGlobal.push(globalProductData[i]);
            }
            globalProductData = newGlobal;

            generateHeroAutoFit(config, heroData);
        } else if (config.templateType === "Reference Offer Template") {
            generateReferenceOfferTemplate(config);
        } else if (config.templateType === "Auto-Fit (Mathematical Grid)") {
            generateAutoFit(config);
        } else {
            generateFixedTemplates(config);
        }

        alert(buildCompletionMessage());

    } catch (err) {
        alert("An error occurred: " + err.message + " (Line: " + err.line + ")");
    } finally {
        try {
            if (originalMeasurementUnit !== null) app.scriptPreferences.measurementUnit = originalMeasurementUnit;
        } catch (restoreErr1) { }
        try {
            if (originalShowFrameEdges !== null) app.viewPreferences.showFrameEdges = originalShowFrameEdges;
        } catch (restoreErr2) { }
    }
}

function addWarning(message) {
    if (!message) return;
    for (var i = 0; i < warningMessages.length; i++) {
        if (warningMessages[i] === message) return;
    }
    warningMessages.push(message);
}

function buildCompletionMessage() {
    var message = "Success! Products generated.\nTotal processed: " + globalProductIndex;
    if (editorialPlacementStats) {
        message = "PREMIUM FLYER CREATED SUCCESSFULLY"
            + "\n\nProducts detected: " + editorialPlacementStats.productsDetected
            + "\nHero products: " + editorialPlacementStats.heroProducts
            + "\nHero movement verified: " + editorialPlacementStats.heroPlaced + "/" + editorialPlacementStats.heroProducts
            + "\nNormal products placed: " + editorialPlacementStats.normalProducts + "/" + editorialPlacementStats.normalProducts
            + "\nModules: " + editorialPlacementStats.modules
            + "\nPlacement failures: " + editorialPlacementStats.placementFailures;
    }
    if (warningMessages.length > 0) {
        message += "\n\nWarnings (" + warningMessages.length + "):";
        var maxToShow = Math.min(warningMessages.length, 12);
        for (var i = 0; i < maxToShow; i++) {
            message += "\n- " + warningMessages[i];
        }
        if (warningMessages.length > maxToShow) {
            message += "\n- ...and " + (warningMessages.length - maxToShow) + " more.";
        }
    }
    return message;
}

function getParentDocument(item) {
    var parent = item;
    try {
        while (parent && parent.constructor.name !== "Document" && parent.constructor.name !== "Application") {
            parent = parent.parent;
        }
    } catch (e) { }
    if (parent && parent.constructor.name === "Document") return parent;
    return app.activeDocument;
}

function warnIfMissing(path, label) {
    if (!path) return;
    try {
        if (!(new File(path)).exists) {
            addWarning("Missing " + label + ": " + path);
        }
    } catch (e) {
        addWarning("Could not check " + label + ": " + path);
    }
}

function preflightAssets(config) {
    warnIfMissing(ASSET_PATHS.currencySymbol, "currency symbol");
    warnIfMissing(ASSET_PATHS.gradientSnippet, "gradient snippet");

    if (config.location.indexOf("Al Quoz") !== -1) {
        warnIfMissing(ASSET_PATHS.logos.alQuoz, "logo");
    } else if (config.location.indexOf("Mango Market 6") !== -1) {
        warnIfMissing(ASSET_PATHS.logos.mangoMarket6, "logo");
        warnIfMissing(ASSET_PATHS.shopOpens, "shop opens asset");
    } else if (config.location.indexOf("Bazaar") !== -1) {
        warnIfMissing("E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\Bazzaar.ai", "Bazaar logo");
        warnIfMissing("E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\new\\Front Page Footer.ai", "Bazaar front footer");
        warnIfMissing("E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\new\\Inner Footer.ai", "Bazaar inner footer");
        warnIfMissing("E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\new\\Inner Footer Header.ai", "Bazaar inner header");
        return;
    }

    warnIfMissing(getFooterPath(config.location, true, false, 1), "front page footer");
    if (config.location.indexOf("Al Quoz") !== -1) {
        warnIfMissing(ASSET_PATHS.footers.alQuozFirstTop, "Al Quoz first-page top asset");
        warnIfMissing(ASSET_PATHS.footers.alQuozFirstFooter, "Al Quoz first-page footer asset");
    } else if (config.location.indexOf("Mango Market 6") !== -1) {
        warnIfMissing(ASSET_PATHS.footers.mangoFirstTop, "Mango first-page top asset");
        warnIfMissing(ASSET_PATHS.footers.mangoFirstFooter, "Mango first-page footer asset");
    }
    for (var i = 1; i <= 4; i++) {
        warnIfMissing(getFooterPath(config.location, false, false, i + 1), "inner footer");
    }
    warnIfMissing(getFooterPath(config.location, false, true, 32), "last page footer");

    for (var t = 0; t < ASSET_PATHS.tags.length; t++) {
        warnIfMissing(ASSET_PATHS.tags[t], "price tag");
    }
}

function validateProductData(productData) {
    for (var i = 0; i < productData.length; i++) {
        var product = productData[i];
        var rowLabel = "row " + (i + 2);

        if (!product.in || trim(product.in) === "") {
            addWarning("Missing product name at " + rowLabel + ".");
        }

        if (!product.of || trim(product.of) === "") {
            addWarning("Missing offer price at " + rowLabel + ".");
        } else if (!/^\d+(\.\d+)?$/.test(trim(product.of))) {
            addWarning("Offer price may not be numeric at " + rowLabel + ": " + product.of);
        }

        if (product.nr && trim(product.nr) !== "" && !/^\d+(\.\d+)?$/.test(trim(product.nr))) {
            addWarning("Original price may not be numeric at " + rowLabel + ": " + product.nr);
        }

        if (product["@image"] && trim(product["@image"]) !== "" && !getImageFile(product["@image"])) {
            addWarning("Missing product image at " + rowLabel + ": " + product["@image"]);
        }

        var layoutOverrideValue = product.layout || product["@layout"] || "";
        if (layoutOverrideValue && trim(layoutOverrideValue) !== "" && !normalizeLayoutName(layoutOverrideValue)) {
            addWarning("Unknown layout override at " + rowLabel + ": " + layoutOverrideValue);
        }

        var numericOverrideFields = ["imageScale", "imgScale", "@imageScale", "imageX", "imgX", "@imageX", "imageY", "imgY", "@imageY", "priceX", "@priceX", "priceY", "@priceY", "nameX", "descX", "@nameX", "nameY", "descY", "@nameY"];
        for (var nf = 0; nf < numericOverrideFields.length; nf++) {
            var fieldName = numericOverrideFields[nf];
            if (product[fieldName] !== undefined && trim(product[fieldName]) !== "") {
                var parsedValue = parseFloat(String(product[fieldName]).replace(",", "."));
                if (isNaN(parsedValue)) {
                    addWarning("Numeric override may not be numeric at " + rowLabel + " (" + fieldName + "): " + product[fieldName]);
                }
            }
        }
    }
}

function normalizeLayoutName(value) {
    var raw = trim(value).toLowerCase().replace(/[\s_-]+/g, "");
    if (raw === "") return "";
    if (raw === "auto" || raw === "default") return "auto";
    if (raw === "standard" || raw === "horizontal" || raw === "normal") return "horizontal";
    if (raw === "side" || raw === "sideprice" || raw === "vertical" || raw === "portrait") return "vertical";
    if (raw === "wide" || raw === "widepack" || raw === "compact" || raw === "compactwide") return "widePack";
    if (raw === "stacked" || raw === "tall" || raw === "bottomcompact") return "stacked";
    return "";
}

function getNumericOverride(data, names, defaultValue) {
    for (var i = 0; i < names.length; i++) {
        var key = names[i];
        if (data[key] !== undefined && trim(data[key]) !== "") {
            var parsed = parseFloat(String(data[key]).replace(",", "."));
            if (!isNaN(parsed)) return parsed;
        }
    }
    return defaultValue;
}

function applyMoveOverride(item, data, xNames, yNames) {
    var dx = getNumericOverride(data, xNames, 0);
    var dy = getNumericOverride(data, yNames, 0);
    if (dx !== 0 || dy !== 0) {
        try { item.move(undefined, [dx, dy]); } catch (e) { }
    }
}

function applyScaleOverride(item, data, names) {
    var scale = getNumericOverride(data, names, 100);
    if (scale !== 100 && scale > 0) {
        try {
            var factor = scale / 100;
            var matrix = app.transformationMatrices.add({ horizontalScaleFactor: factor, verticalScaleFactor: factor });
            item.transform(CoordinateSpaces.INNER_COORDINATES, AnchorPoint.CENTER_ANCHOR, matrix);
        } catch (e) { }
    }
}

function chooseProductLayout(data, imgFile, actualCardWidth, actualCardHeight) {
    var override = normalizeLayoutName(data.layout || data["@layout"] || "");
    if (override && override !== "auto") return override;

    var ratio = actualCardHeight / Math.max(1, actualCardWidth);
    if (ratio > 1.15) {
        return "widePack";
    }

    if (imgFile && isImagePortrait(imgFile)) {
        return "vertical";
    }

    return "horizontal";
}

function showMegaDialog() {
    var dialog = new Window("dialog", "Supermarket Mega Flyer Generator");
    dialog.orientation = "column";
    dialog.alignChildren = ["fill", "top"];
    dialog.spacing = 15;
    dialog.margins = 20;
    dialog.preferredSize = [560, 555];
    dialog.minimumSize = [560, 555];

    // GENERATION MODE
    var modePanel = dialog.add("panel", undefined, "Generation Mode");
    modePanel.orientation = "column";
    modePanel.alignChildren = ["left", "top"];
    var modeDropdown = modePanel.add("dropdownlist", undefined, ["Single Page Mode", "Multiple Pages"]);
    modeDropdown.selection = 0; // Default to Single Page Mode

    var pageCountGroup = modePanel.add("group");
    var pageLabel = pageCountGroup.add("statictext", undefined, "Create Exact Page #:");

    // Create dropdown for page numbers 1-32
    var pageNumbers = [];
    for (var i = 1; i <= 32; i++) pageNumbers.push(i.toString());
    var pageDropdown = pageCountGroup.add("dropdownlist", undefined, pageNumbers);
    pageDropdown.selection = 0; // Default to 1

    // Hidden edit text for Multiple Pages mode (we'll swap visibility)
    var pageField = pageCountGroup.add("edittext", undefined, "16");
    pageField.characters = 5;
    pageField.visible = false;

    var isLastPageCheckbox = modePanel.add("checkbox", undefined, "This is the final page (Use last page footer)");
    isLastPageCheckbox.value = false;
    isLastPageCheckbox.visible = true; // Visible in Single Page Mode

    // PAGE SETTINGS
    var settingsGroup = dialog.add("group");
    settingsGroup.orientation = "column";
    settingsGroup.alignChildren = ["left", "top"];

    var pageSizeGroup = settingsGroup.add("group");
    pageSizeGroup.add("statictext", undefined, "Page Size:");
    var sizeDropdown = pageSizeGroup.add("dropdownlist", undefined, ["A4 (210 x 297 mm)", "A4+ (230 x 330 mm)", "A3 (297 x 420 mm)"]);
    sizeDropdown.selection = 0;

    var bleedCheckbox = settingsGroup.add("checkbox", undefined, "Add bleeds (3mm all sides)");
    bleedCheckbox.value = true;

    var backgroundGroup = settingsGroup.add("group");
    backgroundGroup.add("statictext", undefined, "Page Background:");
    var backgroundNames = ["Template Default"];
    for (var backgroundIndex = 0; backgroundIndex < PAGE_BACKGROUND_COLORS.length; backgroundIndex++) {
        backgroundNames.push((backgroundIndex + 1) + " - " + PAGE_BACKGROUND_COLORS[backgroundIndex].name);
    }
    var backgroundDropdown = backgroundGroup.add("dropdownlist", undefined, backgroundNames);
    backgroundDropdown.preferredSize.width = 190;
    var backgroundPreview = backgroundGroup.add("panel", undefined, "");
    backgroundPreview.preferredSize = [42, 22];
    backgroundPreview.minimumSize = [42, 22];
    backgroundPreview.maximumSize = [42, 22];
    var backgroundHex = backgroundGroup.add("statictext", undefined, "#FFFFFF");
    backgroundHex.preferredSize.width = 62;

    var whiteSelectionIndex = 0;
    for (var whiteIndex = 0; whiteIndex < PAGE_BACKGROUND_COLORS.length; whiteIndex++) {
        if (PAGE_BACKGROUND_COLORS[whiteIndex].name === "White") {
            whiteSelectionIndex = whiteIndex + 1;
            break;
        }
    }
    backgroundDropdown.selection = whiteSelectionIndex;

    function backgroundComponentToHex(value) {
        var hex = Math.max(0, Math.min(255, value)).toString(16).toUpperCase();
        return hex.length < 2 ? "0" + hex : hex;
    }

    function updateBackgroundPreview() {
        var selectedIndex = backgroundDropdown.selection ? backgroundDropdown.selection.index - 1 : -1;
        var rgb = selectedIndex >= 0 && selectedIndex < PAGE_BACKGROUND_COLORS.length
            ? PAGE_BACKGROUND_COLORS[selectedIndex].rgb
            : [255, 255, 255];
        backgroundHex.text = "#" + backgroundComponentToHex(rgb[0]) + backgroundComponentToHex(rgb[1]) + backgroundComponentToHex(rgb[2]);
        try {
            var graphics = backgroundPreview.graphics;
            graphics.backgroundColor = graphics.newBrush(
                graphics.BrushType.SOLID_COLOR,
                [rgb[0] / 255, rgb[1] / 255, rgb[2] / 255, 1]
            );
            backgroundPreview.notify("onDraw");
        } catch (previewErr) { }
    }

    backgroundDropdown.onChange = updateBackgroundPreview;
    updateBackgroundPreview();

    var offerDateGroup = settingsGroup.add("group");
    offerDateGroup.add("statictext", undefined, "Offer Text:");
    var offerDateField = offerDateGroup.add("edittext", undefined, "Offer valid from: 2026 Xxxxx xxth to xxth only.");
    offerDateField.characters = 42;

    function updateDialogVisibility() {
        var isSinglePageMode = modeDropdown.selection.index === 0;
        var isFirstPageSelection = isSinglePageMode && pageDropdown.selection && pageDropdown.selection.index === 0;

        if (isSinglePageMode) {
            pageLabel.text = "Create Exact Page #:";
            pageDropdown.visible = true;
            pageField.visible = false;
            isLastPageCheckbox.visible = true;
        } else {
            pageLabel.text = "Number of Pages:";
            pageDropdown.visible = false;
            pageField.visible = true;
            isLastPageCheckbox.visible = false;
        }

        offerDateGroup.visible = isFirstPageSelection;
        offerDateGroup.enabled = isFirstPageSelection;
        try { dialog.layout.layout(true); } catch (layoutErr) { }
    }

    modeDropdown.onChange = updateDialogVisibility;
    pageDropdown.onChange = updateDialogVisibility;

    // TEMPLATE & LOCATION
    var locTemplatePanel = dialog.add("panel", undefined, "Layout Options");
    locTemplatePanel.orientation = "column";
    locTemplatePanel.alignChildren = ["left", "top"];
    locTemplatePanel.alignment = ["fill", "top"];

    var locGroup = locTemplatePanel.add("group");
    locGroup.add("statictext", undefined, "Location:");
    var locationDropdown = locGroup.add("dropdownlist", undefined, ["Al Quoz Mall", "Mango Market 6", "Bazaar Town Mall"]);
    locationDropdown.selection = 0;

    var tplGroup = locTemplatePanel.add("group");
    tplGroup.add("statictext", undefined, "Template:");
    var templateDropdown = tplGroup.add("dropdownlist", undefined, ["Auto-Fit (Mathematical Grid)", "Hero Template (4 Cards + Auto-Fit)", "Premium Magazine Template", "Premium Magazine Categories Only Template", "Compact Premium Highlight Template", "4 Hero + Category Magazine Template", "Electronics Magazine Template", "Reference Offer Template", "Editorial Modular Template"]);
    templateDropdown.selection = 0;

    var headerGroup = locTemplatePanel.add("group");
    headerGroup.add("statictext", undefined, "Inner Page Header:");
    var headerDropdown = headerGroup.add("dropdownlist", undefined, ["With Rectangle", "Without Rectangle"]);
    headerDropdown.selection = 1; // Default to Without Rectangle

    var strokeGroup = locTemplatePanel.add("group");
    strokeGroup.add("statictext", undefined, "Product Card Stroke:");
    var strokeDropdown = strokeGroup.add("dropdownlist", undefined, ["With Stroke", "Without Stroke"]);
    strokeDropdown.selection = 0; // Default to With Stroke

    var buttonGroup = dialog.add("group");
    buttonGroup.alignment = "center";
    var btnCancel = buttonGroup.add("button", undefined, "Cancel", { name: "cancel" });
    var btnOk = buttonGroup.add("button", undefined, "OK", { name: "ok" });

    updateDialogVisibility();
    try {
        dialog.layout.layout(true);
        dialog.layout.resize();
    } catch (layoutErr2) { }

    if (dialog.show() === 1) {
        var pSize = "A4";
        if (sizeDropdown.selection.index === 1) pSize = "A4+";
        if (sizeDropdown.selection.index === 2) pSize = "A3";

        var finalPageNum;
        if (modeDropdown.selection.index === 0) {
            finalPageNum = parseInt(pageDropdown.selection.text);
        } else {
            finalPageNum = parseInt(pageField.text);
        }

        return {
            mode: modeDropdown.selection.index === 1 ? "multiple" : "single",
            pageNum: finalPageNum,
            isLastPage: isLastPageCheckbox.value,
            pageSize: pSize,
            addBleeds: bleedCheckbox.value,
            backgroundColorIndex: backgroundDropdown.selection.index - 1,
            offerText: offerDateField.text,
            location: locationDropdown.selection.text,
            templateType: templateDropdown.selection.text,
            headerMode: headerDropdown.selection.text,
            cardStrokeMode: strokeDropdown.selection.text
        };
    }
    return null;
}

function showHeroSelectionDialog(productData) {
    var dialog = new Window("dialog", "Select 4 Hero Products");
    dialog.orientation = "column";
    dialog.alignChildren = ["fill", "top"];
    dialog.spacing = 15;
    dialog.margins = 20;

    var infoLabel = dialog.add("statictext", undefined, "Select 4 products for the large Hero slots:");

    // Create list of product names
    var productNames = [];
    for (var i = 0; i < productData.length; i++) {
        productNames.push((i + 1) + ". " + (productData[i].in || "Unknown Product"));
    }

    var dropdowns = [];
    var labels = ["Top-Left 1:", "Top-Left 2:", "Bottom-Right 1:", "Bottom-Right 2:"];

    for (var i = 0; i < 4; i++) {
        var group = dialog.add("group");
        group.add("statictext", undefined, labels[i]).preferredSize.width = 100;
        var dropdown = group.add("dropdownlist", undefined, productNames);
        dropdown.preferredSize.width = 300;
        if (productNames.length > i) {
            dropdown.selection = i;
        }
        dropdowns.push(dropdown);
    }

    var buttonGroup = dialog.add("group");
    buttonGroup.alignment = "center";
    var btnCancel = buttonGroup.add("button", undefined, "Cancel", { name: "cancel" });
    var btnOk = buttonGroup.add("button", undefined, "OK", { name: "ok" });

    if (dialog.show() === 1) {
        var selectedIndices = [];
        for (var i = 0; i < 4; i++) {
            if (dropdowns[i].selection) {
                selectedIndices.push(dropdowns[i].selection.index);
            } else {
                selectedIndices.push(0);
            }
        }
        return selectedIndices;
    }
    return null;
}

function selectHeroAutoFitLowerCardShape() {
    var dialog = new Window("dialog", "Hero Template Lower Rectangles");
    dialog.orientation = "column";
    dialog.alignChildren = ["fill", "top"];
    dialog.spacing = 12;
    dialog.margins = 18;

    dialog.add("statictext", undefined, "Choose lower product rectangle style:");

    var styleGroup = dialog.add("group");
    styleGroup.orientation = "column";
    styleGroup.alignChildren = ["left", "top"];

    var curvedOption = styleGroup.add("radiobutton", undefined, "Curved rectangle");
    var squareOption = styleGroup.add("radiobutton", undefined, "Non-curved rectangle");
    curvedOption.value = true;

    var note = dialog.add("statictext", undefined, "Product placement will auto-search for the least empty-space arrangement.");
    note.characters = 58;

    var buttonGroup = dialog.add("group");
    buttonGroup.alignment = "right";
    buttonGroup.add("button", undefined, "OK", { name: "ok" });
    buttonGroup.add("button", undefined, "Cancel", { name: "cancel" });

    if (dialog.show() !== 1) return null;
    return curvedOption.value ? "Curved" : "Non-Curved";
}

function getEditorialProductDialogLabel(product, index) {
    var numberText = index + 1;
    if (numberText < 10) numberText = "0" + numberText;
    var name = cleanDialogProductName(product && product.in ? product.in : "Unknown Product");
    var oldPrice = trim(product && product.nr ? product.nr : "");
    var price = trim(product && product.of ? product.of : "");
    if (name.length > 44) name = name.substring(0, 41) + "...";
    var priceText = "";
    if (oldPrice !== "" && price !== "") priceText = " - AED " + oldPrice + " > " + price;
    else if (price !== "") priceText = " - AED " + price;
    return numberText + " - " + name + priceText;
}

function cleanDialogProductName(value) {
    return trim(String(value || "").replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " "));
}

function selectEditorialHighlightProducts(productData, requiredCount) {
    if (!productData || productData.length === 0) return null;
    requiredCount = Math.min(parseInt(requiredCount, 10) || 4, productData.length);

    var dialog = new Window("dialog", "Select Highlight Products");
    dialog.orientation = "column";
    dialog.alignChildren = ["fill", "top"];
    dialog.spacing = 10;
    dialog.margins = 18;
    dialog.preferredSize = [680, 360];

    dialog.add("statictext", undefined, "Select the hero products for the top premium area. Selection order determines hero position.");

    var productLabels = [];
    for (var i = 0; i < productData.length; i++) {
        productLabels.push(getEditorialProductDialogLabel(productData[i], i));
    }

    var dropdowns = [];
    var labels = ["Hero Product 1 (largest left):", "Hero Product 2:", "Hero Product 3:", "Hero Product 4 (wide/right):"];
    var panel = dialog.add("panel", undefined, "Highlight Products");
    panel.orientation = "column";
    panel.alignChildren = ["fill", "top"];
    panel.margins = 12;

    for (var d = 0; d < requiredCount; d++) {
        var row = panel.add("group");
        row.orientation = "row";
        row.alignChildren = ["left", "center"];
        row.add("statictext", undefined, labels[d] || ("Hero Product " + (d + 1) + ":"));
        var dropdown = row.add("dropdownlist", undefined, productLabels);
        dropdown.preferredSize.width = 430;
        dropdown.selection = Math.min(d, productLabels.length - 1);
        dropdowns.push(dropdown);
    }

    var result = null;
    var buttons = dialog.add("group");
    buttons.alignment = "center";
    var autoButton = buttons.add("button", undefined, "Auto Suggest");
    var createButton = buttons.add("button", undefined, "Create Design");
    buttons.add("button", undefined, "Cancel", { name: "cancel" });

    autoButton.onClick = function () {
        for (var i = 0; i < dropdowns.length; i++) {
            dropdowns[i].selection = Math.min(i, productLabels.length - 1);
        }
    };

    createButton.onClick = function () {
        var selected = [];
        var used = {};
        for (var i = 0; i < dropdowns.length; i++) {
            if (!dropdowns[i].selection) {
                alert("Please select a product for every hero position.");
                return;
            }
            var productIndex = dropdowns[i].selection.index;
            if (used[productIndex]) {
                alert("Each highlighted product must be different. Please select " + requiredCount + " unique products.");
                return;
            }
            used[productIndex] = true;
            selected.push(productIndex);
        }
        result = selected;
        dialog.close(1);
    };

    if (dialog.show() !== 1) return null;
    return result;
}

/**
 * Lets the user choose the required Premium products by Ctrl-click or indexes.
 * The first returned product is the Hero; all others are Feature cards.
 */
function selectHighlightedProducts(productData, requiredCount, templateType) {
    requiredCount = parseInt(requiredCount, 10);
    if (!requiredCount || requiredCount < 1) requiredCount = 4;

    var isElectronicsTemplate = templateType === "Electronics Magazine Template";
    var isEditorialTemplate = templateType === "Editorial Modular Template";
    var dialogTitle = isElectronicsTemplate ? "Electronics Showcase Products" : (isEditorialTemplate ? "Editorial Highlight Products" : "Premium Highlight Products");
    var dialog = new Window("dialog", dialogTitle);
    dialog.orientation = "column";
    dialog.alignChildren = ["fill", "top"];
    dialog.spacing = 10;
    dialog.margins = 18;
    dialog.preferredSize = [650, 500];

    var countGroup = dialog.add("group");
    countGroup.add("statictext", undefined, "How many highlighted products?");
    var countField = countGroup.add("edittext", undefined, String(requiredCount));
    countField.characters = 4;
    countGroup.add("statictext", undefined, "This template requires exactly " + requiredCount);

    var instructionText = "Ctrl-click " + requiredCount + " products, or type their numbers below. The first number becomes the Hero.";
    if (isElectronicsTemplate) {
        instructionText = "Select in order: 1 Refrigerator/Large Appliance, 2 TV/Wide Product, 3 and 4 Supporting Appliances.";
    } else if (isEditorialTemplate) {
        instructionText = "Select the 4 hero/highlight products in display order for the top Smart Choices area.";
    }
    var instruction = dialog.add("statictext", undefined, instructionText);

    var contentGroup = dialog.add("group");
    contentGroup.orientation = "row";
    contentGroup.alignChildren = ["fill", "fill"];

    var listPanel = contentGroup.add("panel", undefined, "Products");
    listPanel.orientation = "column";
    listPanel.alignChildren = ["fill", "fill"];
    listPanel.preferredSize = [410, 330];
    var productList = listPanel.add("listbox", undefined, [], { multiselect: true });
    productList.preferredSize = [390, 290];

    for (var i = 0; i < productData.length; i++) {
        productList.add("item", (i + 1) + ". " + (productData[i].in || "Unknown Product"));
    }
    for (var d = 0; d < Math.min(requiredCount, productList.items.length); d++) {
        productList.items[d].selected = true;
    }

    var previewPanel = contentGroup.add("panel", undefined, "Preview");
    previewPanel.orientation = "column";
    previewPanel.alignChildren = ["center", "top"];
    previewPanel.preferredSize = [200, 330];
    var previewName = previewPanel.add("statictext", undefined, "Select a product");
    previewName.preferredSize = [180, 36];
    var previewImage = previewPanel.add("image", undefined, undefined);
    previewImage.preferredSize = [180, 230];

    var manualGroup = dialog.add("group");
    manualGroup.add("statictext", undefined, "Product numbers:");
    var manualField = manualGroup.add("edittext", undefined, "");
    manualField.characters = 36;
    manualGroup.add("statictext", undefined, requiredCount === 5 ? "Example: 1,5,8,12,16" : "Example: 1,5,8,12");

    var statusText = dialog.add("statictext", undefined, requiredCount + " / " + requiredCount + " selected");
    var selectionOrder = [];
    for (var initialIndex = 0; initialIndex < Math.min(requiredCount, productList.items.length); initialIndex++) {
        selectionOrder.push(initialIndex);
    }

    // Returns the raw selected rows reported by ScriptUI.
    function getRawSelectedListIndexes() {
        var indexes = [];
        var selection = productList.selection;
        if (!selection) return indexes;
        if (selection instanceof Array) {
            for (var s = 0; s < selection.length; s++) indexes.push(selection[s].index);
        } else {
            indexes.push(selection.index);
        }
        return indexes;
    }

    // Preserves click order so the first selected product remains the Hero.
    function getSelectedListIndexes() {
        var rawIndexes = getRawSelectedListIndexes();
        var nextOrder = [];

        for (var oldIndex = 0; oldIndex < selectionOrder.length; oldIndex++) {
            for (var rawIndex = 0; rawIndex < rawIndexes.length; rawIndex++) {
                if (selectionOrder[oldIndex] === rawIndexes[rawIndex]) {
                    nextOrder.push(selectionOrder[oldIndex]);
                    break;
                }
            }
        }

        for (var newIndex = 0; newIndex < rawIndexes.length; newIndex++) {
            var alreadyTracked = false;
            for (var trackedIndex = 0; trackedIndex < nextOrder.length; trackedIndex++) {
                if (nextOrder[trackedIndex] === rawIndexes[newIndex]) {
                    alreadyTracked = true;
                    break;
                }
            }
            if (!alreadyTracked) nextOrder.push(rawIndexes[newIndex]);
        }

        selectionOrder = nextOrder;
        var result = [];
        for (var copyIndex = 0; copyIndex < selectionOrder.length; copyIndex++) result.push(selectionOrder[copyIndex]);
        return result;
    }

    // Parses and validates the optional comma-separated 1-based indexes.
    function parseManualIndexes() {
        var raw = trim(manualField.text);
        if (raw === "") return null;
        var parts = raw.split(",");
        var indexes = [];
        for (var m = 0; m < parts.length; m++) {
            var value = parseInt(trim(parts[m]), 10);
            if (isNaN(value) || value < 1 || value > productData.length) return [];
            var zeroBased = value - 1;
            for (var u = 0; u < indexes.length; u++) {
                if (indexes[u] === zeroBased) return [];
            }
            indexes.push(zeroBased);
        }
        return indexes;
    }

    // Updates the count, product name, and thumbnail preview.
    function updatePremiumSelectionPreview() {
        var selected = getSelectedListIndexes();
        statusText.text = selected.length + " / " + requiredCount + " selected";
        if (selected.length === 0) return;

        var previewIndex = selected[selected.length - 1];
        previewName.text = (previewIndex + 1) + ". " + (productData[previewIndex].in || "Unknown Product");
        try {
            var imageFile = getImageFile(productData[previewIndex]["@image"]);
            if (imageFile && imageFile.exists) previewImage.image = ScriptUI.newImage(imageFile);
        } catch (previewErr) { }
    }

    productList.onChange = updatePremiumSelectionPreview;
    updatePremiumSelectionPreview();

    var selectedResult = null;
    var buttons = dialog.add("group");
    buttons.alignment = "center";
    buttons.add("button", undefined, "Cancel", { name: "cancel" });
    var okButton = buttons.add("button", undefined, "OK");

    // Validates the required count before closing the selection dialog.
    okButton.onClick = function () {
        if (parseInt(countField.text, 10) !== requiredCount) {
            alert("This template requires exactly " + requiredCount + " highlighted products.");
            return;
        }

        var manualIndexes = parseManualIndexes();
        var indexes = manualIndexes === null ? getSelectedListIndexes() : manualIndexes;
        if (!indexes || indexes.length !== requiredCount) {
            alert("Please select exactly " + requiredCount + " unique products.");
            return;
        }

        selectedResult = indexes;
        dialog.close(1);
    };

    if (dialog.show() !== 1) return null;
    return selectedResult;
}

function selectPremiumMagazineHighlightCount() {
    var dialog = new Window("dialog", "Premium Magazine Highlights");
    dialog.orientation = "column";
    dialog.alignChildren = ["fill", "top"];
    dialog.spacing = 10;
    dialog.margins = 18;

    dialog.add("statictext", undefined, "How many hero/highlight products?");
    var highlightDropdown = dialog.add("dropdownlist", undefined, [
        "5 highlighted products",
        "0 highlighted products - categories only"
    ]);
    highlightDropdown.selection = 0;

    var result = null;
    var buttons = dialog.add("group");
    buttons.alignment = "center";
    buttons.add("button", undefined, "Cancel", { name: "cancel" });
    var okButton = buttons.add("button", undefined, "OK");

    okButton.onClick = function () {
        result = highlightDropdown.selection.index === 1 ? 0 : 5;
        dialog.close(1);
    };

    if (dialog.show() !== 1) return null;
    return result;
}

function selectPremiumMagazineCategoryCount() {
    var dialog = new Window("dialog", "Premium Magazine Categories");
    dialog.orientation = "column";
    dialog.alignChildren = ["fill", "top"];
    dialog.spacing = 10;
    dialog.margins = 18;

    dialog.add("statictext", undefined, "How many categories?");
    var countField = dialog.add("edittext", undefined, "4");
    countField.characters = 5;
    dialog.add("statictext", undefined, "Recommended: 3 or 4 categories for larger product cards.");

    var result = null;
    var buttons = dialog.add("group");
    buttons.alignment = "center";
    buttons.add("button", undefined, "Cancel", { name: "cancel" });
    var okButton = buttons.add("button", undefined, "OK");

    okButton.onClick = function () {
        var value = parseInt(countField.text, 10);
        if (isNaN(value) || value < 1 || value > 8) {
            alert("Please enter a category count from 1 to 8.");
            return;
        }
        result = value;
        dialog.close(1);
    };

    if (dialog.show() !== 1) return null;
    return result;
}

function selectPremiumMagazineCategories(productData) {
    if (!productData || productData.length === 0) return [];

    var categoryCount = selectPremiumMagazineCategoryCount();
    if (!categoryCount) return null;

    var defaultNames = ["COOKING ESSENTIALS", "BREAKFAST", "CONDIMENTS", "READY TO COOK", "FRESH PICKS", "PANTRY DEALS", "SNACKS", "BEVERAGES"];
    var dialog = new Window("dialog", "Select Category Products");
    dialog.orientation = "column";
    dialog.alignChildren = ["fill", "top"];
    dialog.spacing = 8;
    dialog.margins = 14;
    dialog.preferredSize = [780, Math.min(680, 150 + categoryCount * 95)];

    dialog.add("statictext", undefined, "Type category headings, then add products from each dropdown. Selected products will be hidden from the other dropdowns.");

    var categoryControls = [];
    var panelsGroup = dialog.add("group");
    panelsGroup.orientation = "column";
    panelsGroup.alignChildren = ["fill", "top"];

    function getProductLabel(index) {
        return (index + 1) + ". " + (productData[index].in || "Unknown Product");
    }

    function getUsedProductMap(skipCategoryIndex) {
        var used = {};
        for (var c = 0; c < categoryControls.length; c++) {
            if (c === skipCategoryIndex) continue;
            var selected = categoryControls[c].selectedIndexes;
            for (var s = 0; s < selected.length; s++) {
                used[selected[s]] = true;
            }
        }
        return used;
    }

    function refreshSelectedList(categoryIndex) {
        var controls = categoryControls[categoryIndex];
        controls.selectedList.removeAll();
        for (var i = 0; i < controls.selectedIndexes.length; i++) {
            var productIndex = controls.selectedIndexes[i];
            var item = controls.selectedList.add("item", getProductLabel(productIndex));
            item.productIndex = productIndex;
        }
    }

    function refreshDropdowns() {
        for (var c = 0; c < categoryControls.length; c++) {
            var controls = categoryControls[c];
            var used = getUsedProductMap(c);
            for (var local = 0; local < controls.selectedIndexes.length; local++) {
                used[controls.selectedIndexes[local]] = true;
            }

            controls.dropdown.removeAll();
            for (var p = 0; p < productData.length; p++) {
                if (used[p]) continue;
                var item = controls.dropdown.add("item", getProductLabel(p));
                item.productIndex = p;
            }
            if (controls.dropdown.items.length > 0) controls.dropdown.selection = 0;
        }
    }

    function addSelectedProduct(categoryIndex) {
        var controls = categoryControls[categoryIndex];
        if (!controls.dropdown.selection) {
            alert("No more products available for this category.");
            return;
        }

        var productIndex = controls.dropdown.selection.productIndex;
        controls.selectedIndexes.push(productIndex);
        refreshSelectedList(categoryIndex);
        refreshDropdowns();
    }

    function removeSelectedProduct(categoryIndex) {
        var controls = categoryControls[categoryIndex];
        if (!controls.selectedList.selection) return;
        var productIndex = controls.selectedList.selection.productIndex;
        var nextIndexes = [];
        for (var i = 0; i < controls.selectedIndexes.length; i++) {
            if (controls.selectedIndexes[i] !== productIndex) nextIndexes.push(controls.selectedIndexes[i]);
        }
        controls.selectedIndexes = nextIndexes;
        refreshSelectedList(categoryIndex);
        refreshDropdowns();
    }

    for (var i = 0; i < categoryCount; i++) {
        var panel = panelsGroup.add("panel", undefined, "Category " + (i + 1));
        panel.orientation = "column";
        panel.alignChildren = ["fill", "top"];
        panel.margins = 10;

        var headingGroup = panel.add("group");
        headingGroup.add("statictext", undefined, "Heading:");
        var headingField = headingGroup.add("edittext", undefined, defaultNames[i % defaultNames.length]);
        headingField.characters = 30;

        var addGroup = panel.add("group");
        addGroup.orientation = "row";
        addGroup.alignChildren = ["left", "center"];
        addGroup.add("statictext", undefined, "Product:");
        var dropdown = addGroup.add("dropdownlist", undefined, []);
        dropdown.preferredSize.width = 430;
        var addButton = addGroup.add("button", undefined, "Add");
        var removeButton = addGroup.add("button", undefined, "Remove");

        var selectedList = panel.add("listbox", undefined, []);
        selectedList.preferredSize = [700, 48];

        categoryControls.push({
            headingField: headingField,
            dropdown: dropdown,
            selectedList: selectedList,
            selectedIndexes: []
        });

        (function (categoryIndex) {
            addButton.onClick = function () { addSelectedProduct(categoryIndex); };
            removeButton.onClick = function () { removeSelectedProduct(categoryIndex); };
        })(i);
    }

    refreshDropdowns();

    var result = null;
    var buttons = dialog.add("group");
    buttons.alignment = "center";
    buttons.add("button", undefined, "Cancel", { name: "cancel" });
    var okButton = buttons.add("button", undefined, "OK");

    okButton.onClick = function () {
        var categories = [];
        var totalSelected = 0;
        for (var c = 0; c < categoryControls.length; c++) {
            var heading = trim(categoryControls[c].headingField.text);
            if (heading === "") heading = "CATEGORY " + (c + 1);
            if (categoryControls[c].selectedIndexes.length === 0) {
                alert("Please add at least one product for " + heading + ".");
                return;
            }

            var products = [];
            for (var p = 0; p < categoryControls[c].selectedIndexes.length; p++) {
                products.push(productData[categoryControls[c].selectedIndexes[p]]);
            }

            totalSelected += products.length;
            categories.push({ title: heading.toUpperCase(), products: products });
        }

        if (totalSelected === 0) {
            alert("Please select products for the categories.");
            return;
        }

        result = categories;
        dialog.close(1);
    };

    if (dialog.show() !== 1) return null;
    return result;
}

function getDocumentPreset(config, isFirstPage) {
    var docPreset = app.documentPresets.add();
    docPreset.pageWidth = PAGE_WIDTH;
    docPreset.pageHeight = PAGE_HEIGHT;
    docPreset.facingPages = false;
    docPreset.pageOrientation = PageOrientation.PORTRAIT;

    var dims = getTemplateDimensions(config);
    var currentTop = dims.marginSize;

    // Conditional top margins for Page 1
    if (isFirstPage) {
        if (dims.firstPageProductTop) {
            currentTop = dims.firstPageProductTop;
        } else if (config.pageSize === "A3") {
            currentTop = dims.productAreaTopA3 || 101;
        } else if (config.pageSize === "A4") {
            currentTop = dims.productAreaTopA4 || 72;
        }
    }

    docPreset.top = currentTop;
    docPreset.bottom = dims.marginSize;
    docPreset.left = dims.marginSize;
    docPreset.right = dims.marginSize;

    return docPreset;
}

function applyBleeds(doc, config, pageIndex) {
    doc.documentPreferences.documentBleedUniformSize = false;
    if (config.addBleeds) {
        var leftBleed = (pageIndex % 2 !== 0) ? 0 : 3;
        var rightBleed = (pageIndex % 2 === 0) ? 0 : 3;
        doc.documentPreferences.documentBleedTopOffset = 3;
        doc.documentPreferences.documentBleedBottomOffset = 3;
        doc.documentPreferences.documentBleedInsideOrLeftOffset = leftBleed;
        doc.documentPreferences.documentBleedOutsideOrRightOffset = rightBleed;
    } else {
        doc.documentPreferences.documentBleedTopOffset = 0;
        doc.documentPreferences.documentBleedBottomOffset = 0;
        doc.documentPreferences.documentBleedInsideOrLeftOffset = 0;
        doc.documentPreferences.documentBleedOutsideOrRightOffset = 0;
    }
}

function getTemplateDimensions(config) {
    var dims = {};
    if (config.pageSize === "A4") {
        dims.marginSize = 7;
        dims.productAreaTopA4 = 72; // Where products start on A4 Page 1
        dims.firstPageHeaderWidth = 196; dims.firstPageHeaderHeight = 65.025;
        dims.firstPageHeaderCenterY = 39.513; // Exact center provided by user
        dims.alQuozFirstTopWidth = 196; dims.alQuozFirstTopHeight = 27.871;
        dims.alQuozFirstYellowWidth = 196; dims.alQuozFirstYellowHeight = 48.029;
        dims.alQuozFirstFooterWidth = 196; dims.alQuozFirstFooterHeight = 34.584;
        dims.innerPageHeaderWidth = 196; dims.innerPageHeaderHeight = 22.762;
        dims.firstPageFooterWidth = 196; dims.firstPageFooterHeight = 35.277;
        dims.otherPageFooterWidth = 196; dims.otherPageFooterHeight = 22.762;
        dims.offerTextX = 14.43; dims.offerTextY = 270.751; dims.offerTextSize = 8.5;
        dims.tagRightOffset = 10;
        dims.logoX = 174.625; dims.logoY = 35.372; dims.logoSize = 40;
        dims.alQuozOfferTextX = 53.202; dims.alQuozOfferTextSize = 12;
    } else if (config.pageSize === "A3") {
        dims.marginSize = 7;
        dims.productAreaTopA3 = 100; // Where products start on A3
        dims.firstPageHeaderWidth = 283; dims.firstPageHeaderHeight = 92.753;
        dims.firstPageHeaderCenterY = 53.376; // Keeps the header at the 7mm top margin
        dims.alQuozFirstTopWidth = 283; dims.alQuozFirstTopHeight = 40.243;
        dims.alQuozFirstYellowWidth = 283; dims.alQuozFirstYellowHeight = 69.348;
        dims.alQuozFirstFooterWidth = 283; dims.alQuozFirstFooterHeight = 49.935;
        dims.innerPageHeaderWidth = 283; dims.innerPageHeaderHeight = 33.532;
        dims.firstPageFooterWidth = 283; dims.firstPageFooterHeight = 50.915;
        dims.otherPageFooterWidth = 283; dims.otherPageFooterHeight = 33.532;
        dims.offerTextX = 18.6; dims.offerTextY = 383.7; dims.offerTextSize = 12.5;
        dims.tagRightOffset = 40;
        dims.logoX = 254.3; dims.logoY = 42.7; dims.logoSize = 55;
        dims.alQuozOfferTextX = 71.851; dims.alQuozOfferTextSize = 16;
    } else {
        // A4+
        dims.marginSize = 7;
        dims.firstPageHeaderWidth = 216; dims.firstPageHeaderHeight = 72.166;
        dims.alQuozFirstTopWidth = 216; dims.alQuozFirstTopHeight = 30.716;
        dims.alQuozFirstYellowWidth = 216; dims.alQuozFirstYellowHeight = 52.93;
        dims.alQuozFirstFooterWidth = 216; dims.alQuozFirstFooterHeight = 38.113;
        dims.innerPageHeaderWidth = 216; dims.innerPageHeaderHeight = 25.775;
        dims.firstPageFooterWidth = 216; dims.firstPageFooterHeight = 39.277;
        dims.otherPageFooterWidth = 216; dims.otherPageFooterHeight = 25.775;
        dims.offerTextX = 14.8; dims.offerTextY = 301.4; dims.offerTextSize = 8.5;
        dims.tagRightOffset = 10;
        dims.logoX = 194.832; dims.logoY = 34.272; dims.logoSize = 40;
        dims.alQuozOfferTextX = 57.952; dims.alQuozOfferTextSize = 12.5;
    }
    if (config.location && (config.location.indexOf("Al Quoz") !== -1 || config.location.indexOf("Mango Market 6") !== -1)) {
        dims.firstPageHeaderHeight = dims.alQuozFirstTopHeight + dims.alQuozFirstYellowHeight;
        dims.firstPageFooterHeight = dims.alQuozFirstFooterHeight;
        dims.firstPageProductTop = dims.marginSize + dims.firstPageHeaderHeight + 1;
        dims.firstPageHeaderCenterY = dims.marginSize + (dims.firstPageHeaderHeight / 2);
    } else if (config.location && config.location.indexOf("Bazaar") !== -1) {
        dims.marginSize = 0; // MARGIN NOT NEEDED FOR BAZAAR TOWN MALL PAGES
        dims.firstPageHeaderWidth = 210;
        dims.firstPageHeaderHeight = 84;
        dims.firstPageFooterWidth = 210;
        dims.firstPageFooterHeight = 25.63;
        dims.firstPageProductTop = 85;
        dims.innerPageHeaderWidth = 210;
        dims.innerPageHeaderHeight = 24.5;
        dims.otherPageFooterWidth = 210;
        dims.otherPageFooterHeight = 22.248;
        dims.tagRightOffset = 10;
    }
    return dims;
}

function getFooterPath(location, isFirstPage, isLastPage, pageIndex) {
    var frontPageFile, innerPageFolder;
    if (location === "Mango Market 6") {
        frontPageFile = ASSET_PATHS.footers.mangoFront;
        innerPageFolder = ASSET_PATHS.footers.mangoInnerFolder;
    } else {
        frontPageFile = ASSET_PATHS.footers.alQuozFront;
        innerPageFolder = ASSET_PATHS.footers.alQuozInnerFolder;
    }

    if (isFirstPage) return frontPageFile;

    if (location === "Mango Market 6") {
        if (pageIndex % 2 === 0) {
            return innerPageFolder + "Footer-02.jpg";
        } else {
            return innerPageFolder + "Inner Footers-04.jpeg";
        }
    } else {
        if (pageIndex % 2 === 0) {
            return innerPageFolder + "Footer-01.jpg";
        } else {
            return innerPageFolder + "Page-4.png";
        }
    }
}

function getSwatch(doc, name) {
    try {
        var sw = doc.swatches.itemByName(name);
        if (sw && sw.isValid) return sw;
    } catch (e) {}
    try { return doc.swatches.item(name); } catch (e2) {}
    return doc.swatches[0];
}

function getCMYKSwatch(doc, name, cmykArr) {
    try {
        var swatch = doc.colors.itemByName(name);
        if (swatch && swatch.isValid) return swatch;
    } catch (e) {}
    try {
        return doc.colors.add({
            name: name,
            model: ColorModel.PROCESS,
            space: ColorSpace.CMYK,
            colorValue: cmykArr
        });
    } catch (e2) {
        return doc.swatches.itemByName("Black");
    }
}

/** Returns the selected page-background swatch, or the supplied template default. */
function getPageBackgroundSwatch(doc, config, fallbackColor) {
    var selectedIndex = config && config.backgroundColorIndex !== undefined
        ? parseInt(config.backgroundColorIndex, 10)
        : -1;
    if (isNaN(selectedIndex) || selectedIndex < 0 || selectedIndex >= PAGE_BACKGROUND_COLORS.length) {
        return fallbackColor;
    }

    var colorInfo = PAGE_BACKGROUND_COLORS[selectedIndex];
    var swatchName = "Page Background - " + colorInfo.name;
    try {
        var swatch = doc.colors.itemByName(swatchName);
        if (!swatch.isValid) {
            swatch = doc.colors.add({
                name: swatchName,
                model: ColorModel.PROCESS,
                space: ColorSpace.RGB,
                colorValue: colorInfo.rgb
            });
        }
        return swatch;
    } catch (colorErr) {
        return fallbackColor;
    }
}

/** Adds an optional selected background behind non-Premium page content. */
function addSelectedPageBackground(page, config) {
    if (!config || config.backgroundColorIndex === undefined || config.backgroundColorIndex < 0) return;
    if (config.templateType === "Premium Magazine Template" || config.templateType === "Premium Magazine Categories Only Template" || config.templateType === "Compact Premium Highlight Template" || config.templateType === "4 Hero + Category Magazine Template" || config.templateType === "Electronics Magazine Template" || config.templateType === "Editorial Modular Template") return;

    try {
        var doc = getParentDocument(page);
        var selectedColor = getPageBackgroundSwatch(doc, config, "Paper");
        var background = page.rectangles.add({
            geometricBounds: page.bounds,
            fillColor: selectedColor,
            strokeWeight: 0
        });
        background.sendToBack();
    } catch (backgroundErr) { }
}

function decoratePage(doc, config, pageNum, isLastPage, dims, targetPage) {
    var page = targetPage || doc.pages[0];
    var isFirstPage = (pageNum === 1);

    addSelectedPageBackground(page, config);

    // Default top margin for header rectangle
    var headerTop = dims.marginSize;

    // A3 First Page special positioning
    if (config.pageSize === "A3" && isFirstPage) {
        // Calculate top from center Y provided by user: Y - (Height / 2)
        // 53.376 - (92.753 / 2) = 6.9995
        headerTop = dims.firstPageHeaderCenterY - (dims.firstPageHeaderHeight / 2);
    }

    // A4 First Page special positioning
    if (config.pageSize === "A4" && isFirstPage) {
        // Calculate top from center Y provided by user: Y - (Height / 2)
        // 39.513 - (65.025 / 2) = 7.0005
        headerTop = dims.firstPageHeaderCenterY - (dims.firstPageHeaderHeight / 2);
    }

    var logoImagePath = "";
    if (config.location.indexOf("Al Quoz") !== -1) logoImagePath = ASSET_PATHS.logos.alQuoz;
    else if (config.location.indexOf("Mango Market 6") !== -1) logoImagePath = ASSET_PATHS.logos.mangoMarket6;

    if (config.location.indexOf("Bazaar") !== -1) {
        decorateBazaarTownMallPage(page, dims, config, isFirstPage, pageNum, isLastPage);
        addPriceTags(page, ASSET_PATHS.tags, dims.tagRightOffset);
        return;
    }

    if (isFirstPage) {
        if (config.location.indexOf("Al Quoz") !== -1 || config.location.indexOf("Mango Market 6") !== -1) {
            decorateAlQuozFirstPage(page, dims, config);
            addPriceTags(page, ASSET_PATHS.tags, dims.tagRightOffset);
            return;
        }

        // ALWAYS add and KEEP header and logo to the first page (Home Page)
        addHeaderRectangle(page, dims.firstPageHeaderWidth, dims.firstPageHeaderHeight, headerTop);
        if (logoImagePath !== "") addLogoToFirstPage(page, dims.logoX, dims.logoY, dims.logoSize, logoImagePath);

        if (config.location.indexOf("Mango Market 6") !== -1) {
            var shopOpensPath = ASSET_PATHS.shopOpens;
            var shopOpensFile = new File(shopOpensPath);
            if (shopOpensFile.exists) {
                var shopRectWidth = 43;
                var shopRectHeight = 15.207;
                var pBounds = page.bounds;
                var cX = (pBounds[1] + pBounds[3]) / 2;
                var rLeft = cX - (dims.firstPageHeaderWidth / 2);
                var rTop = pBounds[0] + headerTop;
                
                var shopRect = page.rectangles.add({
                    geometricBounds: [rTop, rLeft, rTop + shopRectHeight, rLeft + shopRectWidth],
                    strokeWeight: 0,
                    fillColor: "None"
                });
                shopRect.place(shopOpensFile);
                try { shopRect.fit(FitOptions.FILL_PROPORTIONALLY); } catch(e) {}
            }
        }

        var footerFile = getFooterPath(config.location, true, false, pageNum);
        addFooterRectangle(page, dims.firstPageFooterWidth, dims.firstPageFooterHeight, dims.marginSize, footerFile);
        addOfferText(page, dims.offerTextX, dims.offerTextY, dims.offerTextSize, config);
    } else {
        // Only add header rectangle to inner pages if "With Rectangle" is selected
        if (config.headerMode === "With Rectangle") {
            addHeaderRectangle(page, dims.innerPageHeaderWidth, dims.innerPageHeaderHeight, headerTop);
        }
        var footerFile = getFooterPath(config.location, false, isLastPage, pageNum);
        addFooterRectangle(page, dims.otherPageFooterWidth, dims.otherPageFooterHeight, dims.marginSize, footerFile);
    }

    addPriceTags(page, ASSET_PATHS.tags, dims.tagRightOffset);
}

function decorateBazaarTownMallPage(page, dims, config, isFirstPage, pageNum, isLastPage) {
    var doc = getParentDocument(page);
    var pageW = PAGE_WIDTH || 210;
    var pageH = PAGE_HEIGHT || 297;
    if (config.pageSize === "A3") { pageW = 297; pageH = 420; }
    else if (config.pageSize === "A4+") { pageW = 230; pageH = 330; }

    addSelectedPageBackground(page, config);

    if (isFirstPage) {
        // --- COVER / FIRST PAGE (ZERO MARGINS, FLUSH TO EDGES) ---

        // 1. Black Vector Curved Header Polygon
        var poly = page.polygons.add();
        var path = poly.paths[0];

        var curveX = pageW * 0.58;
        var curveY = 73;
        var handleDx = 18;
        var handleDy = 6;

        path.entirePath = [
            [0, 0],
            [0, 84],
            [[curveX - handleDx, curveY + handleDy], [curveX, curveY], [curveX + handleDx, curveY - handleDy]],
            [pageW, 0]
        ];

        poly.fillColor = getCMYKSwatch(doc, "HeaderBlack", COLOR_ORIGINAL_BLACK);
        poly.strokeColor = getSwatch(doc, "None");

        // 2. Bazaar Logo (Bazzaar.ai) at Top-Right (W: 55.071 mm, H: 7.435 mm, shifted 11.701mm left)
        var logoFile = new File("E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\Bazzaar.ai");
        if (logoFile.exists) {
            var logoW = 55.071;
            var logoH = 7.435;
            var logoX2 = (pageW - 8) - 11.701;
            var logoX1 = logoX2 - logoW;
            var logoY1 = 4;
            var logoY2 = logoY1 + logoH;

            var logoFrame = page.rectangles.add({
                geometricBounds: [logoY1 + "mm", logoX1 + "mm", logoY2 + "mm", logoX2 + "mm"],
                strokeWeight: 0,
                fillColor: "None"
            });
            try {
                logoFrame.place(logoFile);
                logoFrame.fit(FitOptions.PROPORTIONALLY);
            } catch (e) {}
        }

        // 3. "1 to 10" Badge Graphic (1 to 10.ai) on Right Overlap (W: 76.096 mm, H: 68.997 mm, shifted 4.583mm down & 6.84mm left)
        var badgeFile = new File("E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\new\\1 to 10.ai");
        if (badgeFile.exists) {
            var badgeW = 76.096;
            var badgeH = 68.997;
            var badgeX2 = (pageW - 8) - 6.84;
            var badgeX1 = badgeX2 - badgeW;
            var badgeY1 = 12 + 4.583;
            var badgeY2 = badgeY1 + badgeH;

            var badgeFrame = page.rectangles.add({
                geometricBounds: [badgeY1 + "mm", badgeX1 + "mm", badgeY2 + "mm", badgeX2 + "mm"],
                strokeWeight: 0,
                fillColor: "None"
            });
            try {
                badgeFrame.place(badgeFile);
                badgeFrame.fit(FitOptions.PROPORTIONALLY);
                badgeFrame.bringToFront();
            } catch (e) {}
        }

        // 4. Vertical Red "Offer Valid" Date Text on Right Side (2-line layout, exact 11pt, 90 deg rotated)
        var dateVal = (config && config.offerText && config.offerText !== "")
            ? config.offerText
            : "2026 Jan 02nd to 04th only";

        if (dateVal.indexOf("Offer valid from:") === 0) {
            dateVal = dateVal.substring("Offer valid from:".length).replace(/^\s+/, "");
        }

        var offerDateStr = "Offer valid from:\r" + dateVal;

        var offerDateFrame = page.textFrames.add();
        // Unrotated bounds centered at Y:135mm, X:196mm with W:80mm, H:18mm
        // Rotated 90 deg -> Y:95mm to 175mm (right beside badge coins), X:187mm to 205mm (perfect 2-line width!)
        offerDateFrame.geometricBounds = ["126mm", "156mm", "144mm", "236mm"];

        // Set rotation FIRST so formatting is applied to the final rotated state
        try { offerDateFrame.rotationAngle = 90; } catch (rotErr) {}

        offerDateFrame.contents = offerDateStr;

        // Set 11pt size and 13pt leading directly on parentStory and paragraphs using explicit "pt" strings
        var redColor = getCMYKSwatch(doc, "OfferRed", COLOR_OFFER_RED);
        offerDateFrame.parentStory.pointSize = "11 pt";
        offerDateFrame.parentStory.leading = "13 pt";
        offerDateFrame.parentStory.fillColor = redColor;
        offerDateFrame.parentStory.justification = Justification.LEFT_ALIGN;
        try { offerDateFrame.parentStory.appliedFont = app.fonts.itemByName(PRICE_FONT_NAME + "\t" + PRICE_FONT_STYLE); } catch (e) {}

        for (var pIdx = 0; pIdx < offerDateFrame.paragraphs.length; pIdx++) {
            var pItem = offerDateFrame.paragraphs[pIdx];
            pItem.pointSize = "11 pt";
            pItem.leading = "13 pt";
            pItem.fillColor = redColor;
            pItem.justification = Justification.LEFT_ALIGN;
        }

        // 4. First Page Footer (W: 210 mm, H: 25.63 mm, FLUSH TO BOTTOM)
        var footerFile = new File("E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\new\\Front Page Footer.ai");
        var footerH = 25.63;
        var footerY1 = pageH - footerH;
        var footerFrame = page.rectangles.add({
            geometricBounds: [footerY1, 0, pageH, pageW],
            strokeWeight: 0,
            fillColor: "None"
        });
        if (footerFile.exists) {
            try {
                footerFrame.place(footerFile);
                footerFrame.fit(FitOptions.FILL_PROPORTIONALLY);
            } catch (e) {}
        }
    } else {
        // --- INNER PAGES (PAGE 2+) (ZERO MARGINS FOR HEADER & FOOTER) ---

        // 1. Inner Page Header (W: 210 mm, H: 24.5 mm, FLUSH TO TOP)
        var innerHeaderFile = new File("E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\new\\Inner Footer Header.ai");
        var headerH = 24.5;
        var headerFrame = page.rectangles.add({
            geometricBounds: [0, 0, headerH, pageW],
            strokeWeight: 0,
            fillColor: "None"
        });
        if (innerHeaderFile.exists) {
            try {
                headerFrame.place(innerHeaderFile);
                headerFrame.fit(FitOptions.FILL_PROPORTIONALLY);
            } catch (e) {}
        }

        // 2. Inner Page Footer (W: 210 mm, H: 22.248 mm, FLUSH TO BOTTOM)
        var innerFooterFile = new File("E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\new\\Inner Footer.ai");
        var footerH = 22.248;
        var footerY1 = pageH - footerH;
        var footerFrame = page.rectangles.add({
            geometricBounds: [footerY1, 0, pageH, pageW],
            strokeWeight: 0,
            fillColor: "None"
        });
        if (innerFooterFile.exists) {
            try {
                footerFrame.place(innerFooterFile);
                footerFrame.fit(FitOptions.FILL_PROPORTIONALLY);
            } catch (e) {}
        }
    }
}

function generateFixedTemplates(config) {
    var startPage = config.mode === "single" ? config.pageNum : 1;
    var endPage = config.mode === "single" ? config.pageNum : (startPage + config.pageNum - 1);
    var dims = getTemplateDimensions(config);

    for (var i = startPage; i <= endPage; i++) {
        var isFirstPage = (i === 1);
        var docPreset = getDocumentPreset(config, isFirstPage);
        var doc = app.documents.add(true, docPreset);
        docPreset.remove();
        doc.name = "Page-" + i;
        doc.viewPreferences.horizontalMeasurementUnits = MeasurementUnits.MILLIMETERS;
        doc.viewPreferences.verticalMeasurementUnits = MeasurementUnits.MILLIMETERS;

        applyBleeds(doc, config, i);
        setupEnvironment(doc);

        var isLastPage = false;
        if (config.mode === "single") {
            isLastPage = config.isLastPage;
        } else {
            isLastPage = (i === endPage);
        }

        decoratePage(doc, config, i, isLastPage, dims, doc.pages[0]);

        var headerHeight = isFirstPage ? dims.firstPageHeaderHeight : dims.innerPageHeaderHeight;
        var footerHeight = isFirstPage ? dims.firstPageFooterHeight : dims.otherPageFooterHeight;

        // Use conditional top margins for Page 1
        var currentMarginTop = dims.marginSize;
        if (isFirstPage) {
            if (dims.firstPageProductTop) {
                currentMarginTop = dims.firstPageProductTop;
                headerHeight = 0;
            } else if (config.pageSize === "A3") {
                currentMarginTop = dims.productAreaTopA3 || 101;
            } else if (config.pageSize === "A4") {
                currentMarginTop = dims.productAreaTopA4 || 72;
            }
        }

        if (config.pageSize.indexOf("A4") === 0) {
            add18ProductsGrid(doc, headerHeight, footerHeight, dims.marginSize, dims.firstPageProductTop ? false : (config.headerMode === "With Rectangle"), currentMarginTop, config);
        } else if (config.pageSize === "A3") {
            var is29 = (config.templateType.indexOf("29") !== -1);
            addProductsGridA3(doc, headerHeight, footerHeight, dims.marginSize, dims.firstPageProductTop ? false : (config.headerMode === "With Rectangle"), is29, currentMarginTop, config);
        }
    }
}

function generateAutoFit(config) {
    var startPage = config.mode === "single" ? config.pageNum : 1;
    var dims = getTemplateDimensions(config);

    // Check if the very first page of the doc (startPage) is Page 1
    var isFirstPageOfDoc = (startPage === 1);
    var docPreset = getDocumentPreset(config, isFirstPageOfDoc);
    var doc = app.documents.add(true, docPreset);
    docPreset.remove();

    if (config.mode === "single") {
        doc.name = "Page-" + startPage;
    } else {
        doc.name = "Auto-Fit Flyer";
    }

    applyBleeds(doc, config, startPage);
    setupEnvironment(doc);

    var productsProcessed = 0;
    var currentPageIndex = 0;
    var totalPages = config.mode === "multiple" ? Math.max(1, config.pageNum) : 1;

    while (currentPageIndex < totalPages) {
        var actualPageNum = startPage + currentPageIndex;
        var isFirst = (actualPageNum === 1);

        if (doc.pages.length <= currentPageIndex) {
            var newPage = doc.pages.add();
            // Reset top margin for non-first pages if A3 or A4 had a special first page margin
            if (!isFirst) {
                if (config.pageSize === "A3" || config.pageSize === "A4") {
                    try {
                        newPage.marginPreferences.top = dims.marginSize;
                    } catch (e) { }
                }
            }
        }
        var page = doc.pages.item(currentPageIndex);

        var productsLeft = globalProductData.length - productsProcessed;
        var pagesRemaining = totalPages - currentPageIndex;
        var productsThisPage = productsLeft > 0 ? Math.ceil(productsLeft / pagesRemaining) : 0;
        var pageEndIndex = productsProcessed + productsThisPage;

        var isLast = config.mode === "single" ? config.isLastPage : (currentPageIndex === totalPages - 1);

        decoratePage(doc, config, actualPageNum, isLast, dims, page);

        var headerHeight = isFirst ? dims.firstPageHeaderHeight : dims.innerPageHeaderHeight;
        var footerHeight = isFirst ? dims.firstPageFooterHeight : dims.otherPageFooterHeight;

        if (config.headerMode === "Without Rectangle") {
            headerHeight = -1;
        }

        // Use conditional top margins for Page 1
        var currentMarginTop = dims.marginSize;
        if (isFirst) {
            if (dims.firstPageProductTop) {
                currentMarginTop = dims.firstPageProductTop;
                headerHeight = 0;
            } else if (config.pageSize === "A3") {
                currentMarginTop = dims.productAreaTopA3 || 101;
            } else if (config.pageSize === "A4") {
                currentMarginTop = dims.productAreaTopA4 || 72;
            }
        }

        MARGIN_LEFT = dims.marginSize;
        MARGIN_RIGHT = dims.marginSize;
        MARGIN_TOP = currentMarginTop + headerHeight + 1;
        MARGIN_BOTTOM = dims.marginSize + footerHeight + 1;

        var availableW = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT;
        var availableH = PAGE_HEIGHT - MARGIN_TOP - MARGIN_BOTTOM;
        var gap = 0.8;

        if (productsThisPage <= 0) {
            currentPageIndex++;
            continue;
        }

        var IDEAL_RATIO = 0.8;
        var rows = Math.ceil(Math.sqrt(productsThisPage));
        var baseCols = Math.floor(productsThisPage / rows);
        var extra = productsThisPage % rows;

        var rowPattern = [];
        for (var r = 0; r < rows; r++) {
            rowPattern.push(baseCols + (r >= rows - extra ? 1 : 0));
        }

        var cardHeight = (availableH - (rows - 1) * gap) / rows;

        for (var r = 0; r < rows; r++) {
            var colsThisRow = rowPattern[r];
            var cardWidth = (availableW - (colsThisRow - 1) * gap) / colsThisRow;

            // Enforce minimum proportion based on user rules
            if (cardWidth < cardHeight * 0.6) {
                cardWidth = cardHeight * IDEAL_RATIO;
            }

            var y1 = MARGIN_TOP + r * (cardHeight + gap);
            var y2 = y1 + cardHeight;

            for (var c = 0; c < colsThisRow; c++) {
                if (productsProcessed >= globalProductData.length) break;
                if (productsProcessed >= pageEndIndex) break;

                var x1 = MARGIN_LEFT + c * (cardWidth + gap);
                var x2 = x1 + cardWidth;

                createProductCard(page, [y1, x1, y2, x2], globalProductData[productsProcessed], cardWidth, cardHeight, config);
                productsProcessed++;
            }
        }

        currentPageIndex++;
    }

    globalProductIndex = productsProcessed;
}

function generateHeroAutoFit(config, heroData) {
    var startPage = config.mode === "single" ? config.pageNum : 1;
    var dims = getTemplateDimensions(config);

    var isFirstPageOfDoc = (startPage === 1);
    var docPreset = getDocumentPreset(config, isFirstPageOfDoc);
    var doc = app.documents.add(true, docPreset);
    docPreset.remove();

    if (config.mode === "single") {
        doc.name = "Page-" + startPage;
    } else {
        doc.name = "Hero Auto-Fit Flyer";
    }

    applyBleeds(doc, config, startPage);
    setupEnvironment(doc);

    var page = doc.pages.item(0);
    var isLast = config.mode === "single" ? config.isLastPage : true;

    decoratePage(doc, config, startPage, isLast, dims, page);

    var isFirst = (startPage === 1);
    var headerHeight = isFirst ? dims.firstPageHeaderHeight : dims.innerPageHeaderHeight;
    var footerHeight = isFirst ? dims.firstPageFooterHeight : dims.otherPageFooterHeight;

    if (config.headerMode === "Without Rectangle") {
        headerHeight = -1;
    }

        var currentMarginTop = dims.marginSize;
        if (isFirst) {
            if (dims.firstPageProductTop) {
                currentMarginTop = dims.firstPageProductTop;
                headerHeight = 0;
            } else if (config.pageSize === "A3") {
                currentMarginTop = dims.productAreaTopA3 || 101;
            } else if (config.pageSize === "A4") {
                currentMarginTop = dims.productAreaTopA4 || 72;
        }
    }

    MARGIN_LEFT = dims.marginSize;
    MARGIN_RIGHT = dims.marginSize;
    MARGIN_TOP = currentMarginTop + headerHeight + 1;
    MARGIN_BOTTOM = dims.marginSize + footerHeight + 1;

    var availableW = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT;
    var availableH = PAGE_HEIGHT - MARGIN_TOP - MARGIN_BOTTOM;
    var gap = config.pageSize === "A3" ? 4 : 3;
    var resources = setupPremiumMagazineResources(doc, config);
    var heroConfig = {};
    for (var heroConfigKey in config) {
        if (config.hasOwnProperty(heroConfigKey)) heroConfig[heroConfigKey] = config[heroConfigKey];
    }
    heroConfig.cardStrokeMode = "Without Stroke";
    heroConfig.premiumImagePriority = true;
    heroConfig.referenceOfferShadow = true;

    var heroAreaH = Math.max(availableH * 0.34, config.pageSize === "A3" ? 105 : 72);
    heroAreaH = Math.min(heroAreaH, availableH * 0.43);
    var heroTop = MARGIN_TOP;
    var heroBottom = heroTop + heroAreaH;

    drawHeroAutoFitShowcaseBackground(page, [heroTop, MARGIN_LEFT, heroBottom, PAGE_WIDTH - MARGIN_RIGHT], resources);

    var heroCardGap = 3;
    var outerW = availableW * 0.34;
    var midW = availableW - (outerW * 2) - (heroCardGap * 2);
    var midX1 = MARGIN_LEFT + outerW + heroCardGap;
    var midX2 = midX1 + midW;
    var rightX1 = PAGE_WIDTH - MARGIN_RIGHT - outerW;
    var middleCardH = (heroAreaH - heroCardGap) / 2;
    var heroBoundsList = [
        [heroTop, MARGIN_LEFT, heroBottom, MARGIN_LEFT + outerW],
        [heroTop, midX1, heroTop + middleCardH, midX2],
        [heroTop + middleCardH + heroCardGap, midX1, heroBottom, midX2],
        [heroTop, rightX1, heroBottom, PAGE_WIDTH - MARGIN_RIGHT]
    ];

    for (var heroIndex = 0; heroIndex < heroData.length && heroIndex < heroBoundsList.length; heroIndex++) {
        drawHeroAutoFitProduct(page, heroBoundsList[heroIndex], heroData[heroIndex], heroIndex, resources, heroConfig);
    }

    var productsLeft = globalProductData.length;
    if (productsLeft === 0) {
        globalProductIndex = heroData.length;
        return;
    }

    var heroToLowerGap = 3;
    var lowerProductGap = 1.5;
    var gridTop = heroBottom + heroToLowerGap;
    var gridBottom = PAGE_HEIGHT - MARGIN_BOTTOM;
    var gridH = gridBottom - gridTop;
    if (gridH <= 8) {
        globalProductIndex = heroData.length;
        addWarning("No safe room left below hero area for remaining Hero Auto-Fit products.");
        return;
    }

    var normalConfig = {};
    for (var normalConfigKey in config) {
        if (config.hasOwnProperty(normalConfigKey)) normalConfig[normalConfigKey] = config[normalConfigKey];
    }
    normalConfig.cardStrokeMode = "With Stroke";
    normalConfig.heroAutoFitLowerCardStyle = false;
    normalConfig.heroAutoFitLowerOptimizeSpace = true;
    if ((productsLeft === 13 || productsLeft === 14) && (!config || !config.pageSize || config.pageSize === "A4")) {
        var colPattern = productsLeft === 13 ? [3, 3, 3, 4] : [3, 4, 4, 3];
        var numCols = colPattern.length;
        var colWidth = (availableW - (numCols - 1) * lowerProductGap) / numCols;
        var pIdx = 0;
        for (var c = 0; c < numCols; c++) {
            var itemsInCol = colPattern[c];
            var colCardHeight = (gridH - (itemsInCol - 1) * lowerProductGap) / itemsInCol;
            var x1 = MARGIN_LEFT + c * (colWidth + lowerProductGap);
            var x2 = x1 + colWidth;
            for (var r = 0; r < itemsInCol; r++) {
                if (pIdx >= productsLeft) break;
                var y1 = gridTop + r * (colCardHeight + lowerProductGap);
                var y2 = y1 + colCardHeight;
                createProductCard(page, [y1, x1, y2, x2], globalProductData[pIdx], colWidth, colCardHeight, normalConfig);
                pIdx++;
            }
        }
        globalProductIndex = heroData.length + pIdx;
        try { arrangePremiumMagazineLayerStack(resources.layers); } catch (layerOrderErr) { }
        return;
    }

    var rowPattern = buildHeroAutoFitLowerRowPattern(productsLeft, availableW, gridH, lowerProductGap, config ? config.pageSize : undefined);
    var rows = rowPattern.length;
    var cardHeight = (gridH - (rows - 1) * lowerProductGap) / rows;

    var pIdx = 0;
    for (var r = 0; r < rows; r++) {
        var y1 = gridTop + r * (cardHeight + lowerProductGap);
        var y2 = y1 + cardHeight;
        var remainingThisRow = productsLeft - pIdx;
        var colsThisRow = Math.min(rowPattern[r], remainingThisRow);
        if (colsThisRow === 0) continue;
        var rowCardWidth = (availableW - (colsThisRow - 1) * lowerProductGap) / colsThisRow;
        var startX = MARGIN_LEFT;

        for (var c = 0; c < colsThisRow; c++) {
            if (pIdx >= productsLeft) break;

            var x1 = startX + c * (rowCardWidth + lowerProductGap);
            var x2 = x1 + rowCardWidth;

            createProductCard(page, [y1, x1, y2, x2], globalProductData[pIdx], rowCardWidth, cardHeight, normalConfig);
            pIdx++;
        }
    }

    globalProductIndex = heroData.length + pIdx;
    try { arrangePremiumMagazineLayerStack(resources.layers); } catch (layerOrderErr) { }
}

function findHeroAutoFitGrid(productCount, availableW, availableH, gap) {
    var best = null;
    for (var cols = 2; cols <= 6; cols++) {
        var rows = Math.ceil(productCount / cols);
        var cardW = (availableW - (cols - 1) * gap) / cols;
        var cardH = (availableH - (rows - 1) * gap) / rows;
        if (cardW <= 0 || cardH <= 0) continue;
        var ratio = cardW / Math.max(1, cardH);
        var ratioPenalty = Math.abs(ratio - 0.82);
        var areaScore = cardW * cardH;
        var emptySlots = rows * cols - productCount;
        var score = areaScore - ratioPenalty * 140 - emptySlots * 12;
        if (!best || score > best.score) {
            best = { cols: cols, rows: rows, score: score };
        }
    }
    if (!best) best = { cols: 2, rows: Math.ceil(productCount / 2), score: 0 };
    return best;
}

function buildHeroAutoFitLowerRowPattern(productCount, availableW, availableH, gap, pageSize) {
    var count = Math.max(0, productCount || 0);
    if (count <= 0) return [];
    if (count === 11 && (!pageSize || pageSize === "A4")) return [3, 4, 4];
    if (count === 12 && (!pageSize || pageSize === "A4")) return [4, 4, 4];
    if (count === 12) return [4, 4, 4];
    if (count === 18) return [4, 4, 5, 5];
    if (count === 21 && pageSize === "A3") return [5, 5, 5, 6];
    if (count === 28) return [5, 5, 6, 6, 6];
    if (count === 31 && pageSize === "A3") return [6, 6, 6, 6, 7];

    var best = null;
    var minRows = Math.max(1, Math.floor(Math.sqrt(count)) - 2);
    var maxRows = Math.min(count, Math.ceil(Math.sqrt(count)) + 6);
    for (var rows = minRows; rows <= maxRows; rows++) {
        var baseCols = Math.floor(count / rows);
        var extra = count % rows;
        if (baseCols <= 0) continue;

        var pattern = [];
        for (var r = 0; r < rows; r++) {
            pattern.push(baseCols + (r >= rows - extra ? 1 : 0));
        }

        var rowH = (availableH - (rows - 1) * gap) / rows;
        if (rowH <= 0) continue;

        var worstRatioPenalty = 0;
        var totalRatioPenalty = 0;
        var minArea = 999999;
        var maxEmptyPenalty = rows * Math.max(0, pattern[rows - 1] - pattern[0]) * 5;
        for (var i = 0; i < pattern.length; i++) {
            var cols = pattern[i];
            var cardW = (availableW - (cols - 1) * gap) / cols;
            if (cardW <= 0) {
                totalRatioPenalty += 9999;
                continue;
            }
            var ratio = cardW / rowH;
            var penalty = getHeroAutoFitLowerAspectPenalty(ratio);
            totalRatioPenalty += penalty;
            if (penalty > worstRatioPenalty) worstRatioPenalty = penalty;
            var area = cardW * rowH;
            if (area < minArea) minArea = area;
        }

        var score = minArea - totalRatioPenalty * 220 - worstRatioPenalty * 160 - maxEmptyPenalty;
        if (!best || score > best.score) best = { pattern: pattern, score: score };
    }

    if (best) return best.pattern;
    return [count];
}

function getHeroAutoFitLowerAspectPenalty(ratio) {
    var targets = [1, 4 / 3, 3 / 2, 3 / 4, 2 / 3];
    var best = 999;
    for (var i = 0; i < targets.length; i++) {
        var penalty = Math.abs(ratio - targets[i]);
        if (penalty < best) best = penalty;
    }
    return best;
}

function drawHeroAutoFitShowcaseBackground(page, bounds, resources) {
    var backgroundItems = [];
    try {
        var panel = page.rectangles.add({
            geometricBounds: bounds,
            fillColor: resources.colors.panel,
            strokeWeight: 0
        });
        panel.itemLayer = resources.layers.background;
        applyMagazineCorner(panel, 5);
        try { panel.transparencySettings.blendingSettings.opacity = 70; } catch (opacityErr) { }
        backgroundItems.push(panel);
    } catch (panelErr) { }

    try {
        var glow = page.ovals.add({
            geometricBounds: [bounds[0] - 12, bounds[1] + (bounds[3] - bounds[1]) * 0.40, bounds[0] + 24, bounds[3] + 8],
            fillColor: resources.colors.gold,
            strokeWeight: 0
        });
        glow.itemLayer = resources.layers.background;
        try { glow.transparencySettings.blendingSettings.opacity = 18; } catch (glowOpacityErr) { }
        backgroundItems.push(glow);
    } catch (glowErr) { }

    try {
        if (backgroundItems.length > 1) {
            var bgGroup = page.groups.add(backgroundItems);
            bgGroup.itemLayer = resources.layers.background;
            bgGroup.sendToBack();
        } else if (backgroundItems.length === 1) {
            backgroundItems[0].sendToBack();
        }
    } catch (groupErr) {
        for (var i = 0; i < backgroundItems.length; i++) {
            try { backgroundItems[i].sendToBack(); } catch (sendErr) { }
        }
    }
}

function drawHeroAutoFitProduct(page, bounds, product, index, resources, heroConfig) {
    var accentColors = [resources.colors.green, resources.colors.orange, resources.colors.pink, resources.colors.gold];
    var accent = accentColors[index % accentColors.length];
    try {
        var stage = page.rectangles.add({
            geometricBounds: bounds,
            fillColor: index === 0 ? resources.colors.cardAlt : resources.colors.card,
            strokeWeight: "0.55 pt",
            strokeColor: accent
        });
        stage.itemLayer = resources.layers.panels;
        applyMagazineCorner(stage, index === 0 ? 5 : 4);
        applyMagazineShadow(stage, index === 0 ? 18 : 13, index === 0 ? 2 : 1.4, index === 0 ? 5 : 3.5);
        stage.sendToBack();
    } catch (stageErr) { }

    var inset = index === 0 ? 1.2 : 0.9;
    var contentBounds = [bounds[0] + inset, bounds[1] + inset, bounds[2] - inset, bounds[3] - inset];
    createProductCard(page, contentBounds, product, contentBounds[3] - contentBounds[1], contentBounds[2] - contentBounds[0], heroConfig);
}

/**
 * Enables Compact mode while reusing the existing Premium page engine.
 */
function createCompactHighlightLayout(config, highlightedData, remainingData) {
    var compactConfig = {};
    for (var configKey in config) {
        if (config.hasOwnProperty(configKey)) compactConfig[configKey] = config[configKey];
    }
    compactConfig.compactPremium = true;
    createPremiumHighlightLayout(compactConfig, highlightedData, remainingData);
}

/**
 * Generates the Premium templates without changing any existing template path.
 * Page decoration and product rendering are delegated to the existing helpers.
 */
function createPremiumHighlightLayout(config, highlightedData, remainingData) {
    var isCompactPremium = config.compactPremium === true;
    var startPage = config.mode === "single" ? config.pageNum : 1;
    var totalPages = config.mode === "multiple" ? Math.max(1, config.pageNum) : 1;
    var dims = getTemplateDimensions(config);
    var isFirstPageOfDoc = startPage === 1;
    var docPreset = getDocumentPreset(config, isFirstPageOfDoc);
    var doc = app.documents.add(true, docPreset);
    docPreset.remove();
    doc.name = "Page-" + startPage;

    applyBleeds(doc, config, startPage);
    setupEnvironment(doc);

    var premiumConfig = {};
    for (var configKey in config) {
        if (config.hasOwnProperty(configKey)) premiumConfig[configKey] = config[configKey];
    }
    premiumConfig.cardStrokeMode = "Without Stroke";

    var creamColor;
    var heroCardColor;
    var featureCardColor;
    var accentColor;
    try {
        var creamName = isCompactPremium ? "CompactPremiumCream" : "PremiumCream";
        var creamValue = isCompactPremium ? [255, 249, 244] : [255, 248, 243];
        creamColor = doc.colors.itemByName(creamName);
        if (!creamColor.isValid) {
            creamColor = doc.colors.add({
                name: creamName,
                model: ColorModel.PROCESS,
                space: ColorSpace.RGB,
                colorValue: creamValue
            });
        }

        heroCardColor = doc.colors.itemByName("PremiumHeroCream");
        if (!heroCardColor.isValid) {
            heroCardColor = doc.colors.add({
                name: "PremiumHeroCream",
                model: ColorModel.PROCESS,
                space: ColorSpace.RGB,
                colorValue: [255, 242, 228]
            });
        }

        featureCardColor = doc.colors.itemByName("PremiumFeatureCream");
        if (!featureCardColor.isValid) {
            featureCardColor = doc.colors.add({
                name: "PremiumFeatureCream",
                model: ColorModel.PROCESS,
                space: ColorSpace.RGB,
                colorValue: [255, 251, 247]
            });
        }

        accentColor = doc.colors.itemByName("PremiumAccent");
        if (!accentColor.isValid) {
            accentColor = doc.colors.add({
                name: "PremiumAccent",
                model: ColorModel.PROCESS,
                space: ColorSpace.RGB,
                colorValue: [230, 122, 32]
            });
        }
    } catch (creamErr) {
        creamColor = "Paper";
        heroCardColor = "Paper";
        featureCardColor = "Paper";
        accentColor = "OfferRed";
    }

    creamColor = getPageBackgroundSwatch(doc, config, creamColor);

    var premiumGap = isCompactPremium ? 4 : (config.pageSize === "A3" ? 8 : (config.pageSize === "A4+" ? 7 : 6));
    var cornerRadius = 2.6458; // 10px at 96ppi, expressed in millimeters.
    var shadowScale = config.pageSize === "A3" ? 1.25 : (config.pageSize === "A4+" ? 1.1 : 1);
    var remainingIndex = 0;

    // Calculates the product rectangle below the existing header and above the footer.
    function getContentArea(actualPageNum) {
        var firstPage = actualPageNum === 1;
        var top = dims.marginSize;
        if (firstPage) {
            top += dims.firstPageHeaderHeight + 1;
        } else if (config.headerMode === "With Rectangle") {
            top += dims.innerPageHeaderHeight + 1;
        }

        var footerHeight = firstPage ? dims.firstPageFooterHeight : dims.otherPageFooterHeight;
        return {
            top: top,
            left: dims.marginSize,
            bottom: PAGE_HEIGHT - dims.marginSize - footerHeight - 1,
            right: PAGE_WIDTH - dims.marginSize
        };
    }

    // Adds the cream page background behind all existing page decorations.
    function addPremiumBackground(page) {
        try {
            var pageBackground = page.rectangles.add({
                geometricBounds: page.bounds,
                fillColor: creamColor,
                strokeWeight: 0
            });
            pageBackground.sendToBack();
        } catch (backgroundErr) { }
    }

    // Adds Premium-only card chrome, then delegates all content to createProductCard().
    function drawPremiumCard(page, bounds, product, cardRole) {
        try {
            var backingFill = "CardWhite";
            if (!isCompactPremium && cardRole === "hero") backingFill = heroCardColor;
            else if (!isCompactPremium && cardRole === "feature") backingFill = featureCardColor;

            var useHeroAccent = !isCompactPremium && cardRole === "hero";

            var backing = page.rectangles.add({
                geometricBounds: bounds,
                fillColor: backingFill,
                strokeWeight: useHeroAccent ? "0.75 pt" : 0,
                strokeColor: useHeroAccent ? accentColor : "None"
            });
            backing.topLeftCornerOption = CornerOptions.ROUNDED_CORNER;
            backing.topRightCornerOption = CornerOptions.ROUNDED_CORNER;
            backing.bottomLeftCornerOption = CornerOptions.ROUNDED_CORNER;
            backing.bottomRightCornerOption = CornerOptions.ROUNDED_CORNER;
            backing.topLeftCornerRadius = cornerRadius;
            backing.topRightCornerRadius = cornerRadius;
            backing.bottomLeftCornerRadius = cornerRadius;
            backing.bottomRightCornerRadius = cornerRadius;

            try {
                var shadow = backing.transparencySettings.dropShadowSettings;
                shadow.mode = ShadowMode.DROP;
                shadow.blendMode = BlendMode.MULTIPLY;
                shadow.opacity = 12;
                shadow.xOffset = "0 mm";
                shadow.yOffset = (2 * shadowScale) + " pt";
                shadow.size = (5 * shadowScale) + " pt";
                shadow.spread = 0;
                shadow.noise = 0;
            } catch (shadowErr) { }
        } catch (backingErr) { }

        var premiumCardConfig = {};
        for (var premiumCardConfigKey in premiumConfig) {
            if (premiumConfig.hasOwnProperty(premiumCardConfigKey)) premiumCardConfig[premiumCardConfigKey] = premiumConfig[premiumCardConfigKey];
        }
        premiumCardConfig.magazineTemplateProduct = true;
        premiumCardConfig.magazineProductRole = cardRole;
        premiumCardConfig.compactPremiumProduct = isCompactPremium;

        createProductCard(
            page,
            bounds,
            product,
            bounds[3] - bounds[1],
            bounds[2] - bounds[0],
            premiumCardConfig
        );
    }

    for (var pageIndex = 0; pageIndex < totalPages; pageIndex++) {
        var actualPageNum = startPage + pageIndex;
        if (doc.pages.length <= pageIndex) doc.pages.add();
        var page = doc.pages.item(pageIndex);
        var isLast = config.mode === "single" ? config.isLastPage : pageIndex === totalPages - 1;

        addPremiumBackground(page);
        decoratePage(doc, config, actualPageNum, isLast, dims, page);

        var contentArea = getContentArea(actualPageNum);
        var gridArea = {
            top: contentArea.top,
            left: contentArea.left,
            bottom: contentArea.bottom,
            right: contentArea.right
        };
        var productsLeft = remainingData.length - remainingIndex;
        var pagesLeft = totalPages - pageIndex;
        var compactProductsThisPage = productsLeft;
        if (isCompactPremium && pagesLeft > 1 && productsLeft > 0) {
            compactProductsThisPage = Math.ceil(productsLeft / pagesLeft);
        }

        if (pageIndex === 0) {
            var availableHeight = contentArea.bottom - contentArea.top;
            var highlightHeight;
            var highlightBottom;

            if (isCompactPremium) {
                highlightHeight = compactProductsThisPage > 0 ? Math.min(availableHeight, PAGE_HEIGHT * 0.30) : availableHeight;
                highlightBottom = contentArea.top + highlightHeight;
                var compactWidth = contentArea.right - contentArea.left;
                var compactHeroWidth = (compactWidth - premiumGap) * 0.36;
                var compactHeroBounds = [
                    contentArea.top,
                    contentArea.left,
                    highlightBottom,
                    contentArea.left + compactHeroWidth
                ];
                var compactFeatureBounds = [];
                var featureAreaLeft = compactHeroBounds[3] + premiumGap;
                var featureWidth = (contentArea.right - featureAreaLeft - premiumGap) / 2;
                var featureHeight = (highlightHeight - premiumGap) / 2;
                var featureColumnTwo = featureAreaLeft + featureWidth + premiumGap;
                var featureRowTwo = contentArea.top + featureHeight + premiumGap;

                compactFeatureBounds.push([contentArea.top, featureAreaLeft, contentArea.top + featureHeight, featureAreaLeft + featureWidth]);
                compactFeatureBounds.push([contentArea.top, featureColumnTwo, contentArea.top + featureHeight, contentArea.right]);
                compactFeatureBounds.push([featureRowTwo, featureAreaLeft, highlightBottom, featureAreaLeft + featureWidth]);
                compactFeatureBounds.push([featureRowTwo, featureColumnTwo, highlightBottom, contentArea.right]);

                placeHero(page, compactHeroBounds, highlightedData[0], premiumConfig, drawPremiumCard);
                placeFeatures(page, compactFeatureBounds, highlightedData.slice(1), premiumConfig, drawPremiumCard);
            } else {
                highlightHeight = remainingData.length > 0 ? availableHeight * 0.52 : availableHeight;
                var minimumHighlightHeight = premiumGap * 3 + 42 * shadowScale;
                if (highlightHeight < minimumHighlightHeight) highlightHeight = minimumHighlightHeight;
                if (highlightHeight > availableHeight) highlightHeight = availableHeight;

                highlightBottom = contentArea.top + highlightHeight;
                var highlightWidth = contentArea.right - contentArea.left;
                var heroWidth = (highlightWidth - premiumGap) * 0.40;
                var heroBounds = [
                    contentArea.top,
                    contentArea.left,
                    highlightBottom,
                    contentArea.left + heroWidth
                ];
                var featureBounds = {
                    top: contentArea.top,
                    left: heroBounds[3] + premiumGap,
                    bottom: highlightBottom,
                    right: contentArea.right
                };

                placeHeroCard(page, heroBounds, highlightedData[0], premiumConfig, drawPremiumCard);
                placeFeatureCards(page, featureBounds, highlightedData.slice(1), premiumGap, premiumConfig, drawPremiumCard);
            }

            gridArea.top = highlightBottom + premiumGap;
            if (gridArea.top > gridArea.bottom) gridArea.top = gridArea.bottom;
        }

        var productsThisPage = isCompactPremium ? compactProductsThisPage : productsLeft;

        if (!isCompactPremium && pagesLeft > 1 && productsLeft > 0) {
            var currentAreaWeight = Math.max(1, (gridArea.right - gridArea.left) * (gridArea.bottom - gridArea.top));
            var nextArea = getContentArea(actualPageNum + 1);
            var futureAreaWeight = Math.max(1, (nextArea.right - nextArea.left) * (nextArea.bottom - nextArea.top));
            var totalAreaWeight = currentAreaWeight + futureAreaWeight * (pagesLeft - 1);
            productsThisPage = Math.round(productsLeft * currentAreaWeight / totalAreaWeight);
            if (productsThisPage < 1) productsThisPage = 1;
            var maxForThisPage = productsLeft - (pagesLeft - 1);
            if (productsThisPage > maxForThisPage) productsThisPage = Math.max(0, maxForThisPage);
        }

        if (productsThisPage > 0 && gridArea.bottom > gridArea.top && gridArea.right > gridArea.left) {
            if (isCompactPremium) {
                remainingIndex = placeRemainingProducts(page, gridArea, remainingData, remainingIndex, productsThisPage, premiumGap, premiumConfig, drawPremiumCard);
            } else {
                remainingIndex = placeRemainingGrid(page, gridArea, remainingData, remainingIndex, productsThisPage, premiumGap, premiumConfig, drawPremiumCard);
            }
        }
    }

    globalProductIndex = highlightedData.length + remainingIndex;
}

function getDecoratedContentArea(config, dims, actualPageNum) {
    var firstPage = actualPageNum === 1;
    var top = dims.marginSize;
    if (firstPage) {
        top += dims.firstPageHeaderHeight + 1;
    } else if (config.headerMode === "With Rectangle") {
        top += dims.innerPageHeaderHeight + 1;
    }

    var footerHeight = firstPage ? dims.firstPageFooterHeight : dims.otherPageFooterHeight;
    // Keep a clearly visible breathing space above the footer in the two
    // full magazine layouts. The Compact Premium layout retains its tighter
    // original spacing.
    var footerProductGap = 1;
    if (config.templateType === "Premium Magazine Template" || config.templateType === "Premium Magazine Categories Only Template" || config.templateType === "4 Hero + Category Magazine Template" || config.templateType === "Electronics Magazine Template") {
        footerProductGap = 3;
    }
    return {
        top: top,
        left: dims.marginSize,
        bottom: PAGE_HEIGHT - dims.marginSize - footerHeight - footerProductGap,
        right: PAGE_WIDTH - dims.marginSize
    };
}

function getOrCreateLayer(doc, layerName) {
    var layer = null;
    try {
        layer = doc.layers.itemByName(layerName);
        if (layer && layer.isValid) return layer;
    } catch (e1) { }
    try {
        layer = doc.layers.add({ name: layerName });
    } catch (e2) {
        layer = doc.activeLayer;
    }
    return layer;
}

function getOrCreateRGBSwatch(doc, swatchName, rgbValue) {
    try {
        var swatch = doc.colors.itemByName(swatchName);
        if (!swatch.isValid) {
            swatch = doc.colors.add({
                name: swatchName,
                model: ColorModel.PROCESS,
                space: ColorSpace.RGB,
                colorValue: rgbValue
            });
        }
        return swatch;
    } catch (e) { }
    return "Paper";
}

function getOrCreateParagraphStyle(doc, styleName, fontRef, fontStyle, colorName, pointSize, leading) {
    var style = null;
    try {
        style = doc.paragraphStyles.itemByName(styleName);
        if (!style.isValid) style = doc.paragraphStyles.add({ name: styleName });
        try { style.appliedFont = fontRef; } catch (e1) { }
        try { style.fontStyle = fontStyle; } catch (e2) { }
        try { style.fillColor = colorName; } catch (e3) { }
        try { style.pointSize = pointSize + " pt"; } catch (e4) { }
        try { style.leading = leading + " pt"; } catch (e5) { }
    } catch (e) { }
    return style;
}

function getOrCreateObjectStyle(doc, styleName) {
    try {
        var style = doc.objectStyles.itemByName(styleName);
        if (!style.isValid) style = doc.objectStyles.add({ name: styleName });
        return style;
    } catch (e) { }
    return null;
}

function getPremiumMagazineAllowedRatios() {
    return [
        { name: "5:4", value: 5 / 4 },
        { name: "4:3", value: 4 / 3 },
        { name: "3:2", value: 3 / 2 },
        { name: "1:1", value: 1 }
    ];
}

function adjustMagazineRatioForFill(baseRatio, desiredRatio) {
    if (!baseRatio || baseRatio <= 0) baseRatio = 4 / 3;
    if (!desiredRatio || desiredRatio <= 0) return baseRatio;

    var maxAdjustment = 0.16; // Small shape adjustment to reduce empty space.
    var minRatio = Math.max(0.92, baseRatio * (1 - maxAdjustment));
    var maxRatio = Math.min(1.68, baseRatio * (1 + maxAdjustment));

    if (desiredRatio < minRatio) return minRatio;
    if (desiredRatio > maxRatio) return maxRatio;
    return desiredRatio;
}

function getSelectedBackgroundInfo(config) {
    var selectedIndex = config && config.backgroundColorIndex !== undefined
        ? parseInt(config.backgroundColorIndex, 10)
        : -1;
    if (isNaN(selectedIndex) || selectedIndex < 0 || selectedIndex >= PAGE_BACKGROUND_COLORS.length) {
        return null;
    }
    return PAGE_BACKGROUND_COLORS[selectedIndex];
}

function blendRgbTowardWhite(rgb, amount) {
    var blended = [];
    for (var i = 0; i < 3; i++) {
        var value = parseInt(rgb[i], 10);
        if (isNaN(value)) value = 255;
        blended.push(Math.round(value + (255 - value) * amount));
    }
    return blended;
}

function getPremiumMagazineRelatedColors(doc, config) {
    var selectedBackground = getSelectedBackgroundInfo(config);
    if (!selectedBackground || selectedBackground.name === "White") {
        return {
            panel: getOrCreateRGBSwatch(doc, "Magazine Soft Panel", [255, 252, 247]),
            card: getOrCreateRGBSwatch(doc, "Magazine Card White", [255, 255, 255]),
            cardAlt: getOrCreateRGBSwatch(doc, "Magazine Card Ivory", [255, 250, 244])
        };
    }

    var safeName = String(selectedBackground.name).replace(/[^\w]+/g, " ");
    return {
        panel: getOrCreateRGBSwatch(doc, "Magazine Related Panel - " + safeName, blendRgbTowardWhite(selectedBackground.rgb, 0.62)),
        card: getOrCreateRGBSwatch(doc, "Magazine Related Card - " + safeName, blendRgbTowardWhite(selectedBackground.rgb, 0.78)),
        cardAlt: getOrCreateRGBSwatch(doc, "Magazine Related Hero Card - " + safeName, blendRgbTowardWhite(selectedBackground.rgb, 0.52))
    };
}

function setupPremiumMagazineResources(doc, config) {
    var layers = {
        background: getOrCreateLayer(doc, "Background"),
        panels: getOrCreateLayer(doc, "Section Panels"),
        cards: getOrCreateLayer(doc, "Product Cards"),
        images: getOrCreateLayer(doc, "Product Images"),
        prices: getOrCreateLayer(doc, "Prices"),
        names: getOrCreateLayer(doc, "Product Names"),
        badges: getOrCreateLayer(doc, "Badges")
    };

    arrangePremiumMagazineLayerStack(layers);
    var relatedColors = getPremiumMagazineRelatedColors(doc, config);

    var colors = {
        background: getPageBackgroundSwatch(doc, config, getOrCreateRGBSwatch(doc, "Magazine Warm Cream", [255, 248, 238])),
        panel: relatedColors.panel,
        card: relatedColors.card,
        cardAlt: relatedColors.cardAlt,
        green: getOrCreateRGBSwatch(doc, "Magazine Heading Green", [64, 121, 53]),
        orange: getOrCreateRGBSwatch(doc, "Magazine Heading Orange", [230, 112, 38]),
        pink: getOrCreateRGBSwatch(doc, "Magazine Heading Pink", [196, 75, 135]),
        gold: getOrCreateRGBSwatch(doc, "Magazine Soft Gold", [224, 170, 70]),
        red: getOrCreateRGBSwatch(doc, "Magazine Price Red", [238, 35, 32]),
        dark: getOrCreateRGBSwatch(doc, "Magazine Text Dark", [45, 38, 34]),
        grey: getOrCreateRGBSwatch(doc, "Magazine Price Grey", [92, 86, 80])
    };

    var baseScale = PAGE_HEIGHT / 297;
    if (baseScale < 0.85) baseScale = 0.85;
    if (baseScale > 1.45) baseScale = 1.45;

    var styles = {
        heading: getOrCreateParagraphStyle(doc, "Magazine Section Heading", getPriceFont(), PRICE_FONT_STYLE, colors.green, 10 * baseScale, 10 * baseScale),
        name: getOrCreateParagraphStyle(doc, "Magazine Product Name", getDescFont(), DESC_FONT_STYLE, colors.dark, DESC_FONT_SIZE, DESC_LEADING),
        price: getOrCreateParagraphStyle(doc, "Magazine Offer Price", getPriceFont(), PRICE_FONT_STYLE, colors.red, OFFER_PRICE_INT_FONT_SIZE, OFFER_PRICE_INT_FONT_SIZE),
        oldPrice: getOrCreateParagraphStyle(doc, "Magazine Old Price", getPriceFont(), PRICE_FONT_STYLE, colors.grey, CUTTING_PRICE_FONT_SIZE, CUTTING_PRICE_FONT_SIZE),
        badge: getOrCreateParagraphStyle(doc, "Magazine Discount Badge", getPriceFont(), PRICE_FONT_STYLE, "Paper", 7 * baseScale, 7 * baseScale),
        panelObject: getOrCreateObjectStyle(doc, "Magazine Rounded Section Panel"),
        cardObject: getOrCreateObjectStyle(doc, "Magazine Rounded Product Card")
    };

    return { layers: layers, colors: colors, styles: styles, scale: baseScale, cardRatios: getPremiumMagazineAllowedRatios() };
}

function arrangePremiumMagazineLayerStack(layers) {
    if (!layers) return;
    try { layers.background.move(LocationOptions.AT_END); } catch (moveErr1) { }
    try { layers.panels.move(LocationOptions.AT_BEGINNING); } catch (moveErr2) { }
    try { layers.cards.move(LocationOptions.AT_BEGINNING); } catch (moveErr3) { }
    try { layers.images.move(LocationOptions.AT_BEGINNING); } catch (moveErr4) { }
    try { layers.names.move(LocationOptions.AT_BEGINNING); } catch (moveErr5) { }
    try { layers.prices.move(LocationOptions.AT_BEGINNING); } catch (moveErr6) { }
    try { layers.badges.move(LocationOptions.AT_BEGINNING); } catch (moveErr7) { }
}

function applyMagazineCorner(frame, radius) {
    try {
        frame.topLeftCornerOption = CornerOptions.ROUNDED_CORNER;
        frame.topRightCornerOption = CornerOptions.ROUNDED_CORNER;
        frame.bottomLeftCornerOption = CornerOptions.ROUNDED_CORNER;
        frame.bottomRightCornerOption = CornerOptions.ROUNDED_CORNER;
        frame.topLeftCornerRadius = radius;
        frame.topRightCornerRadius = radius;
        frame.bottomLeftCornerRadius = radius;
        frame.bottomRightCornerRadius = radius;
    } catch (e) { }
}

function applyMagazineShadow(frame, opacity, distancePt, blurPt) {
    try {
        var shadow = frame.transparencySettings.dropShadowSettings;
        shadow.mode = ShadowMode.DROP;
        shadow.blendMode = BlendMode.MULTIPLY;
        shadow.opacity = opacity;
        shadow.xOffset = "0 mm";
        shadow.yOffset = distancePt + " pt";
        shadow.size = blurPt + " pt";
        shadow.spread = 0;
        shadow.noise = 0;
    } catch (e) { }
}

function parsePriceNumber(value) {
    var cleaned = String(value || "").replace(/[^\d.]/g, "");
    var numberValue = parseFloat(cleaned);
    if (isNaN(numberValue)) return 0;
    return numberValue;
}

function splitPriceParts(value) {
    var priceText = trim(value || "0.00");
    var dotIndex = priceText.indexOf(".");
    if (dotIndex < 0) return { intPart: priceText, decPart: "00" };
    return {
        intPart: priceText.substring(0, dotIndex),
        decPart: priceText.substring(dotIndex + 1)
    };
}

function calculateDiscountPercent(data) {
    var oldPrice = parsePriceNumber(data.nr);
    var offerPrice = parsePriceNumber(data.of);
    if (!oldPrice || !offerPrice || offerPrice >= oldPrice) return 0;
    return Math.round(((oldPrice - offerPrice) / oldPrice) * 100);
}

function createMagazineTextFrame(page, bounds, text, layer, style, justification) {
    var frame = page.textFrames.add({
        geometricBounds: bounds,
        contents: text,
        fillColor: "None",
        strokeWeight: 0
    });
    removeFrameStroke(frame);
    try { frame.itemLayer = layer; } catch (layerErr) { }
    try {
        frame.textFramePreferences.insetSpacing = [0, 0, 0, 0];
        frame.textFramePreferences.noWrap = false;
        frame.textFramePreferences.verticalJustification = VerticalJustification.TOP_ALIGN;
    } catch (prefErr) { }
    try {
        frame.paragraphs[0].appliedParagraphStyle = style;
        frame.paragraphs[0].justification = justification || Justification.LEFT_ALIGN;
        frame.paragraphs[0].hyphenation = false;
    } catch (styleErr) { }
    return frame;
}

function drawMagazineBackground(page, area, resources) {
    try {
        var bg = page.rectangles.add({
            geometricBounds: page.bounds,
            fillColor: resources.colors.background,
            strokeWeight: 0
        });
        bg.itemLayer = resources.layers.background;
        bg.sendToBack();
    } catch (e) { }

    try {
        var glow = page.ovals.add({
            geometricBounds: [
                area.top - 18,
                area.left + (area.right - area.left) * 0.18,
                area.top + (area.bottom - area.top) * 0.52,
                area.right + 22
            ],
            fillColor: getOrCreateRGBSwatch(getParentDocument(page), "Magazine Background Glow", [255, 239, 209]),
            strokeWeight: 0
        });
        glow.itemLayer = resources.layers.background;
        try { glow.transparencySettings.blendingSettings.opacity = 28; } catch (opacityErr) { }
        glow.sendToBack();
    } catch (glowErr) { }
}

function drawMagazineBadge(page, bounds, data, role, resources, accentColor) {
    var discount = calculateDiscountPercent(data);
    if (discount < 8 && role !== "hero") return;

    var scale = resources.scale || 1;
    var diameter = role === "hero" ? 16 * scale : (role === "feature" ? 12 * scale : 9 * scale);
    diameter = Math.min(diameter, Math.max(6, (bounds[3] - bounds[1]) * 0.28), Math.max(6, (bounds[2] - bounds[0]) * 0.28));
    var top = bounds[0] - diameter * 0.10;
    var left = bounds[1] - diameter * 0.08;
    if (role !== "hero") {
        left = bounds[3] - diameter * 0.82;
    }

    try {
        var badge = page.ovals.add({
            geometricBounds: [top, left, top + diameter, left + diameter],
            fillColor: accentColor || resources.colors.orange,
            strokeWeight: 0
        });
        badge.itemLayer = resources.layers.badges;
        applyMagazineShadow(badge, 10, 1, 2);

        var badgeText = discount > 0 ? (discount + "%\rOFF") : "FRESH\rDEAL";
        var tf = createMagazineTextFrame(
            page,
            [top + diameter * 0.22, left + diameter * 0.10, top + diameter * 0.78, left + diameter * 0.90],
            badgeText,
            resources.layers.badges,
            resources.styles.badge,
            Justification.CENTER_ALIGN
        );
        try {
            tf.textFramePreferences.verticalJustification = VerticalJustification.CENTER_ALIGN;
            setFontAndSize(tf.parentStory.texts[0], getPriceFont(), PRICE_FONT_STYLE, "Paper", role === "hero" ? 8.5 * scale : 6.2 * scale, role === "hero" ? 8.2 * scale : 6 * scale);
        } catch (badgeTextErr) { }
    } catch (badgeErr) { }
}

function drawMagazinePrice(page, priceArea, data, role, resources) {
    var scale = resources.scale || 1;
    var parts = splitPriceParts(data.of || "0.00");
    var intSize = OFFER_PRICE_INT_FONT_SIZE * (role === "hero" ? 1.9 : (role === "feature" ? 1.35 : 0.92));
    var decSize = OFFER_PRICE_DEC_FONT_SIZE * (role === "hero" ? 1.55 : (role === "feature" ? 1.18 : 0.88));
    var oldSize = CUTTING_PRICE_FONT_SIZE * (role === "hero" ? 1.15 : (role === "feature" ? 0.95 : 0.75));
    var aedSize = Math.max(4.5, decSize * 0.62);
    var left = priceArea.left;
    var right = priceArea.right;
    var top = priceArea.top;
    var bottom = priceArea.bottom;

    if (data.nr && data.nr !== "") {
        var oldFrame = createMagazineTextFrame(
            page,
            [top, left, top + oldSize * 0.38, right],
            data.nr,
            resources.layers.prices,
            resources.styles.oldPrice,
            role === "hero" ? Justification.LEFT_ALIGN : Justification.RIGHT_ALIGN
        );
        try {
            setFontAndSize(oldFrame.parentStory.texts[0], getPriceFont(), PRICE_FONT_STYLE, resources.colors.grey, oldSize, oldSize);
            oldFrame.parentStory.texts[0].strikeThru = true;
            oldFrame.parentStory.texts[0].strikeThroughWeight = "0.5pt";
            oldFrame.parentStory.texts[0].strikeThroughColor = resources.colors.grey;
        } catch (oldErr) { }
    }

    var priceFrame = createMagazineTextFrame(
        page,
        [top + oldSize * 0.35, left, bottom, right],
        parts.intPart + "." + parts.decPart,
        resources.layers.prices,
        resources.styles.price,
        role === "hero" ? Justification.LEFT_ALIGN : Justification.RIGHT_ALIGN
    );
    try {
        var text = priceFrame.parentStory.texts[0];
        for (var c = 0; c < priceFrame.characters.length; c++) {
            if (c < parts.intPart.length) {
                setFontAndSize(priceFrame.characters[c], getPriceFont(), PRICE_FONT_STYLE, resources.colors.red, intSize, intSize * 0.86);
            } else {
                setFontAndSize(priceFrame.characters[c], getPriceFont(), PRICE_FONT_STYLE, resources.colors.red, decSize, decSize * 0.90);
            }
        }
        try { text.horizontalScale = 100; text.verticalScale = 100; } catch (scaleErr) { }
        fitFrameToContent(priceFrame);
        if (role !== "hero") {
            var pb = priceFrame.geometricBounds;
            priceFrame.move(undefined, [right - pb[3], 0]);
        }
    } catch (priceErr) { }

    try {
        var pb2 = priceFrame.geometricBounds;
        var aedLeft = role === "hero" ? pb2[3] + 0.8 : pb2[1] - (7 * scale);
        var aedTop = pb2[0] + (pb2[2] - pb2[0]) * 0.28;
        var aedFrame = createMagazineTextFrame(
            page,
            [aedTop, aedLeft, aedTop + 6 * scale, aedLeft + 8 * scale],
            "AED",
            resources.layers.prices,
            resources.styles.price,
            Justification.LEFT_ALIGN
        );
        setFontAndSize(aedFrame.parentStory.texts[0], getPriceFont(), PRICE_FONT_STYLE, resources.colors.red, aedSize, aedSize);
    } catch (aedErr) { }
}

function drawMagazineProduct(page, bounds, data, role, resources, accentColor) {
    if (!data) return;

    var cardW = bounds[3] - bounds[1];
    var cardH = bounds[2] - bounds[0];
    if (cardW <= 2 || cardH <= 2) return;

    var radius = Math.max(2.2, Math.min(5.5, Math.min(cardW, cardH) * 0.10));

    try {
        var card = page.rectangles.add({
            geometricBounds: bounds,
            fillColor: role === "hero" ? resources.colors.cardAlt : resources.colors.card,
            strokeWeight: 0
        });
        card.itemLayer = resources.layers.cards;
        applyMagazineCorner(card, radius);
        applyMagazineShadow(card, role === "hero" ? 16 : 11, role === "hero" ? 2.5 : 1.6, role === "hero" ? 7 : 4.5);
        try { if (resources.styles.cardObject) card.applyObjectStyle(resources.styles.cardObject, false); } catch (styleErr) { }
    } catch (cardErr) { }

    var contentInset = role === "hero" ? 1.2 : 0.8;
    var contentBounds = [
        bounds[0] + contentInset,
        bounds[1] + contentInset,
        bounds[2] - contentInset,
        bounds[3] - contentInset
    ];
    var magazineProductConfig = {
        cardStrokeMode: "Without Stroke",
        // Magazine cards must favour a large product visual. The stable card
        // renderer keeps the price at natural size and uses the remaining clear
        // space more aggressively for the image.
        premiumImagePriority: true,
        magazineTemplateProduct: true,
        magazineProductRole: role
    };

    try {
        var doc = getParentDocument(page);
        var previousLayer = null;
        try { previousLayer = doc.activeLayer; doc.activeLayer = resources.layers.cards; } catch (layerErr1) { }
        createProductCard(page, contentBounds, data, contentBounds[3] - contentBounds[1], contentBounds[2] - contentBounds[0], magazineProductConfig);
        try { if (previousLayer && previousLayer.isValid) doc.activeLayer = previousLayer; } catch (layerErr2) { }
    } catch (productErr) {
        addWarning("Could not place magazine product card: " + (data.in || "Unknown product"));
    }
}

function splitMagazineProducts(products, sectionCount) {
    var sections = [];
    var count = products.length;
    if (count <= 0) return sections;
    if (sectionCount > count) sectionCount = count;
    var base = Math.floor(count / sectionCount);
    var remainder = count % sectionCount;
    var index = 0;
    for (var i = 0; i < sectionCount; i++) {
        var take = base + (i < remainder ? 1 : 0);
        sections.push(products.slice(index, index + take));
        index += take;
    }
    return sections;
}

function buildMagazineSectionBounds(area, sectionCount, gap) {
    var bounds = [];
    if (sectionCount <= 0) return bounds;

    var cols = 1;
    var rows = 1;
    if (sectionCount === 2) {
        cols = 2;
        rows = 1;
    } else if (sectionCount === 3) {
        cols = 3;
        rows = 1;
    } else if (sectionCount === 4) {
        cols = 2;
        rows = 2;
    } else if (sectionCount <= 6) {
        cols = 3;
        rows = 2;
    } else {
        cols = 4;
        rows = Math.ceil(sectionCount / 4);
    }

    var panelW = (area.right - area.left - (cols - 1) * gap) / cols;
    var panelH = (area.bottom - area.top - (rows - 1) * gap) / rows;

    for (var i = 0; i < sectionCount; i++) {
        var row = Math.floor(i / cols);
        var col = i % cols;
        var top = area.top + row * (panelH + gap);
        var left = area.left + col * (panelW + gap);
        bounds.push([top, left, top + panelH, left + panelW]);
    }

    return bounds;
}

function estimateMagazineSectionRows(section, areaW, resources) {
    var productCount = section && section.products ? section.products.length : 0;
    if (productCount <= 0) return 0;

    return buildMagazinePanelRowCounts(productCount).length;
}

function getMagazineLayoutGap(config) {
    return config && config.pageSize === "A3" ? 4 : 3;
}

function buildWeightedMagazineSectionBounds(area, sections, gap, resources) {
    var bounds = [];
    if (!sections || sections.length === 0) return bounds;

    var sectionCount = sections.length;
    var cols = 1;
    if (sectionCount <= 3) cols = 1;
    else if (sectionCount <= 6) cols = 2;
    else cols = 3;

    var panelW = (area.right - area.left - (cols - 1) * gap) / cols;
    var columns = [];
    var i;
    for (i = 0; i < cols; i++) {
        columns.push({ sections: [], weight: 0 });
    }

    for (i = 0; i < sectionCount; i++) {
        var weight = estimateMagazineSectionRows(sections[i], panelW, resources);
        if (weight <= 0) weight = 1;

        var targetColumn = 0;
        for (var c = 1; c < cols; c++) {
            if (columns[c].weight < columns[targetColumn].weight) targetColumn = c;
        }
        columns[targetColumn].sections.push({ index: i, weight: weight });
        columns[targetColumn].weight += weight;
    }

    for (var col = 0; col < cols; col++) {
        var column = columns[col];
        if (column.sections.length === 0) continue;

        var columnTop = area.top;
        var usableH = (area.bottom - area.top) - (column.sections.length - 1) * gap;
        var heightLeft = usableH;
        var weightLeft = column.weight;
        var left = area.left + col * (panelW + gap);

        for (var row = 0; row < column.sections.length; row++) {
            var item = column.sections[row];
            var panelH = row === column.sections.length - 1 ? heightLeft : heightLeft * item.weight / weightLeft;
            var panelBottom = row === column.sections.length - 1 ? area.bottom : columnTop + panelH;
            bounds[item.index] = [columnTop, left, panelBottom, left + panelW];
            columnTop = panelBottom + gap;
            heightLeft -= panelH;
            weightLeft -= item.weight;
        }
    }

    return bounds;
}

function buildMagazinePanelRowCounts(count) {
    var rows = [];
    if (count <= 0) return rows;
    if (count <= 2) {
        rows.push(count);
        return rows;
    }
    if (count === 3) return [2, 1];

    var rowCount = Math.ceil(count / 3);
    var base = Math.floor(count / rowCount);
    var remainder = count % rowCount;
    for (var i = 0; i < rowCount; i++) {
        rows.push(base);
    }

    if (rowCount === 2) {
        for (var firstExtra = 0; firstExtra < remainder; firstExtra++) {
            rows[firstExtra]++;
        }
    } else {
        for (var lastExtra = 0; lastExtra < remainder; lastExtra++) {
            rows[rowCount - 1 - lastExtra]++;
        }
    }

    return rows;
}

function drawMagazineSectionPanel(page, bounds, title, products, resources, accentColor) {
    var scale = resources.scale || 1;
    var panelRadius = Math.max(3, Math.min(7, (bounds[2] - bounds[0]) * 0.08));
    try {
        var panel = page.rectangles.add({
            geometricBounds: bounds,
            fillColor: resources.colors.panel,
            strokeWeight: "0.35 pt",
            strokeColor: accentColor
        });
        panel.itemLayer = resources.layers.panels;
        applyMagazineCorner(panel, panelRadius);
        applyMagazineShadow(panel, 7, 1.2, 4);
        try { if (resources.styles.panelObject) panel.applyObjectStyle(resources.styles.panelObject, false); } catch (styleErr) { }
    } catch (panelErr) { }

    var headingH = Math.max(5.5 * scale, Math.min(9 * scale, (bounds[2] - bounds[0]) * 0.12));
    var heading = createMagazineTextFrame(
        page,
        [bounds[0] + 2 * scale, bounds[1] + 4 * scale, bounds[0] + 2 * scale + headingH, bounds[3] - 4 * scale],
        title,
        resources.layers.panels,
        resources.styles.heading,
        Justification.CENTER_ALIGN
    );
    try {
        setFontAndSize(heading.parentStory.texts[0], getPriceFont(), PRICE_FONT_STYLE, accentColor, 8.5 * scale, 8.5 * scale);
        fitFrameToContent(heading);
        var headingBounds = heading.geometricBounds;
        var headingCenterX = (headingBounds[1] + headingBounds[3]) / 2;
        var targetHeadingCenterX = (bounds[1] + bounds[3]) / 2;
        heading.move(undefined, [targetHeadingCenterX - headingCenterX, 0]);
    } catch (headingErr) { }

    var fittedHeadingBottom = bounds[0] + 2 * scale + headingH;
    try { fittedHeadingBottom = heading.geometricBounds[2]; } catch (headingBoundsErr) { }

    var body = {
        top: fittedHeadingBottom + 2 * scale,
        left: bounds[1] + 3 * scale,
        bottom: bounds[2] - 3 * scale,
        right: bounds[3] - 3 * scale
    };
    placeMagazinePanelProducts(page, body, products, resources, accentColor);
}

function placeMagazinePanelProducts(page, area, products, resources, accentColor) {
    if (!products || products.length === 0) return;
    var gap = resources.magazineGap || 3;
    var count = products.length;
    var areaW = area.right - area.left;
    var areaH = area.bottom - area.top;
    var boundsList = [];

    var rowCounts = buildMagazinePanelRowCounts(count);
    var rows = rowCounts.length;
    var rowH = (areaH - (rows - 1) * gap) / rows;

    for (var rowIndex = 0; rowIndex < rows; rowIndex++) {
        var columns = rowCounts[rowIndex];
        var cardW = (areaW - (columns - 1) * gap) / columns;
        var y1 = area.top + rowIndex * (rowH + gap);

        for (var colIndex = 0; colIndex < columns; colIndex++) {
            if (boundsList.length >= count) break;
            var x1 = area.left + colIndex * (cardW + gap);
            var x2 = colIndex === columns - 1 ? area.right : x1 + cardW;
            var y2 = rowIndex === rows - 1 ? area.bottom : y1 + rowH;
            boundsList.push([y1, x1, y2, x2]);
        }
    }

    for (var p = 0; p < products.length && p < boundsList.length; p++) {
        drawMagazineProduct(page, boundsList[p], products[p], p === 0 && products.length > 2 ? "sectionLead" : "standard", resources, accentColor);
    }
}

function drawMagazineSections(page, area, products, resources, categorySections) {
    if ((!products || products.length === 0) && (!categorySections || categorySections.length === 0)) return;
    var gap = resources.magazineGap || 3;
    var sections = [];
    var titles = ["COOKING ESSENTIALS", "BREAKFAST", "CONDIMENTS", "READY TO COOK"];

    if (categorySections && categorySections.length > 0) {
        for (var manualIndex = 0; manualIndex < categorySections.length; manualIndex++) {
            if (!categorySections[manualIndex] || !categorySections[manualIndex].products || categorySections[manualIndex].products.length === 0) continue;
            sections.push(categorySections[manualIndex]);
        }
    } else {
        var sectionCount = products.length <= 4 ? 1 : (products.length <= 8 ? 3 : 4);
        var productSections = splitMagazineProducts(products, sectionCount);
        for (var autoIndex = 0; autoIndex < productSections.length; autoIndex++) {
            sections.push({ title: titles[autoIndex % titles.length], products: productSections[autoIndex] });
        }
    }

    if (sections.length === 0) return;

    var sectionBounds = (categorySections && categorySections.length > 0)
        ? buildWeightedMagazineSectionBounds(area, sections, gap, resources)
        : buildMagazineSectionBounds(area, sections.length, gap);
    var colors = [resources.colors.green, resources.colors.pink, resources.colors.orange, resources.colors.green];

    for (var i = 0; i < sections.length; i++) {
        drawMagazineSectionPanel(page, sectionBounds[i], sections[i].title || titles[i % titles.length], sections[i].products, resources, colors[i % colors.length]);
    }
}

/**
 * Electronics-specific Premium Magazine composition. Four manually selected
 * large appliances receive a 44% page-height showcase. The first selection is
 * the dominant portrait-friendly position (ideal for a refrigerator), the
 * second is a wide position (ideal for a TV), and selections three and four
 * are large supporting positions for washers, cookers, or other appliances.
 */
function createElectronicsMagazineLayout(config, highlightedData, categorySections) {
    var startPage = config.mode === "single" ? config.pageNum : 1;
    var totalPages = config.mode === "multiple" ? Math.max(1, config.pageNum) : 1;
    var dims = getTemplateDimensions(config);
    var docPreset = getDocumentPreset(config, startPage === 1);
    var doc = app.documents.add(true, docPreset);
    docPreset.remove();
    doc.name = "Page-" + startPage;

    applyBleeds(doc, config, startPage);
    setupEnvironment(doc);
    var resources = setupPremiumMagazineResources(doc, config);
    resources.magazineGap = getMagazineLayoutGap(config);
    var selectedProductCount = 0;
    for (var countIndex = 0; countIndex < categorySections.length; countIndex++) {
        selectedProductCount += categorySections[countIndex].products.length;
    }

    for (var pageIndex = 0; pageIndex < totalPages; pageIndex++) {
        var actualPageNum = startPage + pageIndex;
        if (doc.pages.length <= pageIndex) doc.pages.add();
        var page = doc.pages.item(pageIndex);
        var isLast = config.mode === "single" ? config.isLastPage : pageIndex === totalPages - 1;
        var contentArea = getDecoratedContentArea(config, dims, actualPageNum);
        drawMagazineBackground(page, contentArea, resources);
        decoratePage(doc, config, actualPageNum, isLast, dims, page);

        var gap = resources.magazineGap || 3;
        var contentW = contentArea.right - contentArea.left;
        var contentH = contentArea.bottom - contentArea.top;
        var showcaseH = contentH * 0.44;
        var showcaseBottom = contentArea.top + showcaseH;
        var leadW = contentW * 0.38;
        var leadRight = contentArea.left + leadW;
        var featureLeft = leadRight + gap;
        var featureW = contentArea.right - featureLeft;
        var wideH = (showcaseH - gap) * 0.48;
        var supportingTop = contentArea.top + wideH + gap;
        var supportingW = (featureW - gap) / 2;

        if (highlightedData.length > 0) {
            drawMagazineProduct(page, [contentArea.top, contentArea.left, showcaseBottom, leadRight], highlightedData[0], "hero", resources, resources.colors.orange);
        }
        if (highlightedData.length > 1) {
            drawMagazineProduct(page, [contentArea.top, featureLeft, contentArea.top + wideH, contentArea.right], highlightedData[1], "hero", resources, resources.colors.green);
        }
        if (highlightedData.length > 2) {
            drawMagazineProduct(page, [supportingTop, featureLeft, showcaseBottom, featureLeft + supportingW], highlightedData[2], "feature", resources, resources.colors.pink);
        }
        if (highlightedData.length > 3) {
            drawMagazineProduct(page, [supportingTop, featureLeft + supportingW + gap, showcaseBottom, contentArea.right], highlightedData[3], "feature", resources, resources.colors.orange);
        }

        var categoryArea = {
            top: showcaseBottom + gap,
            left: contentArea.left,
            bottom: contentArea.bottom,
            right: contentArea.right
        };
        drawMagazineSections(page, categoryArea, [], resources, categorySections);
    }

    globalProductIndex = highlightedData.length + selectedProductCount;
}

/**
 * Builds the reference layout: four large highlighted products in a fixed left
 * rail and category panels filling the right side. Category height follows the
 * number of product rows it needs, so a small category never wastes a large
 * block while all available page height is still used.
 */
function createHeroCategoryMagazineLayout(config, highlightedData, categorySections) {
    var startPage = config.mode === "single" ? config.pageNum : 1;
    var totalPages = config.mode === "multiple" ? Math.max(1, config.pageNum) : 1;
    var dims = getTemplateDimensions(config);
    var docPreset = getDocumentPreset(config, startPage === 1);
    var doc = app.documents.add(true, docPreset);
    docPreset.remove();
    doc.name = "Page-" + startPage;

    applyBleeds(doc, config, startPage);
    setupEnvironment(doc);
    var resources = setupPremiumMagazineResources(doc, config);
    resources.magazineGap = getMagazineLayoutGap(config);
    var selectedProductCount = 0;
    for (var countIndex = 0; countIndex < categorySections.length; countIndex++) {
        selectedProductCount += categorySections[countIndex].products.length;
    }

    for (var pageIndex = 0; pageIndex < totalPages; pageIndex++) {
        var actualPageNum = startPage + pageIndex;
        if (doc.pages.length <= pageIndex) doc.pages.add();
        var page = doc.pages.item(pageIndex);
        var isLast = config.mode === "single" ? config.isLastPage : pageIndex === totalPages - 1;
        var contentArea = getDecoratedContentArea(config, dims, actualPageNum);
        drawMagazineBackground(page, contentArea, resources);
        decoratePage(doc, config, actualPageNum, isLast, dims, page);

        var gap = resources.magazineGap || 3;
        var contentW = contentArea.right - contentArea.left;
        var contentH = contentArea.bottom - contentArea.top;
        var railW = Math.max(contentW * 0.29, Math.min(contentW * 0.34, contentH * 0.25 * 0.82));
        var heroH = (contentH - 3 * gap) / 4;
        var heroRight = contentArea.left + railW;

        for (var heroIndex = 0; heroIndex < 4 && heroIndex < highlightedData.length; heroIndex++) {
            var heroTop = contentArea.top + heroIndex * (heroH + gap);
            drawMagazineProduct(page, [heroTop, contentArea.left, heroTop + heroH, heroRight], highlightedData[heroIndex], "hero", resources, resources.colors.orange);
        }

        var categoryArea = {
            top: contentArea.top,
            left: heroRight + gap,
            bottom: contentArea.bottom,
            right: contentArea.right
        };
        drawWeightedMagazineCategoryColumn(page, categoryArea, categorySections, resources, gap);
    }

    globalProductIndex = highlightedData.length + selectedProductCount;
}

function drawWeightedMagazineCategoryColumn(page, area, sections, resources, gap) {
    var validSections = [];
    var totalWeight = 0;
    var areaW = area.right - area.left;
    var scale = resources.scale || 1;
    var desiredCardW = Math.max(34 * scale, 42 * scale);
    var estimatedColumns = Math.max(1, Math.floor((areaW + 2.2 * scale) / (desiredCardW + 2.2 * scale)));

    for (var i = 0; i < sections.length; i++) {
        if (!sections[i] || !sections[i].products || sections[i].products.length === 0) continue;
        var rowsNeeded = Math.max(1, Math.ceil(sections[i].products.length / estimatedColumns));
        validSections.push({ section: sections[i], weight: rowsNeeded });
        totalWeight += rowsNeeded;
    }
    if (validSections.length === 0) return;

    var usableH = (area.bottom - area.top) - (validSections.length - 1) * gap;
    var colors = [resources.colors.green, resources.colors.pink, resources.colors.orange, resources.colors.gold];
    var currentTop = area.top;
    var weightLeft = totalWeight;
    var heightLeft = usableH;

    for (var panelIndex = 0; panelIndex < validSections.length; panelIndex++) {
        var item = validSections[panelIndex];
        var panelH = panelIndex === validSections.length - 1 ? heightLeft : heightLeft * item.weight / weightLeft;
        var panelBottom = panelIndex === validSections.length - 1 ? area.bottom : currentTop + panelH;
        drawMagazineSectionPanel(page, [currentTop, area.left, panelBottom, area.right], item.section.title, item.section.products, resources, colors[panelIndex % colors.length]);
        currentTop = panelBottom + gap;
        heightLeft -= panelH;
        weightLeft -= item.weight;
    }
}

function createPremiumMagazineLayout(config, highlightedData, remainingData, categorySections) {
    var startPage = config.mode === "single" ? config.pageNum : 1;
    var totalPages = config.mode === "multiple" ? Math.max(1, config.pageNum) : 1;
    var dims = getTemplateDimensions(config);
    var docPreset = getDocumentPreset(config, startPage === 1);
    var doc = app.documents.add(true, docPreset);
    docPreset.remove();
    doc.name = "Page-" + startPage;

    applyBleeds(doc, config, startPage);
    setupEnvironment(doc);
    var resources = setupPremiumMagazineResources(doc, config);
    resources.magazineGap = getMagazineLayoutGap(config);

    var remainingIndex = 0;
    for (var pageIndex = 0; pageIndex < totalPages; pageIndex++) {
        var actualPageNum = startPage + pageIndex;
        if (doc.pages.length <= pageIndex) doc.pages.add();
        var page = doc.pages.item(pageIndex);
        var isLast = config.mode === "single" ? config.isLastPage : pageIndex === totalPages - 1;

        var contentArea = getDecoratedContentArea(config, dims, actualPageNum);
        drawMagazineBackground(page, contentArea, resources);
        decoratePage(doc, config, actualPageNum, isLast, dims, page);

        var gap = resources.magazineGap || 3;
        var productsForPage = [];
        if (!categorySections || categorySections.length === 0) {
            var pageProductsLeft = remainingData.length - remainingIndex;
            var pagesLeft = Math.max(1, totalPages - pageIndex);
            var productsThisPage = config.mode === "multiple" ? Math.ceil(pageProductsLeft / pagesLeft) : pageProductsLeft;
            if (productsThisPage < 0) productsThisPage = 0;

            productsForPage = remainingData.slice(remainingIndex, remainingIndex + productsThisPage);
            remainingIndex += productsThisPage;
        }

        var sectionArea = {
            top: contentArea.top,
            left: contentArea.left,
            bottom: contentArea.bottom,
            right: contentArea.right
        };

        if (pageIndex === 0 && highlightedData && highlightedData.length > 0) {
            var contentH = contentArea.bottom - contentArea.top;
            var contentW = contentArea.right - contentArea.left;
            var highlightRatios = resources.cardRatios || getPremiumMagazineAllowedRatios();
            var highlightGap = resources.magazineGap || 3;
            var maxTopH = contentH * 0.30;
            var bestHighlight = null;
            for (var hi = 0; hi < highlightRatios.length; hi++) {
                var baseHighlightRatio = highlightRatios[hi].value;
                var desiredHighlightRatio = (contentW - (2 * highlightGap)) / Math.max(1, maxTopH * 2 - highlightGap);
                var testRatio = adjustMagazineRatioForFill(baseHighlightRatio, desiredHighlightRatio);
                var testHeroW = (contentW - (2 * highlightGap) + (highlightGap * testRatio)) / 2;
                var testTopH = testHeroW / testRatio;
                if (testTopH > maxTopH) {
                    testTopH = maxTopH;
                    testHeroW = testTopH * testRatio;
                }

                var testFeatureH = (testTopH - highlightGap) / 2;
                var testFeatureW = testFeatureH * testRatio;
                var testTotalW = testHeroW + highlightGap + (2 * testFeatureW) + highlightGap;
                if (testFeatureH <= 0 || testFeatureW <= 0 || testTotalW > contentW + 0.05) continue;

                var highlightUsedArea = testHeroW * testTopH + 4 * testFeatureW * testFeatureH;
                var highlightArea = contentW * maxTopH;
                var highlightUnusedW = Math.max(0, contentW - testTotalW);
                var highlightUnusedH = Math.max(0, maxTopH - testTopH);
                var highlightScore = (highlightUsedArea / Math.max(1, highlightArea))
                    - (highlightUnusedW / Math.max(1, contentW)) * 0.12
                    - (highlightUnusedH / Math.max(1, maxTopH)) * 0.18;

                if (!bestHighlight || highlightScore > bestHighlight.score) {
                    bestHighlight = {
                        ratio: testRatio,
                        heroW: testHeroW,
                        topH: testTopH,
                        featureH: testFeatureH,
                        featureW: testFeatureW,
                        score: highlightScore
                    };
                }
            }

            if (!bestHighlight) {
                bestHighlight = {
                    ratio: 4 / 3,
                    heroW: contentW * 0.42,
                    topH: Math.min(maxTopH, contentW * 0.42 / (4 / 3)),
                    featureH: Math.min(maxTopH, contentW * 0.42 / (4 / 3)) / 2,
                    featureW: Math.min(maxTopH, contentW * 0.42 / (4 / 3)) * (4 / 3) / 2,
                    score: 0
                };
            }
            var heroW = bestHighlight.heroW;
            var topH = bestHighlight.topH;
            var featureH = bestHighlight.featureH;
            var featureWHalf = bestHighlight.featureW;
            var totalHighlightW = heroW + highlightGap + (2 * featureWHalf) + highlightGap;
            var highlightStartX = contentArea.left + Math.max(0, (contentW - totalHighlightW) / 2);
            var heroLeft = highlightStartX;
            var heroRight = heroLeft + heroW;
            var topBottom = contentArea.top + topH;
            var heroBounds = [contentArea.top, heroLeft, topBottom, heroRight];
            drawMagazineProduct(page, heroBounds, highlightedData[0], "hero", resources, resources.colors.orange);

            var featureLeft = heroRight + highlightGap;
            var featureRowTwo = contentArea.top + featureH + highlightGap;
            var featureColTwo = featureLeft + featureWHalf + highlightGap;
            var featureRight = featureColTwo + featureWHalf;
            drawMagazineProduct(page, [contentArea.top, featureLeft, contentArea.top + featureH, featureLeft + featureWHalf], highlightedData[1], "feature", resources, resources.colors.green);
            drawMagazineProduct(page, [contentArea.top, featureColTwo, contentArea.top + featureH, featureRight], highlightedData[2], "feature", resources, resources.colors.pink);
            drawMagazineProduct(page, [featureRowTwo, featureLeft, topBottom, featureLeft + featureWHalf], highlightedData[3], "feature", resources, resources.colors.orange);
            drawMagazineProduct(page, [featureRowTwo, featureColTwo, topBottom, featureRight], highlightedData[4], "feature", resources, resources.colors.green);

            sectionArea.top = topBottom + highlightGap;
        }

        var sectionsForPage = (pageIndex === 0 && categorySections && categorySections.length > 0) ? categorySections : null;
        drawMagazineSections(page, sectionArea, productsForPage, resources, sectionsForPage);
    }

    if (categorySections && categorySections.length > 0) {
        var selectedCategoryProducts = 0;
        for (var categoryIndex = 0; categoryIndex < categorySections.length; categoryIndex++) {
            selectedCategoryProducts += categorySections[categoryIndex].products.length;
        }
        globalProductIndex = highlightedData.length + selectedCategoryProducts;
    } else {
        globalProductIndex = highlightedData.length + remainingIndex;
    }
}

var EDITORIAL_MODULAR_CONFIG = {
    heroCount: 4,
    heroHeightRatio: 0.31,
    sectionGap: 2.5,
    cardGap: 2,
    cardPadding: 2.2,
    tabHeight: 7,
    normalSlotWidth: 31,
    normalSlotHeight: 38,
    normalImageHeight: 23,
    normalTextHeight: 11,
    normalPriceWidth: 15,
    cornerRadius: 4,
    useShadows: true,
    useCategoryTabs: true
};

function getOrCreateCMYKSwatch(doc, swatchName, cmykValue) {
    try {
        var swatch = doc.colors.itemByName(swatchName);
        if (!swatch.isValid) {
            swatch = doc.colors.add({
                name: swatchName,
                model: ColorModel.PROCESS,
                space: ColorSpace.CMYK,
                colorValue: cmykValue
            });
        }
        return swatch;
    } catch (colorErr) {
        return "Paper";
    }
}

function setupEditorialModularResources(doc, config) {
    var base = setupPremiumMagazineResources(doc, config);
    base.layers.background = getOrCreateLayer(doc, "01_BACKGROUND");
    base.layers.decoration = getOrCreateLayer(doc, "02_DECORATION");
    base.layers.panels = getOrCreateLayer(doc, "03_CATEGORY_CARDS");
    base.layers.images = getOrCreateLayer(doc, "04_PRODUCT_IMAGES");
    base.layers.names = getOrCreateLayer(doc, "05_PRODUCT_TEXT");
    base.layers.prices = getOrCreateLayer(doc, "06_PRICES");
    base.layers.hero = getOrCreateLayer(doc, "07_HERO_PRODUCTS");

    base.colors.editorialCream = getOrCreateCMYKSwatch(doc, "PROMO_CREAM", [3, 4, 12, 0]);
    base.colors.editorialWhite = getOrCreateCMYKSwatch(doc, "PROMO_WHITE", [0, 0, 0, 0]);
    base.colors.editorialDarkGreen = getOrCreateCMYKSwatch(doc, "PROMO_DARK_GREEN", [85, 40, 85, 45]);
    base.colors.editorialGreen = getOrCreateCMYKSwatch(doc, "PROMO_GREEN", [75, 25, 90, 15]);
    base.colors.editorialGold = getOrCreateCMYKSwatch(doc, "PROMO_GOLD", [15, 30, 90, 5]);
    base.colors.editorialRed = getOrCreateCMYKSwatch(doc, "PROMO_RED", [0, 95, 90, 0]);
    base.colors.editorialCharcoal = getOrCreateCMYKSwatch(doc, "PROMO_CHARCOAL", [65, 55, 50, 70]);
    base.colors.editorialBlue = getOrCreateCMYKSwatch(doc, "PROMO_DEEP_BLUE", [90, 55, 20, 25]);
    base.colors.editorialPurple = getOrCreateCMYKSwatch(doc, "PROMO_MUTED_PURPLE", [55, 70, 20, 15]);
    base.colors.editorialOrange = getOrCreateCMYKSwatch(doc, "PROMO_BURNT_ORANGE", [10, 65, 90, 8]);
    return base;
}

function generateEditorialModularTemplate(config, highlightedData, categorySections) {
    var startPage = config.mode === "single" ? config.pageNum : 1;
    var totalPages = config.mode === "multiple" ? Math.max(1, config.pageNum) : 1;
    var dims = getTemplateDimensions(config);
    var heroProducts = highlightedData && highlightedData.length > 0
        ? highlightedData
        : globalProductData.slice(0, Math.min(EDITORIAL_MODULAR_CONFIG.heroCount, globalProductData.length));
    var remainingIndex = heroProducts.length;
    editorialPlacementStats = {
        productsDetected: globalProductData.length,
        heroProducts: heroProducts.length,
        heroPlaced: 0,
        normalProducts: countCategorySectionProducts(categorySections),
        modules: categorySections ? categorySections.length : 0,
        placementFailures: 0
    };

    validateEditorialHeroSourceData(heroProducts);

    for (var pageIndex = 0; pageIndex < totalPages; pageIndex++) {
        var actualPageNum = startPage + pageIndex;
        var isFirstPage = actualPageNum === 1;
        var docPreset = getDocumentPreset(config, isFirstPage);
        var doc = app.documents.add(true, docPreset);
        docPreset.remove();
        doc.name = "Page-" + actualPageNum;
        doc.viewPreferences.horizontalMeasurementUnits = MeasurementUnits.MILLIMETERS;
        doc.viewPreferences.verticalMeasurementUnits = MeasurementUnits.MILLIMETERS;

        applyBleeds(doc, config, actualPageNum);
        setupEnvironment(doc);
        var resources = setupEditorialModularResources(doc, config);
        resources.magazineGap = getMagazineLayoutGap(config);

        var page = doc.pages[0];
        var isLast = config.mode === "single" ? config.isLastPage : pageIndex === totalPages - 1;
        decoratePage(doc, config, actualPageNum, isLast, dims, page);

        var contentArea = getEditorialContentArea(page, dims, config, actualPageNum);
        drawEditorialBackground(page, contentArea, resources);

        if (pageIndex === 0 && heroProducts.length > 0) {
            var heroBottom = buildEditorialHeroArea(page, contentArea, heroProducts, resources, config);
            var lowerArea = {
                top: heroBottom + EDITORIAL_MODULAR_CONFIG.sectionGap,
                left: contentArea.left,
                bottom: contentArea.bottom,
                right: contentArea.right
            };
            if (categorySections && categorySections.length > 0) {
                buildEditorialCategoryModules(page, lowerArea, categorySections, resources, config);
                remainingIndex = heroProducts.length + countCategorySectionProducts(categorySections);
            } else {
                remainingIndex = buildEditorialModules(page, lowerArea, globalProductData, remainingIndex, resources, config);
            }
        } else {
            if (!categorySections || categorySections.length === 0) {
                remainingIndex = buildEditorialModules(page, contentArea, globalProductData, remainingIndex, resources, config);
            }
        }
    }

    globalProductIndex = Math.min(globalProductData.length, remainingIndex);
}

function countCategorySectionProducts(categorySections) {
    var total = 0;
    if (!categorySections) return total;
    for (var i = 0; i < categorySections.length; i++) {
        if (categorySections[i] && categorySections[i].products) total += categorySections[i].products.length;
    }
    return total;
}

function validateEditorialHeroSourceData(heroProducts) {
    if (!heroProducts || heroProducts.length === 0) {
        throw new Error("No highlight products selected for Editorial Modular Template.");
    }
    for (var i = 0; i < heroProducts.length; i++) {
        var product = heroProducts[i];
        var name = product && product.in ? product.in : ("Hero product " + (i + 1));
        if (!product || trim(product.in || "") === "") {
            throw new Error("Hero product " + (i + 1) + " is missing a product description.");
        }
        if (!product.of || trim(product.of) === "") {
            throw new Error("Hero product is missing offer price: " + name);
        }
        var imageFile = getImageFile(product["@image"]);
        if (!imageFile) {
            throw new Error("Hero product image is missing or cannot be found: " + name);
        }
    }
}

function getBoundsCenter(bounds) {
    return {
        x: (bounds[1] + bounds[3]) / 2,
        y: (bounds[0] + bounds[2]) / 2
    };
}

function pointInsideBounds(point, bounds) {
    return point
        && point.x >= bounds[1]
        && point.x <= bounds[3]
        && point.y >= bounds[0]
        && point.y <= bounds[2];
}

function getEditorialContentArea(page, dims, config, pageNum) {
    var pageBounds = page.bounds;
    var isFirstPage = pageNum === 1;
    var footerHeight = isFirstPage ? dims.firstPageFooterHeight : dims.otherPageFooterHeight;
    var top = pageBounds[0] + dims.marginSize;
    if (isFirstPage) {
        if (dims.firstPageProductTop) top = pageBounds[0] + dims.firstPageProductTop;
        else if (config.pageSize === "A3") top = pageBounds[0] + (dims.productAreaTopA3 || 100);
        else if (config.pageSize === "A4") top = pageBounds[0] + (dims.productAreaTopA4 || 72);
        else top = pageBounds[0] + dims.firstPageHeaderHeight + dims.marginSize + 2;
    } else if (config.headerMode === "With Rectangle") {
        top += dims.innerPageHeaderHeight + 2;
    }

    return {
        top: top,
        left: pageBounds[1] + dims.marginSize,
        bottom: pageBounds[2] - dims.marginSize - footerHeight - 3,
        right: pageBounds[3] - dims.marginSize
    };
}

function drawEditorialBackground(page, area, resources) {
    try {
        var bg = page.rectangles.add({
            geometricBounds: area ? [area.top - 2, area.left - 2, area.bottom + 2, area.right + 2] : page.bounds,
            fillColor: resources.colors.editorialCream,
            strokeWeight: 0
        });
        bg.itemLayer = resources.layers.background;
        bg.sendToBack();

        var scale = resources.scale || 1;
        var accent = page.ovals.add({
            geometricBounds: [area.top - 16 * scale, area.right - 34 * scale, area.top + 15 * scale, area.right + 8 * scale],
            fillColor: resources.colors.editorialGold,
            strokeWeight: 0
        });
        accent.itemLayer = resources.layers.decoration;
        try { accent.transparencySettings.blendingSettings.opacity = 18; } catch (opacityErr) { }
    } catch (bgErr) { }
}

function buildEditorialHeroArea(page, area, products, resources, config) {
    var gap = resources.magazineGap || 3;
    var heroH = Math.max(46 * resources.scale, (area.bottom - area.top) * EDITORIAL_MODULAR_CONFIG.heroHeightRatio);
    heroH = Math.min(heroH, (area.bottom - area.top) * 0.44);
    var top = area.top;
    var bottom = top + heroH;
    var w = area.right - area.left;
    var dominantW = w * 0.34;
    var supportW = (w - dominantW - 2 * gap) / 3;
    var colors = [resources.colors.editorialDarkGreen, resources.colors.editorialGreen, resources.colors.editorialBlue, resources.colors.editorialOrange];

    var boundsList = [
        [top, area.left, bottom, area.left + dominantW],
        [top + heroH * 0.08, area.left + dominantW + gap, bottom - heroH * 0.04, area.left + dominantW + gap + supportW],
        [top, area.left + dominantW + gap + supportW + gap, top + heroH * 0.53, area.left + dominantW + gap + 2 * supportW + gap],
        [top + heroH * 0.55, area.left + dominantW + gap + supportW + gap, bottom, area.right]
    ];

    for (var i = 0; i < products.length && i < boundsList.length; i++) {
        drawEditorialHeroCard(page, boundsList[i], products[i], i, resources, colors[i % colors.length]);
    }
    return bottom;
}

function drawEditorialHeroCard(page, bounds, product, index, resources, accentColor) {
    var inset = index === 0 ? 1.4 : 1;
    var contentBounds = [bounds[0] + inset, bounds[1] + inset, bounds[2] - inset, bounds[3] - inset];
    if (!placeEditorialHeroProduct(page, contentBounds, bounds, product, index, resources)) {
        if (editorialPlacementStats) editorialPlacementStats.placementFailures++;
        throw new Error("Hero product placement failed for: " + ((product && product.in) || "Unknown product"));
    }

    try {
        var card = page.rectangles.add({
            geometricBounds: bounds,
            fillColor: index === 0 ? resources.colors.editorialDarkGreen : resources.colors.editorialWhite,
            strokeWeight: "0.6 pt",
            strokeColor: resources.colors.editorialGold
        });
        card.itemLayer = resources.layers.hero;
        applyMagazineCorner(card, EDITORIAL_MODULAR_CONFIG.cornerRadius + (index === 0 ? 2 : 0));
        applyMagazineShadow(card, 18, 1.8, 5);
        try { card.sendToBack(); } catch (sendErr) { }
    } catch (cardErr) { }

    var badgeH = 7 * (resources.scale || 1);
    try {
        var badge = page.textFrames.add({
            geometricBounds: [bounds[0] + 2, bounds[1] + 2, bounds[0] + 2 + badgeH, bounds[1] + 15],
            contents: "0" + (index + 1),
            fillColor: accentColor,
            strokeWeight: 0
        });
        badge.itemLayer = resources.layers.hero;
        applyMagazineCorner(badge, 2);
        setFontAndSize(badge.parentStory.texts[0], getPriceFont(), PRICE_FONT_STYLE, "Paper", 6.5 * resources.scale, 6.5 * resources.scale);
        badge.paragraphs[0].justification = Justification.CENTER_ALIGN;
    } catch (badgeErr) { }
}

function placeEditorialHeroProduct(page, contentBounds, heroBounds, product, index, resources) {
    var imageFile = getImageFile(product && product["@image"]);
    if (!imageFile) return false;
    var center = getBoundsCenter(contentBounds);
    if (!pointInsideBounds(center, heroBounds)) return false;

    var doc = getParentDocument(page);
    var previousLayer = null;
    var cardConfig = {
        cardStrokeMode: "Without Stroke",
        premiumImagePriority: true,
        referenceOfferShadow: true
    };

    try {
        try {
            previousLayer = doc.activeLayer;
            doc.activeLayer = resources.layers.hero;
        } catch (layerErr) { }
        createProductCard(page, contentBounds, product, contentBounds[3] - contentBounds[1], contentBounds[2] - contentBounds[0], cardConfig);
        try { if (previousLayer && previousLayer.isValid) doc.activeLayer = previousLayer; } catch (restoreErr) { }
        if (editorialPlacementStats) editorialPlacementStats.heroPlaced++;
        return true;
    } catch (placeErr) {
        try { if (previousLayer && previousLayer.isValid) doc.activeLayer = previousLayer; } catch (restoreErr2) { }
        addWarning("Could not place editorial hero product: " + ((product && product.in) || "Unknown product"));
        return false;
    }
}

function buildEditorialModules(page, area, products, startIndex, resources, config) {
    if (startIndex >= products.length) return startIndex;
    var gap = EDITORIAL_MODULAR_CONFIG.sectionGap;
    var moduleTitles = ["PANTRY ESSENTIALS", "PULSES & GRAINS", "QUICK FLAVOURS", "EVERYDAY COOKING", "RICE & MORE", "BEVERAGES & MORE"];
    var patterns = [
        { left: 0.60, leftCount: 3, rightCount: 2 },
        { left: 0.40, leftCount: 2, rightCount: 3 },
        { left: 0.58, leftCount: 4, rightCount: 2 }
    ];
    var totalRemaining = products.length - startIndex;
    var rows = Math.max(1, Math.min(4, Math.ceil(totalRemaining / 5)));
    var rowH = ((area.bottom - area.top) - (rows - 1) * gap) / rows;
    var index = startIndex;
    var titleIndex = 0;

    for (var r = 0; r < rows && index < products.length; r++) {
        var pattern = patterns[r % patterns.length];
        var top = area.top + r * (rowH + gap);
        var bottom = r === rows - 1 ? area.bottom : top + rowH;
        var width = area.right - area.left;
        var leftW = (width - gap) * pattern.left;
        var split = area.left + leftW;
        var accentA = getEditorialAccent(resources, titleIndex);
        index = drawEditorialCategoryModule(page, [top, area.left, bottom, split], moduleTitles[titleIndex % moduleTitles.length], products, index, pattern.leftCount, resources, accentA, r % 3);
        titleIndex++;
        if (index >= products.length) break;
        var accentB = getEditorialAccent(resources, titleIndex);
        index = drawEditorialCategoryModule(page, [top, split + gap, bottom, area.right], moduleTitles[titleIndex % moduleTitles.length], products, index, pattern.rightCount, resources, accentB, (r + 1) % 3);
        titleIndex++;
    }

    return index;
}

function buildEditorialCategoryModules(page, area, categorySections, resources, config) {
    if (!categorySections || categorySections.length === 0) return;
    var validSections = [];
    for (var i = 0; i < categorySections.length; i++) {
        if (categorySections[i] && categorySections[i].products && categorySections[i].products.length > 0) {
            validSections.push(categorySections[i]);
        }
    }
    if (validSections.length === 0) return;

    var gap = EDITORIAL_MODULAR_CONFIG.sectionGap;
    var rowCount = Math.ceil(validSections.length / 2);
    var rowH = ((area.bottom - area.top) - (rowCount - 1) * gap) / rowCount;
    resources.editorialNormalSlotOverride = calculateEditorialFittedNormalMetrics(area, validSections, resources, rowH, gap);
    var currentTop = area.top;

    for (var row = 0; row * 2 < validSections.length; row++) {
        var leftSection = validSections[row * 2];
        var rightSection = row * 2 + 1 < validSections.length ? validSections[row * 2 + 1] : null;
        var splitRatio = row % 2 === 0 ? 0.58 : 0.42;
        if (!rightSection) splitRatio = 1;
        var width = area.right - area.left;
        var leftRight = rightSection ? area.left + (width - gap) * splitRatio : area.right;
        var rowBottom = currentTop + rowH;
        if (row === rowCount - 1 || rowBottom > area.bottom) rowBottom = area.bottom;

        drawEditorialCategorySectionModule(page, [currentTop, area.left, rowBottom, leftRight], leftSection, resources, getEditorialAccent(resources, row * 2), row % 3);
        if (rightSection) {
            drawEditorialCategorySectionModule(page, [currentTop, leftRight + gap, rowBottom, area.right], rightSection, resources, getEditorialAccent(resources, row * 2 + 1), (row + 1) % 3);
        }

        currentTop = rowBottom + gap;
        if (currentTop >= area.bottom) break;
    }
}

function calculateEditorialFittedNormalMetrics(area, sections, resources, rowH, gap) {
    var base = getEditorialNormalSlotMetrics(resources, true);
    var fitted = {
        slotW: base.slotW,
        slotH: base.slotH,
        imageH: base.imageH,
        textH: base.textH,
        priceW: base.priceW,
        gap: base.gap,
        pad: base.pad,
        tabH: base.tabH,
        rowGap: base.rowGap
    };
    var minSlotH = base.slotH;
    var minSlotW = base.slotW;
    var width = area.right - area.left;

    for (var row = 0; row * 2 < sections.length; row++) {
        var rightSection = row * 2 + 1 < sections.length ? sections[row * 2 + 1] : null;
        var splitRatio = row % 2 === 0 ? 0.58 : 0.42;
        if (!rightSection) splitRatio = 1;
        var leftRight = rightSection ? area.left + (width - gap) * splitRatio : area.right;
        var leftFit = getEditorialFittedSlotForModule(sections[row * 2], leftRight - area.left, rowH, base);
        minSlotH = Math.min(minSlotH, leftFit.slotH);
        minSlotW = Math.min(minSlotW, leftFit.slotW);
        if (rightSection) {
            var rightFit = getEditorialFittedSlotForModule(rightSection, area.right - (leftRight + gap), rowH, base);
            minSlotH = Math.min(minSlotH, rightFit.slotH);
            minSlotW = Math.min(minSlotW, rightFit.slotW);
        }
    }

    minSlotH = Math.max(6 * (resources.scale || 1), minSlotH);
    minSlotW = Math.max(10 * (resources.scale || 1), minSlotW);
    fitted.slotH = minSlotH;
    fitted.slotW = minSlotW;
    fitted.imageH = Math.max(4 * (resources.scale || 1), fitted.slotH * 0.58);
    fitted.textH = Math.max(2 * (resources.scale || 1), fitted.slotH - fitted.imageH - 1.6);
    fitted.priceW = Math.min(fitted.priceW, Math.max(10 * (resources.scale || 1), fitted.slotW * 0.44));
    return fitted;
}

function getEditorialFittedSlotForModule(section, moduleW, rowH, metrics) {
    var productCount = section && section.products ? section.products.length : 0;
    if (productCount <= 0) return { slotW: metrics.slotW, slotH: metrics.slotH };
    var contentW = Math.max(1, moduleW - 2 * metrics.pad);
    var best = null;
    var maxCols = Math.min(4, productCount);
    for (var cols = 1; cols <= maxCols; cols++) {
        var rows = Math.ceil(productCount / cols);
        var availableSlotAreaH = rowH - metrics.tabH - metrics.pad - metrics.pad - (rows - 1) * metrics.rowGap - 2;
        var availableSlotAreaW = contentW - (cols - 1) * metrics.gap;
        var candidateW = availableSlotAreaW / Math.max(1, cols);
        var candidateH = availableSlotAreaH / Math.max(1, rows);
        if (candidateW <= 0 || candidateH <= 0) continue;
        var score = Math.min(candidateW / metrics.slotW, candidateH / metrics.slotH);
        if (!best || score > best.score) {
            best = { slotW: candidateW, slotH: candidateH, score: score };
        }
    }
    if (!best) return { slotW: Math.max(8, contentW), slotH: Math.max(8, rowH - metrics.tabH - 2 * metrics.pad) };
    return best;
}

function getEditorialAccent(resources, index) {
    var accents = [
        resources.colors.editorialGreen,
        resources.colors.editorialOrange,
        resources.colors.editorialBlue,
        resources.colors.editorialPurple,
        resources.colors.editorialGold
    ];
    return accents[index % accents.length];
}

function getEditorialNormalSlotMetrics(resources, ignoreOverride) {
    if (!ignoreOverride && resources && resources.editorialNormalSlotOverride) return resources.editorialNormalSlotOverride;
    var scale = resources.scale || 1;
    return {
        slotW: EDITORIAL_MODULAR_CONFIG.normalSlotWidth * scale,
        slotH: EDITORIAL_MODULAR_CONFIG.normalSlotHeight * scale,
        imageH: EDITORIAL_MODULAR_CONFIG.normalImageHeight * scale,
        textH: EDITORIAL_MODULAR_CONFIG.normalTextHeight * scale,
        priceW: EDITORIAL_MODULAR_CONFIG.normalPriceWidth * scale,
        gap: EDITORIAL_MODULAR_CONFIG.cardGap,
        pad: EDITORIAL_MODULAR_CONFIG.cardPadding,
        tabH: EDITORIAL_MODULAR_CONFIG.tabHeight * scale,
        rowGap: Math.max(1.5, EDITORIAL_MODULAR_CONFIG.cardGap)
    };
}

function getEditorialModuleColumnCount(contentW, productCount, metrics) {
    var maxCols = Math.max(1, Math.floor((contentW + metrics.gap) / (metrics.slotW + metrics.gap)));
    maxCols = Math.min(4, maxCols);
    if (productCount < maxCols) maxCols = productCount;
    return Math.max(1, maxCols);
}

function getEditorialModuleRequiredHeight(section, moduleW, resources) {
    var productCount = section && section.products ? section.products.length : 0;
    if (productCount <= 0) return 0;
    var metrics = getEditorialNormalSlotMetrics(resources);
    var contentW = Math.max(1, moduleW - 2 * metrics.pad);
    var cols = getEditorialModuleColumnCount(contentW, productCount, metrics);
    var rows = Math.ceil(productCount / cols);
    return metrics.tabH + metrics.pad + rows * metrics.slotH + (rows - 1) * metrics.rowGap + metrics.pad;
}

function drawEditorialCategorySectionModule(page, bounds, section, resources, accentColor, variant) {
    var products = section && section.products ? section.products : [];
    if (products.length === 0) return;
    var title = section.title || "CATEGORY";
    drawEditorialCategoryModule(page, bounds, title, products, 0, products.length, resources, accentColor, variant);
}

function drawEditorialCategoryModule(page, bounds, title, products, startIndex, capacity, resources, accentColor, variant) {
    if (startIndex >= products.length || capacity <= 0) return startIndex;
    var count = Math.min(capacity, products.length - startIndex);
    var scale = resources.scale || 1;
    var metrics = getEditorialNormalSlotMetrics(resources);
    try {
        var panel = page.rectangles.add({
            geometricBounds: bounds,
            fillColor: resources.colors.editorialWhite,
            strokeWeight: "0.45 pt",
            strokeColor: accentColor
        });
        panel.itemLayer = resources.layers.panels;
        applyMagazineCorner(panel, EDITORIAL_MODULAR_CONFIG.cornerRadius);
        applyMagazineShadow(panel, 10, 1.1, 3.5);
    } catch (panelErr) { }

    var tabH = metrics.tabH;
    var tabW = Math.min(bounds[3] - bounds[1] - 6, Math.max(28, title.length * 2.2 * scale));
    try {
        var tab = page.textFrames.add({
            geometricBounds: [bounds[0], bounds[1] + 3, bounds[0] + tabH, bounds[1] + 3 + tabW],
            contents: title,
            fillColor: accentColor,
            strokeWeight: 0
        });
        tab.itemLayer = resources.layers.panels;
        applyMagazineCorner(tab, 2);
        setFontAndSize(tab.parentStory.texts[0], getPriceFont(), PRICE_FONT_STYLE, "Paper", 5.5 * scale, 5.5 * scale);
        tab.paragraphs[0].justification = Justification.CENTER_ALIGN;
    } catch (tabErr) { }

    var inner = {
        top: bounds[0] + tabH + 2,
        left: bounds[1] + metrics.pad,
        bottom: bounds[2] - metrics.pad,
        right: bounds[3] - metrics.pad
    };
    var productBounds = buildEditorialStandardProductSlots(inner, count, metrics);

    for (var i = 0; i < count; i++) {
        placeEditorialNormalProduct(page, productBounds[i], products[startIndex + i], metrics, resources);
    }
    return startIndex + count;
}

function buildEditorialStandardProductSlots(area, count, metrics) {
    var bounds = [];
    if (count <= 0) return bounds;
    var contentW = area.right - area.left;
    var cols = getEditorialModuleColumnCount(contentW, count, metrics);
    var rows = Math.ceil(count / cols);
    var index = 0;
    for (var row = 0; row < rows; row++) {
        var remaining = count - index;
        var productsInRow = Math.min(cols, remaining);
        var rowW = productsInRow * metrics.slotW + (productsInRow - 1) * metrics.gap;
        var startX = area.left + Math.max(0, (contentW - rowW) / 2);
        var y1 = area.top + row * (metrics.slotH + metrics.rowGap);
        for (var col = 0; col < productsInRow; col++) {
            var x1 = startX + col * (metrics.slotW + metrics.gap);
            bounds.push([y1, x1, y1 + metrics.slotH, x1 + metrics.slotW]);
            index++;
        }
    }
    return bounds;
}

function placeEditorialNormalProduct(page, slotBounds, data, metrics, resources) {
    var pad = Math.max(0.8, metrics.pad * 0.45);
    var slotW = slotBounds[3] - slotBounds[1];
    var slotH = slotBounds[2] - slotBounds[0];
    var bottomZoneH = Math.max(4, Math.min(metrics.textH, slotH * 0.42));
    var imageBottom = Math.min(slotBounds[0] + pad + metrics.imageH, slotBounds[2] - pad - bottomZoneH);
    if (imageBottom <= slotBounds[0] + pad + 2) imageBottom = slotBounds[0] + pad + Math.max(2, slotH * 0.45);
    var localPriceW = Math.min(metrics.priceW, Math.max(5, (slotW - 2 * pad) * 0.44));
    var imageZone = [
        slotBounds[0] + pad,
        slotBounds[1] + pad,
        imageBottom,
        slotBounds[3] - pad
    ];
    var bottomTop = Math.min(imageZone[2] + 0.6, slotBounds[2] - pad - 3);
    var bottomBottom = slotBounds[2] - pad;
    var priceZone = [
        bottomTop,
        slotBounds[3] - pad - localPriceW,
        bottomBottom,
        slotBounds[3] - pad
    ];
    var descZone = [
        bottomTop,
        slotBounds[1] + pad,
        bottomBottom,
        priceZone[1] - 0.8
    ];
    if (descZone[3] <= descZone[1] + 2) {
        descZone[3] = slotBounds[3] - pad;
        priceZone[0] = Math.min(bottomBottom - 3, bottomTop + Math.max(2, (bottomBottom - bottomTop) * 0.45));
    }

    try {
        var imgFrame = page.rectangles.add({
            geometricBounds: imageZone,
            strokeWeight: 0,
            fillColor: "None"
        });
        removeFrameStroke(imgFrame);
        try { imgFrame.itemLayer = resources.layers.images; } catch (imgLayerErr) { }
        var imgFile = getOptimizedImageFile(getImageFile(data["@image"]));
        if (imgFile) {
            placeAndFitFullImageFrame(imgFrame, imgFile);
        }
        applyMagazineShadow(imgFrame, 10, 1, 2.5);

        var descFrame = page.textFrames.add({
            geometricBounds: descZone,
            contents: normalizeProductText(data.in || "").toUpperCase(),
            fillColor: "None",
            strokeWeight: 0
        });
        removeFrameStroke(descFrame);
        try { descFrame.itemLayer = resources.layers.names; } catch (nameLayerErr) { }
        try {
            descFrame.textFramePreferences.verticalJustification = VerticalJustification.TOP_ALIGN;
            descFrame.textFramePreferences.autoSizingType = AutoSizingTypeEnum.OFF;
            descFrame.textFramePreferences.insetSpacing = [0, 0, 0, 0];
            descFrame.paragraphs[0].justification = Justification.CENTER_ALIGN;
            descFrame.paragraphs[0].hyphenation = false;
        } catch (descPrefErr) { }
        setFontAndSize(descFrame.parentStory.texts[0], getDescFont(), DESC_FONT_STYLE, "OriginalBlack", Math.max(4.8, DESC_FONT_SIZE * 0.78), Math.max(5.2, DESC_LEADING * 0.78));
        shrinkFixedTextFrameToFit(descFrame, 4.4);

        var priceElements = createPriceElements(page, 0, 0, Math.max(18, metrics.priceW * 2.4), data);
        var priceGroup;
        if (priceElements.elements.length > 1) {
            try { priceGroup = page.groups.add(priceElements.elements); } catch (priceGroupErr) { priceGroup = priceElements.elements[0]; }
        } else {
            priceGroup = priceElements.elements[0];
        }
        try { priceGroup.itemLayer = resources.layers.prices; } catch (priceLayerErr) { }
        var pb = priceGroup.geometricBounds;
        priceGroup.move(undefined, [
            priceZone[3] - pb[3],
            priceZone[2] - pb[2]
        ]);

        try { priceGroup.bringToFront(); } catch (frontErr1) { }
        try { descFrame.bringToFront(); } catch (frontErr2) { }
    } catch (normalErr) {
        addWarning("Could not place editorial normal product: " + ((data && data.in) || "Unknown product"));
    }
}

/** Places the Compact Hero product in its calculated responsive bounds. */
function placeHero(page, bounds, product, config, drawCard) {
    if (!product || !drawCard) return;
    drawCard(page, bounds, product, "hero");
}

/** Places the four Compact Feature products in their calculated 2x2 bounds. */
function placeFeatures(page, boundsList, products, config, drawCard) {
    if (!boundsList || !products || !drawCard) return;
    var count = Math.min(boundsList.length, products.length);
    for (var i = 0; i < count; i++) {
        drawCard(page, boundsList[i], products[i], "feature");
    }
}

/** Places the first selected Premium product in the calculated Hero region. */
function placeHeroCard(page, bounds, product, config, drawCard) {
    if (!product || !drawCard) return;
    drawCard(page, bounds, product, "hero");
}

/** Places Feature #2 above Feature #3 and #4 in a responsive priority mosaic. */
function placeFeatureCards(page, area, products, gap, config, drawCard) {
    if (!products || products.length === 0 || !drawCard) return;
    var count = Math.min(3, products.length);
    if (count === 1) {
        drawCard(page, [area.top, area.left, area.bottom, area.right], products[0], "feature");
        return;
    }

    var rowHeight = (area.bottom - area.top - gap) / 2;
    var topBottom = area.top + rowHeight;
    drawCard(page, [area.top, area.left, topBottom, area.right], products[0], "feature");

    if (count === 2) {
        drawCard(page, [topBottom + gap, area.left, area.bottom, area.right], products[1], "feature");
        return;
    }

    var columnWidth = (area.right - area.left - gap) / 2;
    var secondRight = area.left + columnWidth;
    drawCard(page, [topBottom + gap, area.left, area.bottom, secondRight], products[1], "feature");
    drawCard(page, [topBottom + gap, secondRight + gap, area.bottom, area.right], products[2], "feature");
}

/**
 * Finds the rows and columns that best preserve the existing card proportion
 * while fitting every remaining product into the supplied rectangle.
 */
function calculateRemainingGrid(area, productCount, gap, targetRatio, preferredUnusedHeight, forceExactRatio, minimumRatio) {
    if (productCount <= 0) return { rows: 0, rowCounts: [] };

    var areaWidth = area.right - area.left;
    var areaHeight = area.bottom - area.top;
    targetRatio = targetRatio || 0.8;
    var best = null;

    if (forceExactRatio) {
        preferredUnusedHeight = Math.max(0, preferredUnusedHeight || 0);
        for (var exactCols = 1; exactCols <= productCount; exactCols++) {
            var exactRows = Math.ceil(productCount / exactCols);
            var exactCardWidth = (areaWidth - (exactCols - 1) * gap) / exactCols;
            var exactCardHeight = exactCardWidth / targetRatio;
            var exactTotalHeight = exactRows * exactCardHeight + (exactRows - 1) * gap;
            if (exactCardWidth <= 0 || exactCardHeight <= 0 || exactTotalHeight > areaHeight) continue;

            var exactEmptySlots = exactRows * exactCols - productCount;
            var unusedHeight = areaHeight - exactTotalHeight;
            var exactScore = Math.abs(unusedHeight - preferredUnusedHeight) / Math.max(1, areaHeight);
            exactScore += (exactEmptySlots / productCount) * 0.04;

            if (!best || exactScore < best.score) {
                best = {
                    rows: exactRows,
                    cols: exactCols,
                    cardWidth: exactCardWidth,
                    cardHeight: exactCardHeight,
                    totalHeight: exactTotalHeight,
                    exactRatio: true,
                    score: exactScore
                };
            }
        }
    }

    if (!forceExactRatio) {
        for (var rows = 1; rows <= productCount; rows++) {
            var cols = Math.ceil(productCount / rows);
            var cardWidth = (areaWidth - (cols - 1) * gap) / cols;
            var cardHeight = (areaHeight - (rows - 1) * gap) / rows;
            if (cardWidth <= 0 || cardHeight <= 0) continue;

            var ratio = cardWidth / cardHeight;
            if (minimumRatio && ratio < minimumRatio) continue;
            var emptySlots = rows * cols - productCount;
            var score = Math.abs(Math.log(ratio / targetRatio));
            score += (emptySlots / productCount) * 0.12;

            if (!best || score < best.score) {
                best = {
                    rows: rows,
                    cols: cols,
                    cardHeight: cardHeight,
                    score: score
                };
            }
        }
    }

    if (!best) best = { rows: 1, cols: productCount, cardHeight: areaHeight, score: 0 };

    best.rowCounts = [];
    var baseCount = Math.floor(productCount / best.rows);
    var remainder = productCount % best.rows;
    for (var r = 0; r < best.rows; r++) {
        best.rowCounts.push(baseCount + (r < remainder ? 1 : 0));
    }
    return best;
}

/** Places remaining products into the calculated grid and returns the new index. */
function placeRemainingGrid(page, area, products, startIndex, count, gap, config, drawCard, forceExactRatio, targetRatio, minimumRatio) {
    forceExactRatio = forceExactRatio === true;
    targetRatio = targetRatio || 0.8;
    var grid = calculateRemainingGrid(area, count, gap, targetRatio, 0, forceExactRatio, minimumRatio);
    var productIndex = startIndex;

    for (var r = 0; r < grid.rows; r++) {
        var columns = grid.rowCounts[r];
        if (columns <= 0) continue;
        // Keep the calculated row height fixed. Short rows widen only enough to
        // reach both margins, producing a small width-only ratio adjustment.
        var cardWidth = (area.right - area.left - (columns - 1) * gap) / columns;
        var rowLeft = area.left;
        var top = area.top + r * (grid.cardHeight + gap);
        var bottom = grid.exactRatio ? top + grid.cardHeight : (r === grid.rows - 1 ? area.bottom : top + grid.cardHeight);

        for (var c = 0; c < columns; c++) {
            if (productIndex >= products.length || productIndex >= startIndex + count) break;
            var left = rowLeft + c * (cardWidth + gap);
            var right = c === columns - 1 ? area.right : left + cardWidth;
            drawCard(page, [top, left, bottom, right], products[productIndex], "standard");
            productIndex++;
        }
    }

    return productIndex;
}

/** Delegates Compact remaining products to the existing automatic grid engine. */
function placeRemainingProducts(page, area, products, startIndex, count, gap, config, drawCard) {
    return placeRemainingGrid(
        page,
        area,
        products,
        startIndex,
        count,
        gap,
        config,
        drawCard,
        false,
        COMPACT_CARD_ASPECT_RATIO,
        COMPACT_CARD_ASPECT_RATIO
    );
}


function add18ProductsGrid(doc, headerHeight, footerHeight, marginSize, hasHeader, topMargin, config) {
    var page = doc.pages[0];
    var bounds = page.bounds;
    var pageTop = bounds[0];
    var pageLeft = bounds[1];
    var pageBottom = bounds[2];
    var pageRight = bounds[3];

    var marginTop = pageTop + (topMargin || marginSize);
    var marginBottom = pageBottom - marginSize;
    var marginLeft = pageLeft + marginSize;
    var marginRight = pageRight - marginSize;

    var gridTop = marginTop;
    if (hasHeader) {
        gridTop += headerHeight + 1; // 1mm spacing below header
    }

    var gridBottom = marginBottom - footerHeight - 1; // 1mm spacing above footer

    var totalWidth = marginRight - marginLeft;
    var totalHeight = gridBottom - gridTop;

    var columns = 4;
    var rows = 6;
    var gutter = 0.5; // 0.5mm gap between rectangles

    var heroHeight = 62;
    var normalCellWidth = (totalWidth - (gutter * (columns - 1))) / columns;

    var middleCellHeight = (totalHeight - (2 * heroHeight) - (3 * gutter)) / 2;
    var topRowCellHeight = (heroHeight - gutter) / 2;

    var gridColor;
    try {
        gridColor = doc.colors.item("Grid Green");
        if (!gridColor.isValid) {
            gridColor = doc.colors.add();
            gridColor.name = "Grid Green";
            gridColor.model = ColorModel.PROCESS;
            gridColor.space = ColorSpace.RGB;
            gridColor.colorValue = [132, 194, 106];
        }
    } catch (e) {
        gridColor = doc.colors.add();
        gridColor.name = "Grid Green";
        gridColor.model = ColorModel.PROCESS;
        gridColor.space = ColorSpace.RGB;
        gridColor.colorValue = [132, 194, 106];
    }

    var currentY = gridTop;
    for (var r = 0; r < rows; r++) {
        var currentHeight;
        if (r === 0 || r === 1 || r === 4 || r === 5) {
            currentHeight = topRowCellHeight;
        } else {
            currentHeight = middleCellHeight;
        }

        var currentX = marginLeft;

        for (var c = 0; c < columns; c++) {
            var isTopLeftMergeHead = (r === 0 && c === 0);
            var isBottomRightMergeHead = (r === 4 && c === 2);

            if (r === 0 && c === 1) continue;
            if (r === 4 && c === 3) continue;

            if (r === 1 && (c === 0 || c === 1)) {
                currentX += normalCellWidth + gutter;
                continue;
            }
            if (r === 5 && (c === 2 || c === 3)) {
                currentX += normalCellWidth + gutter;
                continue;
            }

            var currentWidth = normalCellWidth;
            var actualHeight = currentHeight;

            if (isTopLeftMergeHead || isBottomRightMergeHead) {
                currentWidth = (normalCellWidth * 2) + gutter;
                actualHeight = heroHeight;
            }

            if (globalProductIndex < globalProductData.length) {
                var bounds = [currentY, currentX, currentY + actualHeight, currentX + currentWidth];
                createProductCard(page, bounds, globalProductData[globalProductIndex], currentWidth, actualHeight, config);
                globalProductIndex++;
            } else {
                // Out of products, optionally draw empty box
                var rect = page.rectangles.add();
                rect.geometricBounds = [currentY, currentX, currentY + actualHeight, currentX + currentWidth];
                rect.strokeWeight = 0;
                try {
                    rect.fillColor = doc.colors.item("Grid Green");
                } catch (e) { }
            }

            currentX += currentWidth + gutter;
        }
        currentY += currentHeight + gutter;
    }
}

function addProductsGridA3(doc, headerHeight, footerHeight, marginSize, hasHeader, is29Products, topMargin, config) {
    var page = doc.pages[0];
    var bounds = page.bounds;
    var pageTop = bounds[0];
    var pageLeft = bounds[1];
    var pageBottom = bounds[2];
    var pageRight = bounds[3];

    var marginTop = pageTop + (topMargin || marginSize);
    var marginBottom = pageBottom - marginSize;
    var marginLeft = pageLeft + marginSize;
    var marginRight = pageRight - marginSize;

    var gridTop = marginTop;
    if (hasHeader) {
        gridTop += headerHeight + 1; // 1mm spacing below header
    }

    var gridBottom = marginBottom - footerHeight - 1; // 1mm spacing above footer

    var totalWidth = marginRight - marginLeft;
    var totalHeight = gridBottom - gridTop;

    var columns = 5;
    var rows = is29Products ? 7 : 6;
    var gutter = 0.5; // 0.5mm gap between rectangles

    var heroHeight = 112;
    var normalCellWidth = (totalWidth - (gutter * (columns - 1))) / columns;

    var middleRowsCount = rows - 4;
    var middleGuttersCount = rows - 3;
    var middleCellHeight = (totalHeight - (2 * heroHeight) - (middleGuttersCount * gutter)) / middleRowsCount;
    var topRowCellHeight = (heroHeight - gutter) / 2;

    var gridColor;
    try {
        gridColor = doc.colors.item("Grid Green");
        if (!gridColor.isValid) {
            gridColor = doc.colors.add();
            gridColor.name = "Grid Green";
            gridColor.model = ColorModel.PROCESS;
            gridColor.space = ColorSpace.RGB;
            gridColor.colorValue = [132, 194, 106];
        }
    } catch (e) {
        gridColor = doc.colors.add();
        gridColor.name = "Grid Green";
        gridColor.model = ColorModel.PROCESS;
        gridColor.space = ColorSpace.RGB;
        gridColor.colorValue = [132, 194, 106];
    }

    var currentY = gridTop;
    for (var r = 0; r < rows; r++) {
        var currentHeight;
        if (r === 0 || r === 1 || r === rows - 2 || r === rows - 1) {
            currentHeight = topRowCellHeight;
        } else {
            currentHeight = middleCellHeight;
        }

        var currentX = marginLeft;

        for (var c = 0; c < columns; c++) {
            var isTopLeftMergeHead = (r === 0 && c === 0);
            var isBottomRightMergeHead = (r === rows - 2 && c === 3);

            if (r === 0 && c === 1) continue;
            if (r === rows - 2 && c === 4) continue;

            if (r === 1 && (c === 0 || c === 1)) {
                currentX += normalCellWidth + gutter;
                continue;
            }
            if (r === rows - 1 && (c === 3 || c === 4)) {
                currentX += normalCellWidth + gutter;
                continue;
            }

            var currentWidth = normalCellWidth;
            var actualHeight = currentHeight;

            if (isTopLeftMergeHead || isBottomRightMergeHead) {
                currentWidth = (normalCellWidth * 2) + gutter;
                actualHeight = heroHeight;
            }

            if (globalProductIndex < globalProductData.length) {
                var bounds = [currentY, currentX, currentY + actualHeight, currentX + currentWidth];
                createProductCard(page, bounds, globalProductData[globalProductIndex], currentWidth, actualHeight, config);
                globalProductIndex++;
            } else {
                // Out of products, optionally draw empty box
                var rect = page.rectangles.add();
                rect.geometricBounds = [currentY, currentX, currentY + actualHeight, currentX + currentWidth];
                rect.strokeWeight = 0;
                try {
                    rect.fillColor = doc.colors.item("Grid Green");
                } catch (e) { }
            }

            currentX += currentWidth + gutter;
        }
        currentY += currentHeight + gutter;
    }
}


function generateReferenceOfferTemplate(config) {
    var startPage = config.mode === "single" ? config.pageNum : 1;
    var endPage = config.mode === "single" ? config.pageNum : (startPage + config.pageNum - 1);
    var dims = getTemplateDimensions(config);

    for (var i = startPage; i <= endPage; i++) {
        var isFirstPage = (i === 1);
        var docPreset = getDocumentPreset(config, isFirstPage);
        var doc = app.documents.add(true, docPreset);
        docPreset.remove();
        doc.name = "Page-" + i;
        doc.viewPreferences.horizontalMeasurementUnits = MeasurementUnits.MILLIMETERS;
        doc.viewPreferences.verticalMeasurementUnits = MeasurementUnits.MILLIMETERS;

        applyBleeds(doc, config, i);
        setupEnvironment(doc);

        var isLastPage = config.mode === "single" ? config.isLastPage : (i === endPage);
        var page = doc.pages[0];
        decoratePage(doc, config, i, isLastPage, dims, page);

        addReferenceOfferGrid(page, dims, config, i);
    }
}

function addReferenceOfferGrid(page, dims, config, pageNum) {
    var pageBounds = page.bounds;
    var isFirstPage = pageNum === 1;
    var footerHeight = isFirstPage ? dims.firstPageFooterHeight : dims.otherPageFooterHeight;
    var topMargin = dims.marginSize;

    if (isFirstPage) {
        if (dims.firstPageProductTop) topMargin = dims.firstPageProductTop;
        else if (config.pageSize === "A3") topMargin = dims.productAreaTopA3 || 100;
        else if (config.pageSize === "A4") topMargin = dims.productAreaTopA4 || 72;
        else topMargin = dims.firstPageHeaderHeight + dims.marginSize + 2;
    } else if (config.headerMode === "With Rectangle") {
        topMargin += dims.innerPageHeaderHeight + 2;
    }

    var area = {
        top: pageBounds[0] + topMargin,
        left: pageBounds[1] + dims.marginSize,
        bottom: pageBounds[2] - dims.marginSize - footerHeight - 3,
        right: pageBounds[3] - dims.marginSize
    };

    var columns = 3;
    var rows = config.pageSize === "A3" ? 6 : 5;
    var cellW = (area.right - area.left) / columns;
    var cellH = (area.bottom - area.top) / rows;

    drawReferenceOfferSeparators(page, area, columns, rows);

    var cardConfig = {
        cardStrokeMode: "Without Stroke",
        premiumImagePriority: true,
        referenceOfferShadow: true
    };

    for (var r = 0; r < rows; r++) {
        for (var c = 0; c < columns; c++) {
            if (globalProductIndex >= globalProductData.length) return;
            var bounds = [
                area.top + r * cellH,
                area.left + c * cellW,
                area.top + (r + 1) * cellH,
                area.left + (c + 1) * cellW
            ];
            createProductCard(page, bounds, globalProductData[globalProductIndex], cellW, cellH, cardConfig);
            globalProductIndex++;
        }
    }
}

function drawReferenceOfferSeparators(page, area, columns, rows) {
    var doc = getParentDocument(page);
    var lineColor = getOrCreateRGBSwatch(doc, "Reference Offer Separator", [170, 170, 170]);
    var i;

    for (i = 1; i < columns; i++) {
        var x = area.left + i * ((area.right - area.left) / columns);
        drawReferenceSeparatorLine(page, [area.top, x, area.bottom, x], lineColor);
    }

    for (i = 1; i < rows; i++) {
        var y = area.top + i * ((area.bottom - area.top) / rows);
        drawReferenceSeparatorLine(page, [y, area.left, y, area.right], lineColor);
    }
}

function drawReferenceSeparatorLine(page, bounds, lineColor) {
    try {
        var line = page.graphicLines.add({ geometricBounds: bounds });
        line.strokeWeight = "0.35 pt";
        line.strokeColor = lineColor;
        try { line.strokeType = "Dashed (3 and 2)"; } catch (dashErr) {
            try { line.strokeType = "Dashed"; } catch (dashErr2) { }
        }
    } catch (lineErr) { }
}


function addOfferText(page, xPos, yPos, fontSize, config) {

    var doc = getParentDocument(page);
    var bounds = page.bounds;
    var pageTop = bounds[0];
    var pageLeft = bounds[1];

    var whiteColor = doc.swatches.item("Paper");

    var textFrame = page.textFrames.add();

    textFrame.geometricBounds = [
        pageTop + yPos,
        pageLeft + xPos,
        pageTop + yPos + 10,
        pageLeft + xPos + 150
    ];

    textFrame.contents = (config && config.offerText) ? config.offerText : "Offer valid from: 2026 Xxxxx xxth to xxth only.";

    var allText = textFrame.texts[0];

    try {
        allText.appliedFont = app.fonts.item("Calibri\tBold");
    } catch (e) {
        try {
            allText.appliedFont = app.fonts.item("Calibri");
            allText.fontStyle = "Bold";
        } catch (e2) {
            allText.appliedFont = app.fonts.item("Arial\tBold");
        }
    }

    allText.pointSize = fontSize + "pt";
    allText.fillColor = whiteColor;

    textFrame.fit(FitOptions.FRAME_TO_CONTENT);
}

function getOrCreateRgbColor(doc, name, rgb) {
    try {
        var color = doc.colors.item(name);
        if (!color.isValid) {
            color = doc.colors.add({
                name: name,
                model: ColorModel.PROCESS,
                space: ColorSpace.RGB,
                colorValue: rgb
            });
        }
        return color;
    } catch (colorErr) {
        try {
            var fallback = doc.colors.add();
            fallback.name = name;
            fallback.model = ColorModel.PROCESS;
            fallback.space = ColorSpace.RGB;
            fallback.colorValue = rgb;
            return fallback;
        } catch (fallbackErr) { }
    }
    return doc.swatches.item("None");
}

function addCenteredPlacedRectangle(page, rectWidth, rectHeight, top, marginSize, imageFile, warningLabel) {
    var doc = getParentDocument(page);
    var bounds = page.bounds;
    var pageLeft = bounds[1];
    var pageRight = bounds[3];
    var marginLeft = pageLeft + marginSize;
    var marginRight = pageRight - marginSize;
    var centerX = (marginLeft + marginRight) / 2;
    var rectLeft = centerX - (rectWidth / 2);
    var rect = page.rectangles.add({
        geometricBounds: [bounds[0] + top, rectLeft, bounds[0] + top + rectHeight, rectLeft + rectWidth],
        strokeWeight: 0,
        fillColor: doc.swatches.item("None")
    });

    var file = new File(imageFile);
    if (file.exists) {
        try {
            rect.place(file);
            rect.fit(FitOptions.FILL_PROPORTIONALLY);
        } catch (placeErr) {
            addWarning("Could not place " + warningLabel + ": " + imageFile);
        }
    } else {
        addWarning("Missing " + warningLabel + ": " + imageFile);
    }
    return rect;
}

function addAlQuozFirstPageOfferText(page, dims, config, footerBounds) {
    var doc = getParentDocument(page);
    var textTop = footerBounds[0] + 0.96;
    var textLeft = footerBounds[1] + 8;
    var textFrame = page.textFrames.add({
        geometricBounds: [
            textTop,
            textLeft,
            textTop + 8,
            footerBounds[3] - 2
        ],
        contents: (config && config.offerText) ? config.offerText : "Offer Valid from : Xxxx xxst to  xxnd Only.",
        fillColor: "None",
        strokeWeight: 0
    });
    removeFrameStroke(textFrame);
    try {
        var allText = textFrame.texts[0];
        try { allText.appliedFont = app.fonts.item("D-DIN Exp\tDINExp-Bold"); } catch (fontErr1) {
            try { allText.appliedFont = app.fonts.item("D-DIN Exp"); allText.fontStyle = "DINExp-Bold"; } catch (fontErr2) { }
        }
        allText.pointSize = dims.alQuozOfferTextSize + " pt";
        allText.leading = dims.alQuozOfferTextSize + " pt";
        allText.fillColor = doc.swatches.item("OriginalBlack");
        textFrame.fit(FitOptions.FRAME_TO_CONTENT);
        removeFrameStroke(textFrame);
    } catch (textErr) { }
    return textFrame;
}

function decorateAlQuozFirstPage(page, dims, config) {
    var doc = getParentDocument(page);
    var top = dims.marginSize;
    var isMango = config && config.location && config.location.indexOf("Mango Market 6") !== -1;
    var topAsset = isMango ? ASSET_PATHS.footers.mangoFirstTop : ASSET_PATHS.footers.alQuozFirstTop;
    var footerAsset = isMango ? ASSET_PATHS.footers.mangoFirstFooter : ASSET_PATHS.footers.alQuozFirstFooter;
    var labelPrefix = isMango ? "Mango" : "Al Quoz";
    addCenteredPlacedRectangle(page, dims.alQuozFirstTopWidth, dims.alQuozFirstTopHeight, top, dims.marginSize, topAsset, labelPrefix + " first-page top asset");

    var yellowTop = top + dims.alQuozFirstTopHeight;
    var yellowColor = getOrCreateRgbColor(doc, "Al Quoz First Page Yellow", [255, 221, 0]);
    var bounds = page.bounds;
    var marginLeft = bounds[1] + dims.marginSize;
    var marginRight = bounds[3] - dims.marginSize;
    var centerX = (marginLeft + marginRight) / 2;
    var yellowLeft = centerX - (dims.alQuozFirstYellowWidth / 2);
    page.rectangles.add({
        geometricBounds: [bounds[0] + yellowTop, yellowLeft, bounds[0] + yellowTop + dims.alQuozFirstYellowHeight, yellowLeft + dims.alQuozFirstYellowWidth],
        strokeWeight: 0,
        fillColor: yellowColor
    });

    var footerRect = addCenteredPlacedRectangle(page, dims.alQuozFirstFooterWidth, dims.alQuozFirstFooterHeight, bounds[2] - bounds[0] - dims.marginSize - dims.alQuozFirstFooterHeight, dims.marginSize, footerAsset, labelPrefix + " first-page footer asset");
    addAlQuozFirstPageOfferText(page, dims, config, footerRect.geometricBounds);
}

function addPriceTags(page, tagFiles, tagRightOffset) {

    var doc = getParentDocument(page);
    var badgeLayer = null;
    try {
        badgeLayer = getOrCreateLayer(doc, "Badges");
        badgeLayer.move(LocationOptions.AT_BEGINNING);
    } catch (badgeLayerErr) { }
    var bounds = page.bounds;
    var pageTop = bounds[0];
    var pageRight = bounds[3];
    var pageHeight = bounds[2] - bounds[0];

    var tagSize = 17;
    var spacing = 2;
    var rightOffset = (tagRightOffset !== undefined) ? tagRightOffset : 10;

    var totalHeight = (tagSize * tagFiles.length) + (spacing * Math.max(0, tagFiles.length - 1));
    var startY = pageTop + ((pageHeight - totalHeight) / 2);

    var tagLeft = pageRight + rightOffset;
    var tagRight = tagLeft + tagSize;

    for (var i = 0; i < tagFiles.length; i++) {
        var tagTop = startY + (i * (tagSize + spacing));
        var tagBottom = tagTop + tagSize;

        var currentTagLeft = tagLeft;
        var currentTagRight = tagRight;

        // Add extra offset for the snippet file specifically for A3 size
        if (tagFiles[i].indexOf(".idms") !== -1 && pageHeight > 400) {
            currentTagLeft += 30; // Move an extra 30mm right
            currentTagRight += 30;
        }

        var tagRect = page.rectangles.add();
        tagRect.geometricBounds = [tagTop, currentTagLeft, tagBottom, currentTagRight];
        tagRect.strokeWeight = 0;
        tagRect.fillColor = doc.swatches.item("None");
        if (badgeLayer) {
            try { tagRect.itemLayer = badgeLayer; } catch (tagLayerErr) { }
        }

        var tagFile = new File(tagFiles[i]);

        if (tagFile.exists) {
            try {
                tagRect.place(tagFile);
                tagRect.fit(FitOptions.PROPORTIONALLY);
                tagRect.fit(FitOptions.FRAME_TO_CONTENT);
                try { tagRect.bringToFront(); } catch (frontErr) { }
            } catch (e) {
                addWarning("Could not place price tag: " + tagFiles[i]);
            }
        } else {
            addWarning("Missing price tag asset: " + tagFiles[i]);
        }
    }
}

function addHeaderRectangle(page, rectWidth, rectHeight, marginSize) {

    var doc = getParentDocument(page);
    var lightGreen;
    try {
        lightGreen = doc.colors.item("Light Green");
        if (!lightGreen.isValid) {
            lightGreen = doc.colors.add();
            lightGreen.name = "Light Green";
            lightGreen.model = ColorModel.PROCESS;
            lightGreen.space = ColorSpace.RGB;
            lightGreen.colorValue = [144, 238, 144];
        }
    } catch (e) {
        lightGreen = doc.colors.add();
        lightGreen.name = "Light Green";
        lightGreen.model = ColorModel.PROCESS;
        lightGreen.space = ColorSpace.RGB;
        lightGreen.colorValue = [144, 238, 144];
    }

    var bounds = page.bounds;
    var pageTop = bounds[0];
    var pageLeft = bounds[1];
    var pageRight = bounds[3];
    var marginTop = pageTop + marginSize;
    var marginLeft = pageLeft + marginSize;
    var marginRight = pageRight - marginSize;
    var centerX = (marginLeft + marginRight) / 2;
    var rectLeft = centerX - (rectWidth / 2);
    var rectRight = centerX + (rectWidth / 2);

    var headerRect = page.rectangles.add();
    headerRect.geometricBounds = [marginTop, rectLeft, marginTop + rectHeight, rectRight];
    headerRect.strokeWeight = 0;
    headerRect.fillColor = lightGreen;

    return headerRect; // Return the created rectangle for potential deletion
}

function addFooterRectangle(page, rectWidth, rectHeight, marginSize, imageFile) {

    var doc = getParentDocument(page);
    var bounds = page.bounds;
    var pageLeft = bounds[1];
    var pageBottom = bounds[2];
    var pageRight = bounds[3];
    var marginLeft = pageLeft + marginSize;
    var marginBottom = pageBottom - marginSize;
    var marginRight = pageRight - marginSize;
    var centerX = (marginLeft + marginRight) / 2;
    var rectLeft = centerX - (rectWidth / 2);
    var rectRight = centerX + (rectWidth / 2);

    var rect = page.rectangles.add();
    rect.geometricBounds = [marginBottom - rectHeight, rectLeft, marginBottom, rectRight];
    rect.strokeWeight = 0;
    rect.fillColor = doc.swatches.item("None");

    var file = new File(imageFile);

    if (file.exists) {
        try {
            rect.place(file);
            rect.fit(FitOptions.FILL_PROPORTIONALLY);
        } catch (e) {
            addWarning("Could not place footer: " + imageFile);
        }
    } else {
        addWarning("Missing footer asset: " + imageFile);
    }
}

function addLogoToFirstPage(page, xPos, yPos, size, imagePath) {
    var doc = getParentDocument(page);
    var bounds = page.bounds;
    var pageTop = bounds[0];
    var pageLeft = bounds[1];

    var halfSize = size / 2;
    var rect = page.rectangles.add();
    rect.geometricBounds = [pageTop + yPos - halfSize, pageLeft + xPos - halfSize, pageTop + yPos + halfSize, pageLeft + xPos + halfSize];
    rect.strokeWeight = 0;
    rect.fillColor = doc.swatches.item("None");

    var file = new File(imagePath);
    if (file.exists) {
        try {
            rect.place(file);
            rect.fit(FitOptions.CONTENT_TO_FRAME);
        } catch (e) {
            addWarning("Could not place logo: " + imagePath);
        }
    } else {
        addWarning("Missing logo asset: " + imagePath);
    }
}



function createProductCardStable(page, bounds, data, cardWidth, cardHeight, config) {
    var items = [];

    try {
        var premiumImagePriority = !!(config && config.premiumImagePriority);
        var optimizeEmptySpace = !!(config && config.heroAutoFitLowerOptimizeSpace);
        var magazineTemplateProduct = !!(config && config.magazineTemplateProduct);
        var magazineProductRole = config && config.magazineProductRole ? config.magazineProductRole : "";
        var compactPremiumProduct = !!(config && config.compactPremiumProduct);
        var compactPremiumStandardProduct = compactPremiumProduct && magazineProductRole === "standard";
        var bg = null;
        if (!(config && config.cardStrokeMode === "Without Stroke")) {
            bg = page.rectangles.add({
                geometricBounds: bounds,
                fillColor: "CardWhite",
                strokeWeight: "0.5pt",
                strokeColor: "DashedStrokeColor"
            });
            try {
                bg.strokeType = "Dashed (3 and 2)";
            } catch (e) {
                try { bg.strokeType = "Dashed"; } catch (e2) { }
            }
            if (config && config.heroAutoFitLowerCardStyle) {
                applyMagazineCorner(bg, 4);
            }
            items.push(bg);
        }

        var cardW = bounds[3] - bounds[1];
        var cardH = bounds[2] - bounds[0];
        var pad = premiumImagePriority
            ? Math.max(0.8, Math.min(1.5, Math.min(cardW, cardH) * 0.028))
            : Math.max(1.4, Math.min(2.4, Math.min(cardW, cardH) * 0.045));
        var gap = premiumImagePriority ? 0.55 : 0.8;
        var left = bounds[1] + pad;
        var right = bounds[3] - pad;
        var top = bounds[0] + pad;
        var bottom = bounds[2] - pad;
        var usableW = right - left;
        var usableH = bottom - top;
        var imgFile = getOptimizedImageFile(getImageFile(data["@image"]));
        var imageAspect = imgFile ? getImageAspectRatio(imgFile) : 1;
        var layoutAspect = imageAspect;
        if (!layoutAspect || layoutAspect <= 0) layoutAspect = 1;
        if (layoutAspect < 0.25) layoutAspect = 0.25;
        if (layoutAspect > 4) layoutAspect = 4;
        var imageShape = "normal";
        if (imageAspect >= 1.35) imageShape = "wide";
        else if (imageAspect <= 0.78) imageShape = "tall";

        var nameText = normalizeProductText(data.in || "").toUpperCase();
        var words = nameText === "" ? [] : nameText.split(/\s+/);

        // Build the price at natural size. Compact Premium only reduces the
        // price when the right/bottom lockup is tight enough to collide with
        // the product or leave the description disconnected.
        var compactNeedsSmallerPrice = compactPremiumStandardProduct && (words.length >= 5 || nameText.length > 30);
        var compactNeedsSmallerDesc = compactPremiumStandardProduct && (words.length >= 5 || nameText.length > 30);
        var compactPriceScale = compactNeedsSmallerPrice ? 0.82 : 1;
        var compactDescScale = compactNeedsSmallerDesc ? 0.82 : 1;
        var priceElements = createPriceElements(page, 0, 0, 100, data, compactPriceScale);
        var priceGroup;
        if (priceElements.elements.length > 1) {
            try { priceGroup = page.groups.add(priceElements.elements); } catch (pe) { priceGroup = priceElements.elements[0]; }
        } else {
            priceGroup = priceElements.elements[0];
        }

        var pb = priceGroup.geometricBounds;
        var priceW = pb[3] - pb[1];
        var priceH = pb[2] - pb[0];

        var descH = Math.max(7, Math.min(12, usableH * 0.20));
        if (words.length > 4 || nameText.length > 28) descH = Math.max(descH, Math.min(15, usableH * 0.28));
        descH = Math.min(descH, Math.max(6, usableH * 0.34));

        var descLeft = left;
        var descRight = right;
        var descBottom = bottom;
        var descTop = descBottom - descH;
        var contentBottom = descTop - gap;
        var contentH = Math.max(8, contentBottom - top);

        // Score two collision-free arrangements. The winning layout is the one that
        // shows the complete proportional image at the largest useful area.
        var topPriceLeft = right - priceW;
        var topPriceBottom = contentBottom;
        var topPriceTop = topPriceBottom - priceH;
        var topZoneW = usableW;
        var topZoneH = Math.max(4, topPriceTop - gap - top);
        var topRenderW = Math.min(topZoneW, topZoneH * layoutAspect);
        var topRenderH = topRenderW / layoutAspect;
        var topScore = topRenderW * topRenderH;

        var sidePriceLeft = right - priceW;
        var sidePriceTop = top + Math.max(0, (contentH - priceH) * 0.54);
        var sidePriceBottom = sidePriceTop + priceH;
        if (sidePriceBottom > contentBottom) {
            sidePriceBottom = contentBottom;
            sidePriceTop = sidePriceBottom - priceH;
        }
        var sideZoneW = Math.max(4, sidePriceLeft - gap - left);
        var sideZoneH = contentH;
        var sideRenderW = Math.min(sideZoneW, sideZoneH * layoutAspect);
        var sideRenderH = sideRenderW / layoutAspect;
        var sideScore = sideRenderW * sideRenderH;
        if (imageAspect < 1.15) sideScore *= 1.12;
        if (sideZoneW < usableW * 0.42) sideScore *= 0.70;
        var topEmptyScore = (topZoneW * topZoneH) - topScore;
        var sideEmptyScore = (sideZoneW * sideZoneH) - sideScore;

        var bottomLockupH = Math.max(descH, priceH);
        var bottomLockupTop = bottom - bottomLockupH;
        var bottomPriceLeft = right - priceW;
        var bottomPriceTop = bottom - priceH;
        var bottomDescLeft = left;
        var bottomDescRight = bottomPriceLeft - gap;
        var bottomDescW = bottomDescRight - bottomDescLeft;
        var bottomDescTop = bottomLockupTop;
        var bottomZoneW = usableW;
        var bottomZoneH = Math.max(4, bottomLockupTop - gap - top);
        var bottomRenderW = Math.min(bottomZoneW, bottomZoneH * layoutAspect);
        var bottomRenderH = bottomRenderW / layoutAspect;
        var bottomScore = bottomRenderW * bottomRenderH;
        var bottomEmptyScore = (bottomZoneW * bottomZoneH) - bottomScore;
        var canUseBottomLockup = optimizeEmptySpace && bottomDescW >= Math.max(10, usableW * 0.30) && bottomZoneH >= usableH * 0.34;

        var verticalPanelW = Math.max(priceW + 1.2, usableW * 0.42);
        var canUseVerticalDetails = imageShape === "tall" && verticalPanelW <= usableW - 12;
        var preferWideTallSideLayout = optimizeEmptySpace && imageShape === "tall" && imageAspect <= 0.68 && canUseVerticalDetails;
        var magazineLooksGenuinelyWide = imageAspect >= 1.55;
        var compactLooksWideEnoughForBottom = compactPremiumStandardProduct && imageAspect >= 0.86;
        var forceMagazineRightLockup = magazineTemplateProduct && magazineProductRole !== "hero" && !magazineLooksGenuinelyWide && !compactLooksWideEnoughForBottom;
        var forceMagazineWideLockup = (magazineTemplateProduct && magazineProductRole !== "hero" && magazineLooksGenuinelyWide) || compactLooksWideEnoughForBottom;
        if (forceMagazineRightLockup) {
            verticalPanelW = compactPremiumStandardProduct
                ? Math.max(priceW + 0.8, Math.min(usableW * 0.32, 20))
                : Math.max(priceW + 1.2, Math.min(usableW * 0.38, 24));
            if (verticalPanelW <= usableW - 10) {
                canUseVerticalDetails = true;
                preferWideTallSideLayout = true;
            }
        }
        // A marginal side-layout win can make ordinary magazine products look
        // unnecessarily narrow. Switch only when it produces a meaningful gain;
        // genuinely tall packs still retain the dedicated vertical arrangement.
        var useSideLayout = canUseVerticalDetails || sideScore > topScore * (premiumImagePriority ? 1.16 : 1);
        if (optimizeEmptySpace && !canUseVerticalDetails) {
            var sideHasEnoughImageRoom = sideZoneW >= usableW * 0.34;
            var sideReducesEmptySpace = sideEmptyScore < topEmptyScore * 0.82;
            var sideKeepsGoodImageSize = sideScore > topScore * 0.86;
            useSideLayout = sideHasEnoughImageRoom && (sideReducesEmptySpace || sideKeepsGoodImageSize);
        }
        var useBottomLockup = false;
        if (canUseBottomLockup && !preferWideTallSideLayout) {
            var bottomBeatsTop = bottomScore >= topScore * 0.88 && bottomEmptyScore <= topEmptyScore * 0.92;
            var bottomBeatsSide = !useSideLayout || (bottomScore >= sideScore * 0.92 && bottomEmptyScore <= sideEmptyScore * 0.92);
            useBottomLockup = true;
            if (bottomScore < Math.max(topScore, sideScore) * 0.58) useBottomLockup = bottomBeatsTop && bottomBeatsSide;
            if (useBottomLockup) useSideLayout = false;
        }
        if (forceMagazineWideLockup) {
            useSideLayout = false;
            useBottomLockup = true;
        }
        if (preferWideTallSideLayout && canUseVerticalDetails) useSideLayout = true;
        var useVerticalDetails = useSideLayout && canUseVerticalDetails;
        var targetPriceLeft = useBottomLockup ? bottomPriceLeft : (useSideLayout ? sidePriceLeft : topPriceLeft);
        var targetPriceTop = useBottomLockup ? bottomPriceTop : (useSideLayout ? sidePriceTop : topPriceTop);

        if (useVerticalDetails) {
            descLeft = right - verticalPanelW;
            descRight = right;
            if (forceMagazineRightLockup) {
                var magazineDescW = compactPremiumStandardProduct
                    ? Math.min(verticalPanelW, Math.max(priceW * 0.88, 13, usableW * 0.22))
                    : Math.min(verticalPanelW, Math.max(priceW * 1.10, 18, usableW * 0.30));
                descLeft = right - magazineDescW;
            } else if (optimizeEmptySpace) {
                var optimizedDescW = Math.max(priceW * 0.72, Math.min(verticalPanelW * 0.72, usableW * 0.25));
                descLeft = right - optimizedDescW;
            }
            descBottom = bottom;
            var verticalDescNeed = Math.max(12, descH * 1.45);
            if (forceMagazineRightLockup) {
                verticalDescNeed = compactPremiumStandardProduct
                    ? Math.max(12, Math.min(usableH * 0.40, (words.length > 5 || nameText.length > 32) ? 20 : 17))
                    : Math.max(16, Math.min(usableH * 0.46, (words.length > 5 || nameText.length > 32) ? 24 : 20));
                descTop = bottom - verticalDescNeed;
                targetPriceTop = descTop - (compactPremiumStandardProduct ? 0.3 : gap) - priceH;
                if (targetPriceTop < top) {
                    targetPriceTop = top;
                    descTop = Math.min(bottom - 10, targetPriceTop + priceH + gap);
                }
            } else {
                targetPriceTop = top + usableH * 0.28;
                if (preferWideTallSideLayout) targetPriceTop = top + usableH * 0.42;
                targetPriceTop = Math.min(targetPriceTop, bottom - priceH - gap - verticalDescNeed);
                targetPriceTop = Math.max(top, targetPriceTop);
                descTop = targetPriceTop + priceH + gap;
            }
        } else if (useBottomLockup) {
            descLeft = bottomDescLeft;
            descRight = bottomDescRight;
            descBottom = bottom;
            descTop = bottomDescTop;
        }

        priceGroup.move(undefined, [targetPriceLeft - pb[1], targetPriceTop - pb[0]]);
        applyMoveOverride(priceGroup, data, ["priceX", "@priceX"], ["priceY", "@priceY"]);
        pb = priceGroup.geometricBounds;
        items.push(priceGroup);

        var descFrame = page.textFrames.add({
            geometricBounds: [descTop, descLeft, descBottom, descRight],
            contents: nameText,
            fillColor: "None",
            strokeWeight: 0
        });
        removeFrameStroke(descFrame);
        try {
            descFrame.textFramePreferences.verticalJustification = VerticalJustification.CENTER_ALIGN;
            descFrame.textFramePreferences.autoSizingType = AutoSizingTypeEnum.OFF;
            descFrame.textFramePreferences.noWrap = false;
            descFrame.textFramePreferences.insetSpacing = [0, 0, 0, 0];
            try { descFrame.textFramePreferences.firstBaselineOffset = FirstBaseline.ASCENT_OFFSET; } catch (baselineErr) { }
        } catch (tfErr) { }

        if (descFrame.paragraphs.length > 0) {
            var descPara = descFrame.paragraphs[0];
            try { descPara.justification = (compactPremiumProduct || (optimizeEmptySpace && !useBottomLockup)) ? Justification.RIGHT_ALIGN : (useVerticalDetails ? Justification.RIGHT_ALIGN : Justification.CENTER_ALIGN); } catch (jErr) { }
            try { descPara.hyphenation = false; } catch (hErr) { }
            try { descPara.composer = "$ID/Adobe Single-line Composer"; } catch (cErr) { }
            setFontAndSize(descPara, getDescFont(), DESC_FONT_STYLE, "OriginalBlack", DESC_FONT_SIZE * compactDescScale, DESC_LEADING * compactDescScale);
        }
        if (!forceMagazineRightLockup) {
            fitDescriptionFrameInsideCell(descFrame, bounds, pad, 4.5, [priceGroup.geometricBounds]);
        }
        // Fit the frame, then keep its bottom exactly 2.35mm above the card line.
        var reservedDescBounds = descFrame.geometricBounds;
        var reservedDescCenterX = (reservedDescBounds[1] + reservedDescBounds[3]) / 2;
        if (forceMagazineRightLockup) {
            try {
                descFrame.parentStory.recompose();
                if (frameHasOverset(descFrame)) {
                    fitDescriptionFrameInsideCell(descFrame, bounds, pad, 5.5, [], true);
                }
                if (compactPremiumStandardProduct && !frameHasOverset(descFrame)) {
                    var compactReservedDescBounds = descFrame.geometricBounds;
                    var compactReservedRight = compactReservedDescBounds[3];
                    var compactReservedBottom = compactReservedDescBounds[2];
                    fitFrameToContent(descFrame);
                    descFrame.parentStory.recompose();
                    if (frameHasOverset(descFrame)) {
                        descFrame.geometricBounds = compactReservedDescBounds;
                        fitDescriptionFrameInsideCell(descFrame, bounds, pad, 5.5, [], true);
                    } else {
                        var compactFittedDescBounds = descFrame.geometricBounds;
                        descFrame.move(undefined, [
                            compactReservedRight - compactFittedDescBounds[3],
                            compactReservedBottom - compactFittedDescBounds[2]
                        ]);
                    }
                }
            } catch (magDescErr) { }
        } else {
            fitFrameToContent(descFrame);
            try {
                var fittedDescBounds = descFrame.geometricBounds;
                var fittedDescCenterX = (fittedDescBounds[1] + fittedDescBounds[3]) / 2;
                var descMoveX = useVerticalDetails
                    ? reservedDescBounds[3] - fittedDescBounds[3]
                    : ((compactPremiumProduct || (optimizeEmptySpace && !useBottomLockup)) ? reservedDescBounds[3] - fittedDescBounds[3] : reservedDescCenterX - fittedDescCenterX);
                var descMoveY;
                if (useVerticalDetails && optimizeEmptySpace) {
                    descMoveY = reservedDescBounds[0] - fittedDescBounds[0];
                } else {
                    var targetDescBottom = bounds[2] - DESCRIPTION_BOX_GAP;
                    descMoveY = targetDescBottom - fittedDescBounds[2];
                }
                descFrame.move(undefined, [descMoveX, descMoveY]);
            } catch (fitPositionErr) { }
        }

        if (forceMagazineRightLockup) {
            try {
                var magDescBounds = descFrame.geometricBounds;
                var magTargetBottom = bounds[2] - DESCRIPTION_BOX_GAP;
                descFrame.move(undefined, [0, magTargetBottom - magDescBounds[2]]);
                magDescBounds = descFrame.geometricBounds;
                if (magDescBounds[3] > right) descFrame.move(undefined, [right - magDescBounds[3], 0]);
                if (magDescBounds[1] < left) descFrame.move(undefined, [left - magDescBounds[1], 0]);
                descFrame.parentStory.recompose();
            } catch (magDescMoveErr) { }
        }

        applyMoveOverride(descFrame, data, ["nameX", "descX", "@nameX"], ["nameY", "descY", "@nameY"]);
        if (forceMagazineRightLockup) {
            fitDescriptionFrameInsideCell(descFrame, bounds, pad, 5.5, [], true);
        } else {
            fitDescriptionFrameInsideCell(descFrame, bounds, pad, 4.5, [priceGroup.geometricBounds]);
        }
        // Position the complete price tag exactly 2.50mm above the description.
        try {
            var finalDescBounds = descFrame.geometricBounds;
            var finalPriceBounds = priceGroup.geometricBounds;
            var finalPriceDescGap = compactPremiumStandardProduct && forceMagazineRightLockup ? 0.3 : PRICE_DESCRIPTION_GAP;
            var targetPriceBottom = useBottomLockup ? finalDescBounds[2] : finalDescBounds[0] - finalPriceDescGap;
            priceGroup.move(undefined, [0, targetPriceBottom - finalPriceBounds[2]]);
        } catch (priceGapErr) { }
        if (optimizeEmptySpace) {
            if (useBottomLockup) {
                fitHorizontalDescriptionBesidePrice(descFrame, priceGroup, bounds, frameHasOverset(descFrame) ? 1 : 2, 4.5);
            } else {
                fitOptimizedDescriptionColumn(descFrame, priceGroup, bounds, frameHasOverset(descFrame) ? 1 : 2, 4.5);
            }
        }
        if (compactPremiumStandardProduct && forceMagazineRightLockup) {
            fitCompactPremiumRightDescriptionFrame(descFrame, priceGroup, bounds, pad, data);
        }

        items.push(descFrame);

        // The image uses the winning adaptive zone and remains fully visible.
        var priceTop = priceGroup.geometricBounds[0];
        var priceLeft = priceGroup.geometricBounds[1];
        var maxImgTop = top;
        var maxImgLeft = left;
        var maxImgRight = right;
        var maxImgBottom = (optimizeEmptySpace && useVerticalDetails) ? bottom : (optimizeEmptySpace ? (descFrame.geometricBounds[0] - gap) : (priceTop - gap));

        if (useBottomLockup) {
            maxImgBottom = descFrame.geometricBounds[0] - gap;
        } else if (useSideLayout) {
            maxImgRight = useVerticalDetails ? (descFrame.geometricBounds[1] - gap) : (optimizeEmptySpace ? right : (priceLeft - gap));
            if (forceMagazineRightLockup) {
                maxImgRight = compactPremiumStandardProduct
                    ? Math.max(maxImgLeft + 12, descFrame.geometricBounds[1] - gap)
                    : Math.min(right, descFrame.geometricBounds[1] + Math.max(5, priceW * 0.58));
            }
            maxImgBottom = useVerticalDetails && (optimizeEmptySpace || forceMagazineRightLockup) ? bottom : (useVerticalDetails ? bottom : (descFrame.geometricBounds[0] - gap));
        } else if (premiumImagePriority) {
            // The price stays full-size and in front, while transparent product
            // artwork can use the otherwise empty area beside/behind its tag.
            // The description remains a hard lower boundary.
            maxImgBottom = descFrame.geometricBounds[0] - gap;
        }

        if (maxImgRight < maxImgLeft + 12) {
            var sideLimit = useVerticalDetails ? (descFrame.geometricBounds[1] - gap) : (optimizeEmptySpace ? right : (priceLeft - gap));
            maxImgRight = useSideLayout ? Math.max(maxImgLeft + 4, sideLimit) : right;
        }
        var imageSafetyBottom = useVerticalDetails
            ? bottom
            : (useBottomLockup
                ? (descFrame.geometricBounds[0] - gap)
                : (useSideLayout || premiumImagePriority
                ? (descFrame.geometricBounds[0] - gap)
                : (optimizeEmptySpace ? (descFrame.geometricBounds[0] - gap) : (priceTop - gap))));
        if (maxImgBottom < maxImgTop + usableH * 0.34) {
            maxImgBottom = Math.min(imageSafetyBottom, maxImgTop + usableH * 0.50);
        }
        if (useBottomLockup) {
            maxImgBottom = imageSafetyBottom;
        }
        maxImgBottom = Math.min(maxImgBottom, imageSafetyBottom);
        if (compactPremiumStandardProduct && forceMagazineRightLockup) {
            maxImgBottom = Math.min(maxImgBottom, descFrame.geometricBounds[2]);
        }
        if (maxImgBottom <= maxImgTop + 4) maxImgBottom = maxImgTop + 4;

        var maxImgW = maxImgRight - maxImgLeft;
        var maxImgH = maxImgBottom - maxImgTop;
        var safeAspect = layoutAspect;

        var frameW = maxImgW;
        var frameH = frameW / safeAspect;
        if ((optimizeEmptySpace || forceMagazineRightLockup) && useVerticalDetails) {
            frameW = maxImgW;
            frameH = maxImgH;
        } else if (frameH > maxImgH) {
            frameH = maxImgH;
            frameW = frameH * safeAspect;
        }
        if (frameW < 8 || frameH < 8) {
            frameW = maxImgW;
            frameH = maxImgH;
        }

        var imgLeft = maxImgLeft + ((maxImgW - frameW) / 2);
        var imgTop = maxImgTop + ((maxImgH - frameH) / 2);
        if ((optimizeEmptySpace || forceMagazineRightLockup) && useVerticalDetails) {
            imgLeft = maxImgLeft;
            imgTop = maxImgTop;
        }
        // Tall products look grounded when aligned toward the description; wide
        // products read better from the top. This also avoids a floating middle gap.
        if (useSideLayout && imageShape === "tall" && !(optimizeEmptySpace && useVerticalDetails)) imgTop = maxImgBottom - frameH;
        if (useBottomLockup) imgTop = maxImgTop;
        if (!useSideLayout && imageShape === "wide") imgTop = maxImgTop;
        if (premiumImagePriority && !useSideLayout && imageShape !== "wide") {
            // Bias the artwork away from the bottom-right price tag while keeping
            // it balanced inside the card.
            imgLeft = maxImgLeft + Math.max(0, (maxImgW - frameW) * 0.35);
            imgTop = maxImgTop + Math.max(0, (maxImgH - frameH) * 0.32);
        }
        var imageRight = imgLeft + frameW;
        var imgBottomLimit = imgTop + frameH;

        var imgFrame = page.rectangles.add({
            geometricBounds: [imgTop, imgLeft, imgBottomLimit, imageRight],
            strokeWeight: 0,
            fillColor: "None"
        });
        removeFrameStroke(imgFrame);
        items.push(imgFrame);

        if (imgFile) {
            placeAndFitFullImageFrame(imgFrame, imgFile);
        }
        if (config && config.referenceOfferShadow) {
            applyMagazineShadow(imgFrame, 16, 1.2, 4);
        }

        applyScaleOverride(imgFrame, data, ["imageScale", "imgScale", "@imageScale"]);
        applyMoveOverride(imgFrame, data, ["imageX", "imgX", "@imageX"], ["imageY", "imgY", "@imageY"]);
        if ((optimizeEmptySpace || forceMagazineRightLockup) && useVerticalDetails) {
            var fittedImageXBias = forceMagazineRightLockup ? (compactPremiumStandardProduct ? 0.5 : 0.10) : 0.5;
            var fittedImageYBias = forceMagazineRightLockup ? (compactPremiumStandardProduct ? 1 : (imageShape === "tall" ? 0.18 : 0.28)) : 1;
            alignFittedImageToAllocatedArea(imgFrame, [imgTop, imgLeft, imgBottomLimit, imageRight], fittedImageXBias, fittedImageYBias);
        }

        // Final four-side alignment guard shared by every template. Adaptive
        // calculations and optional CSV offsets are allowed to choose the visual
        // position first; this pass only corrects an item if it crosses the card's
        // measured safe rectangle. Nothing is scaled, so price size is preserved.
        alignItemInsideCard(imgFrame, bounds, pad, "product image", data);
        alignItemInsideCard(descFrame, bounds, pad, "product name", data);
        alignItemInsideCard(priceGroup, bounds, Math.min(2.5, pad), "price tag", data);
        if (forceMagazineRightLockup) {
            fitDescriptionFrameInsideCell(descFrame, bounds, pad, 5.5, [], true);
        } else {
            fitDescriptionFrameInsideCell(descFrame, bounds, pad, 4.5, [priceGroup.geometricBounds], true);
        }
        if (compactPremiumStandardProduct && forceMagazineRightLockup) {
            fitCompactPremiumRightDescriptionFrame(descFrame, priceGroup, bounds, pad, data);
        }
        try { priceGroup.bringToFront(); } catch (orderErr1) { }
        try { descFrame.bringToFront(); } catch (orderErr2) { }

        if (items.length > 1) {
            try {
                var finalCardGroup = page.groups.add(items);
                if (bg && bg.isValid) bg.sendToBack();
            } catch (groupErr) { }
        }
    } catch (e) {
        alert("Error creating stable product card: " + e.message + " (Line: " + e.line + ")");
    }
}

/**
 * Keeps an already-sized page item inside an evenly inset card rectangle.
 * The item is moved only; it is never resized. If a full-size item physically
 * cannot fit, keep its designed scale and report the product for correction.
 */
function alignItemInsideCard(item, cardBounds, inset, itemLabel, data) {
    if (!item || !cardBounds) return;
    try {
        if (item.isValid === false) return;
        inset = Math.max(0, inset || 0);
        var safeTop = cardBounds[0] + inset;
        var safeLeft = cardBounds[1] + inset;
        var safeBottom = cardBounds[2] - inset;
        var safeRight = cardBounds[3] - inset;
        var safeW = safeRight - safeLeft;
        var safeH = safeBottom - safeTop;
        var b = item.geometricBounds;
        var itemW = b[3] - b[1];
        var itemH = b[2] - b[0];

        if (itemW > safeW + 0.05 || itemH > safeH + 0.05) {
            addWarning((itemLabel || "Card item") + " is larger than its safe area for: " + ((data && data.in) || "Unknown product"));
            return;
        }

        var moveX = 0;
        var moveY = 0;
        if (b[1] < safeLeft) moveX = safeLeft - b[1];
        else if (b[3] > safeRight) moveX = safeRight - b[3];
        if (b[0] < safeTop) moveY = safeTop - b[0];
        else if (b[2] > safeBottom) moveY = safeBottom - b[2];

        if (Math.abs(moveX) > 0.01 || Math.abs(moveY) > 0.01) {
            item.move(undefined, [moveX, moveY]);
        }
    } catch (alignmentErr) {
        addWarning("Could not verify " + (itemLabel || "card item") + " alignment for: " + ((data && data.in) || "Unknown product"));
    }
}

function fitCompactPremiumRightDescriptionFrame(descFrame, priceGroup, cardBounds, inset, data) {
    if (!descFrame || !priceGroup || !cardBounds) return;
    try {
        if (descFrame.isValid === false || priceGroup.isValid === false) return;
        var safeInset = Math.max(0.5, inset || 1);
        var safeRight = cardBounds[3] - safeInset;
        var safeBottom = cardBounds[2] - Math.min(DESCRIPTION_BOX_GAP, safeInset);
        var originalBounds = descFrame.geometricBounds;

        try { descFrame.parentStory.recompose(); } catch (composeErr1) { }
        if (frameHasOverset(descFrame)) {
            fitDescriptionFrameInsideCell(descFrame, cardBounds, safeInset, 5.5, [], true);
        }

        try {
            var beforeFitBounds = descFrame.geometricBounds;
            fitFrameToContent(descFrame);
            cropTextFrameLeftToComposedText(descFrame, 0.35, 8);
            descFrame.parentStory.recompose();
            if (frameHasOverset(descFrame)) {
                descFrame.geometricBounds = beforeFitBounds;
                fitDescriptionFrameInsideCell(descFrame, cardBounds, safeInset, 5.5, [], true);
            }
        } catch (fitErr) {
            try { descFrame.geometricBounds = originalBounds; } catch (restoreErr) { }
        }

        var fittedBounds = descFrame.geometricBounds;
        var moveX = safeRight - fittedBounds[3];
        var moveY = safeBottom - fittedBounds[2];
        descFrame.move(undefined, [moveX, moveY]);
        alignItemInsideCard(descFrame, cardBounds, safeInset, "product name", data);

        try {
            var descBounds = descFrame.geometricBounds;
            var priceBounds = priceGroup.geometricBounds;
            var priceGap = 0.3;
            priceGroup.move(undefined, [
                safeRight - priceBounds[3],
                (descBounds[0] - priceGap) - priceBounds[2]
            ]);
            alignItemInsideCard(priceGroup, cardBounds, Math.min(2.5, safeInset), "price tag", data);
        } catch (priceErr) { }

        try {
            if (descFrame.paragraphs.length > 0) {
                descFrame.paragraphs[0].justification = Justification.RIGHT_ALIGN;
            }
            descFrame.parentStory.recompose();
        } catch (finalComposeErr) { }
    } catch (err) {
        addWarning("Could not fit compact premium description frame for: " + ((data && data.in) || "Unknown product"));
    }
}

function cropTextFrameLeftToComposedText(frame, padding, minWidth) {
    if (!frame) return;
    try {
        if (frame.isValid === false) return;
        var originalBounds = frame.geometricBounds;
        var frameRight = originalBounds[3];
        var measuredLeft = frameRight;
        var foundLine = false;

        try { frame.parentStory.recompose(); } catch (composeErr) { }
        for (var i = 0; i < frame.lines.length; i++) {
            var lineLeft = null;
            try { lineLeft = frame.lines[i].horizontalOffset; } catch (lineOffsetErr) { }
            if (lineLeft === null || isNaN(lineLeft)) {
                try {
                    if (frame.lines[i].characters.length > 0) {
                        lineLeft = frame.lines[i].characters[0].horizontalOffset;
                    }
                } catch (charOffsetErr) { }
            }
            if (lineLeft !== null && !isNaN(lineLeft)) {
                if (lineLeft < measuredLeft) measuredLeft = lineLeft;
                foundLine = true;
            }
        }

        if (!foundLine) return;
        var safePadding = padding || 0.25;
        var safeMinWidth = minWidth || 6;
        var targetLeft = Math.max(originalBounds[1], measuredLeft - safePadding);
        if (frameRight - targetLeft < safeMinWidth) {
            targetLeft = frameRight - safeMinWidth;
        }
        if (targetLeft <= originalBounds[1] + 0.05) return;

        frame.geometricBounds = [originalBounds[0], targetLeft, originalBounds[2], frameRight];
        try { frame.parentStory.recompose(); } catch (finalComposeErr) { }
        if (frameHasOverset(frame)) {
            frame.geometricBounds = originalBounds;
            try { frame.parentStory.recompose(); } catch (restoreComposeErr) { }
        }
    } catch (cropErr) { }
}

function createProductCard(page, bounds, data, cardWidth, cardHeight, config) {
    return createProductCardStable(page, bounds, data, cardWidth, cardHeight, config);

    var items = [];

    try {
        var bg = null;
        if (!(config && config.cardStrokeMode === "Without Stroke")) {
            bg = page.rectangles.add({
                geometricBounds: bounds,
                fillColor: "CardWhite",
                strokeWeight: "0.5pt",
                strokeColor: "DashedStrokeColor"
            });
            try {
                bg.strokeType = "Dashed (3 and 2)";
            } catch (e) {
                try { bg.strokeType = "Dashed"; } catch (e2) { }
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
        var actualCardWidth = bounds[3] - bounds[1];
        var actualCardHeight = bounds[2] - bounds[0];

        var imgFile = getImageFile(data["@image"]);
        var layout = chooseProductLayout(data, imgFile, actualCardWidth, actualCardHeight);

        var imgBounds;
        var verticalDescBandHeight = 0;
        var verticalImageBottomLimit = null;
        if (layout === "vertical") {
            // Vertical layout: Image gets left side with exact 2.5mm physical margin, up to 60% of card width max
            var verticalCardWidth = bounds[3] - bounds[1];
            var verticalCardHeight = bounds[2] - bounds[0];
            verticalDescBandHeight = Math.min(18, Math.max(10, verticalCardHeight * 0.18));
            verticalImageBottomLimit = bounds[2] - 2.5 - verticalDescBandHeight - 1.5;

            var desiredTextColumnW = Math.max(28, verticalCardWidth * 0.34);
            desiredTextColumnW = Math.min(desiredTextColumnW, verticalCardWidth * 0.46);
            var imageRightLimit = bounds[3] - 4.0 - desiredTextColumnW;
            var imageRight = Math.min(bounds[1] + (verticalCardWidth * 0.60), imageRightLimit);
            if (imageRight < bounds[1] + 20) imageRight = bounds[1] + (verticalCardWidth * 0.55);

            imgBounds = [
                bounds[0] + 2.5,
                bounds[1] + 2.5,
                verticalImageBottomLimit,
                imageRight
            ];
        } else if (layout === "widePack" || layout === "stacked") {
            // Compact side-by-side layout for awkward wide packs in tall cells.
            imgBounds = [
                innerBounds[0],
                innerBounds[1],
                innerBounds[0] + (innerH * 0.48),
                innerBounds[3]
            ];
        } else {
            // Horizontal layout: Image at top
            imgBounds = [
                innerBounds[0],
                innerBounds[1],
                innerBounds[0] + innerH * IMAGE_HEIGHT_RATIO,
                innerBounds[3]
            ];
        }

        var imgFrame = page.rectangles.add({
            geometricBounds: imgBounds,
            strokeWeight: 0,
            fillColor: "None"
        });
        items.push(imgFrame);

        if (imgFile) {
            placeAndFitImage(imgFrame, imgFile);

            if (layout === "vertical") {
                try {
                    // For vertical layout, shrink the box to the true pixel boundaries
                    imgFrame.fit(FitOptions.FRAME_TO_CONTENT);
                    var ib = imgFrame.geometricBounds;
                    // Lock bottom-left corner above the reserved description band.
                    var shiftImgX = (bounds[1] + 2.5) - ib[1];
                    var shiftImgY = verticalImageBottomLimit - ib[2];
                    imgFrame.move(undefined, [shiftImgX, shiftImgY]);
                } catch (e) { }
            }
        }

        // Set text area bounds based on layout
        var textLeft, textRight, textTop, textBottom;

        if (layout === "vertical") {
            // Vertical layout: Text area on RIGHT side, calculated strictly from image edge and physical bounds
            // Increased margin to 4mm to ensure text stays well within dashed lines
            textLeft = imgFrame.geometricBounds[3] + 4.0;
            textRight = bounds[3] - 4.0;
            textTop = bounds[0] + 4.0;
            textBottom = bounds[2] - 4.0;
        } else if (layout === "widePack" || layout === "stacked") {
            textLeft = innerBounds[1];
            textRight = innerBounds[3];
            textTop = imgFrame.geometricBounds[2] + 1.5;
            textBottom = innerBounds[2];
        } else {
            // Horizontal layout: Text area BELOW image
            textLeft = innerBounds[1];
            textRight = innerBounds[3];
            textTop = imgFrame.geometricBounds[2] + 1.5;
            textBottom = innerBounds[2];
        }

        // Create price and description elements
        if (layout === "vertical") {
            // Vertical layout: Create elements from bottom up
            var descBandLeft = bounds[1] + 2.5;
            var result = createVerticalPriceAndDescription(page, textTop, textLeft, textRight, textBottom, data, descBandLeft, verticalDescBandHeight);

            for (var pe = 0; pe < result.elements.length; pe++) {
                items.push(result.elements[pe]);
            }
        } else if (layout === "widePack" || layout === "stacked") {
            var stackedResult = createWidePackPriceAndDescription(page, bounds, innerBounds, imgFrame, data, actualCardWidth, actualCardHeight, config);
            for (var se = 0; se < stackedResult.elements.length; se++) {
                items.push(stackedResult.elements[se]);
            }
        } else {
            // Horizontal layout: Side-by-side text and price at the bottom

            // 1. Create Price Group
            var priceElements = createPriceElements(page, 0, 0, 100, data);
            var priceGroup;
            if (priceElements.elements.length > 1) {
                try { priceGroup = page.groups.add(priceElements.elements); } catch (e) { priceGroup = priceElements.elements[0]; }
            } else {
                priceGroup = priceElements.elements[0];
            }

            var pBounds = priceGroup.geometricBounds;

            var pLeft = pBounds[1];
            var pRight = pBounds[3];
            var pTop = pBounds[0];
            var pBottom = pBounds[2];

            // Enforce exactly 2.5mm from bottom and right physical edges
            var targetPriceRight = bounds[3] - 2.5;
            var targetPriceBottom = bounds[2] - 2.5;
            var shiftPriceX = targetPriceRight - pRight;
            var shiftPriceY = targetPriceBottom - pBottom;

            priceGroup.move(undefined, [shiftPriceX, shiftPriceY]);
            items.push(priceGroup);

            pLeft += shiftPriceX;
            pTop += shiftPriceY;

            // 2. Create Name Text on the left
            var targetDescLeft = bounds[1] + 2.5;
            var targetDescRight = pLeft - 2.5; // exactly 2.5mm gap from price group
            var targetDescBottom = bounds[2] - 2.5;

            var descFrame = createDescriptionFrame(page, 0, targetDescLeft, targetDescRight, 50, data, "horizontal");

            // Force right-align to match screenshot and strictly constrain width to force wrapping
            try {
                if (descFrame.paragraphs.length > 0) {
                    descFrame.paragraphs[0].justification = Justification.RIGHT_ALIGN;
                }
                descFrame.textFramePreferences.autoSizingType = AutoSizingTypeEnum.HEIGHT_ONLY;
                descFrame.textFramePreferences.autoSizingReferencePoint = AutoSizingReferenceEnum.TOP_LEFT_POINT;
            } catch (e) { }

            fitFrameToContent(descFrame);
            var db = descFrame.geometricBounds;
            var dHeight = db[2] - db[0];

            // Auto-shrink description text if it is too tall or overset.
            var maxDescHeight = cardHeight * 0.40;
            shrinkTextFrameToFit(descFrame, 5, maxDescHeight, targetDescBottom);
            db = descFrame.geometricBounds;

            // Anchor bottom-right of the text block to precisely touch the constraints
            var shiftDescX = targetDescRight - db[3];
            var shiftDescY = targetDescBottom - db[2];

            descFrame.move(undefined, [shiftDescX, shiftDescY]);

            // If a tall card leaves a large dead gap between name and price, compact the price upward.
            var descToPriceGap = priceGroup.geometricBounds[0] - descFrame.geometricBounds[2];
            var maxAllowedGap = Math.max(4, cardHeight * 0.08);
            if (descToPriceGap > maxAllowedGap) {
                var compactPriceTop = descFrame.geometricBounds[2] + 1.5;
                priceGroup.move(undefined, [0, compactPriceTop - priceGroup.geometricBounds[0]]);
                pTop = priceGroup.geometricBounds[0];
            }

            items.push(descFrame);

            var descTop = descFrame.geometricBounds[0];

            // 3. Position Image Frame above Name Text
            // Enforce exactly 2.5mm distance from the top of the tallest element to the bottom of the Image
            var topBoundary = Math.min(descTop, priceGroup.geometricBounds[0]);
            var targetImgBottom = topBoundary - 2.5;
            var cardCenter = bounds[1] + (bounds[3] - bounds[1]) / 2;

            imgFrame.geometricBounds = [
                innerBounds[0],
                innerBounds[1],
                targetImgBottom,
                innerBounds[3]
            ];

            if (imgFile) {
                try {
                    imgFrame.fit(FitOptions.PROPORTIONALLY);
                    imgFrame.fit(FitOptions.CENTER_CONTENT);
                    imgFrame.fit(FitOptions.FRAME_TO_CONTENT);

                    var ib = imgFrame.geometricBounds;
                    var imgWidth = ib[3] - ib[1];
                    var imgTargetX = cardCenter - (imgWidth / 2);
                    var shiftImgY = targetImgBottom - ib[2];

                    imgFrame.move(undefined, [imgTargetX - ib[1], shiftImgY]);
                } catch (e) { }
            }
        }

        applyScaleOverride(imgFrame, data, ["imageScale", "imgScale", "@imageScale"]);
        applyMoveOverride(imgFrame, data, ["imageX", "imgX", "@imageX"], ["imageY", "imgY", "@imageY"]);
        if (typeof priceGroup !== "undefined" && priceGroup) {
            applyMoveOverride(priceGroup, data, ["priceX", "@priceX"], ["priceY", "@priceY"]);
        }
        if (typeof descFrame !== "undefined" && descFrame) {
            applyMoveOverride(descFrame, data, ["nameX", "descX", "@nameX"], ["nameY", "descY", "@nameY"]);
        }

        if (items.length > 1) {
            try {
                var finalCardGroup = page.groups.add(items);
                // Ensure bg rectangle is at the very bottom of the card group if it exists
                if (bg && bg.isValid) bg.sendToBack();
            } catch (e) { }
        }
    } catch (e) {
        alert("Error creating product card: " + e.message + " (Line: " + e.line + ")");
    }
}

// Function for horizontal layout
function createPriceElements(page, textTop, textLeft, textRight, data, priceScale) {
    var elementsList = [];
    var scale = priceScale || 1;
    var intFontSize = OFFER_PRICE_INT_FONT_SIZE * scale;
    var decFontSize = OFFER_PRICE_DEC_FONT_SIZE * scale;
    var cutFontSize = CUTTING_PRICE_FONT_SIZE * scale;
    var symbolW = CURRENCY_SYMBOL_WIDTH * scale;
    var symbolH = CURRENCY_SYMBOL_HEIGHT * scale;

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
        geometricBounds: [offerTop, tagX, offerTop + (12 * scale), tagX + tagW],
        contents: "",
        fillColor: "None",
        strokeWeight: 0
    });
    removeFrameStroke(offerFrame);
    offerFrame.textFramePreferences.verticalJustification = VerticalJustification.CENTER_ALIGN;
    try { offerFrame.textFramePreferences.noWrap = true; } catch (e) { }

    offerFrame.contents = intPart + "." + decPart;
    var story = offerFrame.parentStory;
    var allChars = story.characters;

    try { offerFrame.paragraphs[0].justification = Justification.CENTER_ALIGN; } catch (e) { }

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
    var currencyFile = getImageFile(ASSET_PATHS.currencySymbol);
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
        } catch (e) { }
    }

    // Cutting/Original Price
    var cutFrame = null;
    if (data.nr && data.nr !== "") {
        if (!symbolTopY && symbolFrame) symbolTopY = symbolFrame.geometricBounds[0];
        if (!symbolTopY) symbolTopY = offerFrame.geometricBounds[0];

        var cuttingPriceBottom = symbolTopY - CUTTING_PRICE_GAP;
        var cuttingPriceTop = cuttingPriceBottom - (5 * scale);

        cutFrame = page.textFrames.add({
            geometricBounds: [cuttingPriceTop, tagX, cuttingPriceBottom, tagX + tagW],
            contents: data.nr,
            fillColor: "None",
            strokeWeight: 0
        });
        removeFrameStroke(cutFrame);

        var cutFontRef = getPriceFont();
        var cutPara = cutFrame.paragraphs[0];
        try { cutPara.justification = Justification.CENTER_ALIGN; } catch (e) { }
        setFontAndSize(cutPara, cutFontRef, PRICE_FONT_STYLE, "OriginalBlack", cutFontSize);
        try { cutFrame.textFramePreferences.noWrap = true; } catch (e) { }

        // Apply strikethrough directly to the paragraph for maximum reliability
        if (cutPara) {
            try {
                // Robust document retrieval
                var doc = page.parent;
                while (doc && doc.constructor.name !== "Document" && doc.constructor.name !== "Application") {
                    doc = doc.parent;
                }
                if (!doc || doc.constructor.name === "Application") doc = app.activeDocument;

                var blackSwatch = doc.swatches.itemByName("OriginalBlack");
                var targetColor = (blackSwatch && blackSwatch.isValid) ? blackSwatch : "OriginalBlack";

                cutPara.strikeThru = true;
                cutPara.strikeThroughColor = targetColor;
                cutPara.strikeThroughWeight = "0.5pt"; // Explicitly use points
                cutPara.strikeThroughOffset = (cutFontSize * 0.33) + "pt"; // Increased from 0.25 to 0.33 to move line up to middle
                try { cutPara.strikeThroughType = "$ID/Solid"; } catch (e) { }
            } catch (e) { }
        }

        // Ensure every character has it (extra safety)
        if (cutFrame && cutFrame.characters.length > 0) {
            try {
                var doc = page.parent;
                while (doc && doc.constructor.name !== "Document" && doc.constructor.name !== "Application") {
                    doc = doc.parent;
                }
                if (!doc || doc.constructor.name === "Application") doc = app.activeDocument;

                var blackSwatch = doc.swatches.itemByName("OriginalBlack");
                var targetColor = (blackSwatch && blackSwatch.isValid) ? blackSwatch : "OriginalBlack";

                var chars = cutFrame.characters.everyItem();
                chars.strikeThru = true;
                chars.strikeThroughColor = targetColor;
                chars.strikeThroughWeight = "0.5pt";
                chars.strikeThroughOffset = (cutFontSize * 0.33) + "pt"; // Increased from 0.25 to 0.33 to move line up
                try { chars.strikeThroughType = "$ID/Solid"; } catch (e) { }
            } catch (e) { }
        }

        fitFrameToContent(cutFrame);
        try {
            cutFrame.textFramePreferences.autoSizingType = AutoSizingTypeEnum.HEIGHT_AND_WIDTH;
            cutFrame.textFramePreferences.autoSizingReferencePoint = AutoSizingReferenceEnum.TOP_LEFT_POINT;
        } catch (e) { }

        var cutBounds = cutFrame.geometricBounds;
        var cutWidth = cutBounds[3] - cutBounds[1];

        // Keep the final digit of both prices on the same vertical line.
        var offerRight = offerFrame.geometricBounds[3];
        var newCutX = offerRight - cutWidth;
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
        } catch (e) {
            priceGroup = null;
        }

        if (priceGroup) {
            // Position the group so its top is exactly textTop (imgBottom + 1.5mm)
            var gbInitial = priceGroup.geometricBounds;
            var shiftGroupY = textTop - gbInitial[0];
            priceGroup.move(undefined, [0, shiftGroupY]);

            // RELIABLE POSITIONING: Use moved bounds
            var gb = priceGroup.geometricBounds;

            // Use external IDMS snippet instead of creating a rectangle
            var idmsPath = ASSET_PATHS.gradientSnippet;
            var idmsFile = new File(idmsPath);
            var bgRect = null;
            if (idmsFile.exists) {
                try {
                    // Place the snippet on the page
                    var snippetItems = page.place(idmsFile);
                    if (snippetItems.length > 0) {
                        bgRect = snippetItems[0];
                        try {
                            if (priceGroup && priceGroup.itemLayer) {
                                bgRect.itemLayer = priceGroup.itemLayer;
                            }
                        } catch (layerErr) { }
                        // Resize and position to match the price group bounds + 0.5mm extra height at bottom and sides
                        bgRect.geometricBounds = [gb[0], gb[1] - 0.5, gb[2] + 0.5, gb[3] + 0.5];
                        // Apply Fill Frame Proportionally
                        try { bgRect.fit(FitOptions.FILL_PROPORTIONALLY); } catch (e) { }
                    }
                } catch (e) {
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
            } catch (e) {
                finalPriceGroup = priceGroup;
            }

            // Ensure Badges layer is on top
            try {
                var docObj = getParentDocument(page);
                var badgesLayer = docObj ? docObj.layers.item("Badges") : null;
                if (badgesLayer && badgesLayer.isValid) {
                    badgesLayer.move(LocationOptions.AT_BEGINNING);
                }
            } catch (e) { }

            groupToReturn = finalPriceGroup;
            lowestBottom = gb[2];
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

// Function for vertical layout - price in right column, description in reserved right-aligned bottom band
function createVerticalPriceAndDescription(page, textTop, textLeft, textRight, textBottom, data, descLeftOverride, descHeightOverride) {
    var elements = [];
    var intFontSize = OFFER_PRICE_INT_FONT_SIZE;
    var decFontSize = OFFER_PRICE_DEC_FONT_SIZE;
    var cutFontSize = CUTTING_PRICE_FONT_SIZE;
    var symbolW = CURRENCY_SYMBOL_WIDTH;
    var symbolH = CURRENCY_SYMBOL_HEIGHT;
    var descFontSize = DESC_FONT_SIZE;

    // Calculate available width for price column and description band
    var availableTextWidth = textRight - textLeft;
    var descLeft = (descLeftOverride !== undefined && descLeftOverride !== null) ? descLeftOverride : textLeft;
    var descRight = textRight;
    if (descRight - descLeft < 12) {
        descLeft = Math.max(textLeft, descRight - 12);
    }

    // Parse price value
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

    var decStartIndex = intPart.length;
    var fontRef = getPriceFont();

    var currentY = textBottom;
    var descAreaHeight = descHeightOverride || Math.min(18, Math.max(9, (textBottom - textTop) * 0.30));

    // === DESCRIPTION TEXT (at the very bottom) - fixed reserved band, no font shrinking ===
    var descFrame = page.textFrames.add({
        geometricBounds: [currentY - descAreaHeight, descLeft, currentY, descRight],
        contents: normalizeProductText(data.in || ""),
        fillColor: "None",
        strokeWeight: 0
    });
    removeFrameStroke(descFrame);

    try {
        descFrame.textFramePreferences.verticalJustification = VerticalJustification.CENTER_ALIGN;
        descFrame.textFramePreferences.autoSizingType = AutoSizingTypeEnum.OFF;
        descFrame.textFramePreferences.noWrap = false;
        descFrame.textFramePreferences.insetSpacing = [0, 0, 0, 0];
        try { descFrame.textFramePreferences.firstBaselineOffset = FirstBaseline.ASCENT_OFFSET; } catch (baselineErr) { }
    } catch (e) { }

    if (descFrame.paragraphs.length > 0) {
        var descFontRef = getDescFont();
        var descPara = descFrame.paragraphs[0];
        try { descPara.justification = Justification.RIGHT_ALIGN; } catch (e) { }
        try { descPara.hyphenation = false; } catch (e) { }
        try { descPara.composer = "$ID/Adobe Single-line Composer"; } catch (composerErr) { }
        setFontAndSize(descPara, descFontRef, DESC_FONT_STYLE, "OriginalBlack", descFontSize, DESC_LEADING);
    }

    try { descFrame.parentStory.recompose(); } catch (composeErr) { }
    if (frameHasOverset(descFrame)) {
        addWarning("Description needs more reserved band width/height: " + descFrame.contents);
    }

    var descBounds = descFrame.geometricBounds;
    var descTop = descBounds[0];

    elements.push(descFrame);

    // 1.5mm gap above description for vertical layout (initial placement)
    currentY = descTop - 1.5;

    // === OFFER PRICE (above description) ===
    var offerFrame = page.textFrames.add({
        geometricBounds: [currentY - 12, textLeft, currentY, textRight],
        contents: "",
        fillColor: "None",
        strokeWeight: 0
    });
    removeFrameStroke(offerFrame);
    offerFrame.textFramePreferences.verticalJustification = VerticalJustification.CENTER_ALIGN;
    try { offerFrame.textFramePreferences.noWrap = true; } catch (e) { }

    offerFrame.contents = intPart + "." + decPart;
    var story = offerFrame.parentStory;
    var allChars = story.characters;

    // Keep the price as one centered stack so it never wraps into a vertical column.
    try { offerFrame.paragraphs[0].justification = Justification.CENTER_ALIGN; } catch (e) { }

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

    var priceCenterX = textLeft + (availableTextWidth / 2);
    var offerCenterBefore = (offerFrame.geometricBounds[1] + offerFrame.geometricBounds[3]) / 2;
    offerFrame.move(undefined, [priceCenterX - offerCenterBefore, 0]);

    // Enforce exactly 1.5mm gap from offerFrame's fitted bottom to descTop
    var targetOfferGap = 1.5;
    var actualOfferGap = descTop - offerFrame.geometricBounds[2];
    var shiftOfferY = actualOfferGap - targetOfferGap;
    offerFrame.move(undefined, [0, shiftOfferY]);

    var offerBounds = offerFrame.geometricBounds;
    var offerTop = offerBounds[0];

    // === CURRENCY SYMBOL ===
    var currencyFile = getImageFile(ASSET_PATHS.currencySymbol);
    var symbolTopY = 0;
    var symbolFrame = null;

    if (currencyFile) {
        try {
            if (offerFrame.characters.length > decStartIndex) {
                var decimalCharSym = offerFrame.characters[decStartIndex];
                var decimalXSym = decimalCharSym.horizontalOffset;
                var decimalBaseline = decimalCharSym.baseline;
                var decimalTop = decimalBaseline - (decFontSize * 0.352778);

                var symbolX = decimalXSym + 0.5;
                var symbolY = decimalTop - symbolH + 1;

                if (symbolX + symbolW > textRight) {
                    symbolX = textRight - symbolW;
                }
                if (symbolY < textTop) {
                    symbolY = textTop;
                }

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
        } catch (e) { }
    }

    // === CUTTING/ORIGINAL PRICE (positioned 1mm ABOVE the currency symbol) ===
    var cutFrame = null;
    if (data.nr && data.nr !== "") {
        // Calculate position for cutting price (1mm above symbol)
        if (!symbolTopY && symbolFrame) symbolTopY = symbolFrame.geometricBounds[0];
        if (!symbolTopY) symbolTopY = offerTop;

        var cuttingPriceBottom = symbolTopY - CUTTING_PRICE_GAP;
        var cuttingPriceTop = cuttingPriceBottom - 5;

        cutFrame = page.textFrames.add({
            geometricBounds: [cuttingPriceTop, textLeft, cuttingPriceBottom, textRight],
            contents: data.nr,
            fillColor: "None",
            strokeWeight: 0
        });
        removeFrameStroke(cutFrame);

        var cutFontRef = getPriceFont();
        var cutPara = cutFrame.paragraphs[0];
        try { cutPara.justification = Justification.CENTER_ALIGN; } catch (e) { }
        setFontAndSize(cutPara, cutFontRef, PRICE_FONT_STYLE, "OriginalBlack", cutFontSize);
        try { cutFrame.textFramePreferences.noWrap = true; } catch (e) { }

        // Apply strikethrough directly to the paragraph for maximum reliability
        if (cutPara) {
            try {
                // Robust document retrieval
                var doc = page.parent;
                while (doc && doc.constructor.name !== "Document" && doc.constructor.name !== "Application") {
                    doc = doc.parent;
                }
                if (!doc || doc.constructor.name === "Application") doc = app.activeDocument;

                var blackSwatch = doc.swatches.itemByName("OriginalBlack");
                var targetColor = (blackSwatch && blackSwatch.isValid) ? blackSwatch : "OriginalBlack";

                cutPara.strikeThru = true;
                cutPara.strikeThroughColor = targetColor;
                cutPara.strikeThroughWeight = "0.5pt"; // Explicitly use points
                cutPara.strikeThroughOffset = (cutFontSize * 0.33) + "pt"; // Increased from 0.25 to 0.33 to move line up to middle
                try { cutPara.strikeThroughType = "$ID/Solid"; } catch (e) { }
            } catch (e) { }
        }

        // Ensure every character has it (extra safety)
        if (cutFrame && cutFrame.characters.length > 0) {
            try {
                var doc = page.parent;
                while (doc && doc.constructor.name !== "Document" && doc.constructor.name !== "Application") {
                    doc = doc.parent;
                }
                if (!doc || doc.constructor.name === "Application") doc = app.activeDocument;

                var blackSwatch = doc.swatches.itemByName("OriginalBlack");
                var targetColor = (blackSwatch && blackSwatch.isValid) ? blackSwatch : "OriginalBlack";

                var chars = cutFrame.characters.everyItem();
                chars.strikeThru = true;
                chars.strikeThroughColor = targetColor;
                chars.strikeThroughWeight = "0.5pt";
                chars.strikeThroughOffset = (cutFontSize * 0.33) + "pt"; // Increased from 0.25 to 0.33 to move line up
                try { chars.strikeThroughType = "$ID/Solid"; } catch (e) { }
            } catch (e) { }
        }

        fitFrameToContent(cutFrame);
        try {
            cutFrame.textFramePreferences.autoSizingType = AutoSizingTypeEnum.HEIGHT_AND_WIDTH;
            cutFrame.textFramePreferences.autoSizingReferencePoint = AutoSizingReferenceEnum.TOP_LEFT_POINT;
        } catch (e) { }

        // Get cutting price dimensions
        var cutBounds = cutFrame.geometricBounds;
        var cutWidth = cutBounds[3] - cutBounds[1];

        // Center the cutting price over the offer price.
        var offerCenterX = (offerFrame.geometricBounds[1] + offerFrame.geometricBounds[3]) / 2;
        var newCutX = offerCenterX - (cutWidth / 2);

        // Ensure it doesn't go outside text bounds
        if (newCutX + cutWidth > textRight) {
            newCutX = textRight - cutWidth;
        }
        if (newCutX < textLeft) {
            newCutX = textLeft;
        }

        // Translate horizontally
        cutFrame.move(undefined, [newCutX - cutBounds[1], 0]);

        // Calculate vertical gap exactly after fitting
        var targetGap = 0.5;
        var actualDistance = (symbolTopY || offerTop) - cutFrame.geometricBounds[2];
        var shiftY = actualDistance - targetGap;
        cutFrame.move(undefined, [0, shiftY]);

        // Verify the distance from symbol
        var finalDistance = (symbolTopY || offerTop) - cutFrame.geometricBounds[2];
        var tolerance = 0.05;
        if (Math.abs(finalDistance - targetGap) > tolerance) {
            $.writeln("Distance from symbol: " + finalDistance.toFixed(3) + "mm for '" + (data.in || "Unknown") + "')");
        }
    }

    // === OVERFLOW HANDLING: DYNAMIC TEXT SHRINKING ===
    var descShrinkAttempts = 0;
    var maxShrinkAttempts = 8; // Max 4pt reduction
    var currentDescSize = descFontSize;
    var currentDescLeading = DESC_LEADING;
    var descLeadingRatio = currentDescLeading / currentDescSize;

    while (descShrinkAttempts < maxShrinkAttempts) {
        var currentHighestTop = textBottom;
        if (cutFrame && cutFrame.geometricBounds[0] < currentHighestTop) currentHighestTop = cutFrame.geometricBounds[0];
        else if (symbolFrame && symbolFrame.geometricBounds[0] < currentHighestTop) currentHighestTop = symbolFrame.geometricBounds[0];
        else if (offerFrame && offerFrame.geometricBounds[0] < currentHighestTop) currentHighestTop = offerFrame.geometricBounds[0];
        else currentHighestTop = descFrame.geometricBounds[0];

        // Check if the highest element bleeds above the text area boundary
        if (currentHighestTop >= textTop) {
            break; // It fits perfectly within the card!
        }

        // It overflows! Shrink description font and leading by the same proportion.
        descShrinkAttempts++;
        currentDescSize -= 0.5;
        currentDescLeading = currentDescSize * descLeadingRatio;

        if (currentDescSize < 5) break; // Hard limit to maintain readability

        var oldDescTop = descFrame.geometricBounds[0];

        // Apply new smaller font
        try {
            setFontAndSize(descFrame.paragraphs[0], getDescFont(), DESC_FONT_STYLE, "OriginalBlack", currentDescSize, currentDescLeading);
            // Auto-sizing will handle the vertical height adjustment automatically
            // Re-verify bottom lock after font change
            if (Math.abs(descFrame.geometricBounds[2] - textBottom) > 0.05) {
                descFrame.move(undefined, [0, textBottom - descFrame.geometricBounds[2]]);
            }
        } catch (e) { }

        var newDescTop = descFrame.geometricBounds[0];
        var shiftAmount = newDescTop - oldDescTop; // Positive value, moving DOWN

        // Shift all price elements down to maintain exact gaps
        if (offerFrame) offerFrame.move(undefined, [0, shiftAmount]);
        if (symbolFrame) symbolFrame.move(undefined, [0, shiftAmount]);
        if (cutFrame) cutFrame.move(undefined, [0, shiftAmount]);
    }

    // Final safety check: Ensure description hasn't expanded past the right boundary
    if (descFrame.geometricBounds[3] > textRight + 0.1) {
        var overage = descFrame.geometricBounds[3] - textRight;
        descFrame.move(undefined, [-overage, 0]);
    }

    // === GROUPING THE PRICE ELEMENTS ===
    var priceElementsToGroup = [];
    if (offerFrame) priceElementsToGroup.push(offerFrame);
    if (symbolFrame) priceElementsToGroup.push(symbolFrame);
    if (cutFrame) priceElementsToGroup.push(cutFrame);

    var priceGroup = null;
    if (priceElementsToGroup.length > 0) {
        try {
            priceGroup = page.groups.add(priceElementsToGroup);
        } catch (e) {
            // Fallback if grouping fails, add elements individually
            for (var i = 0; i < priceElementsToGroup.length; i++) {
                elements.push(priceElementsToGroup[i]);
            }
        }
    }

    if (priceGroup) {
        var priceBounds = priceGroup.geometricBounds;
        var currentCenterX = (priceBounds[1] + priceBounds[3]) / 2;
        priceGroup.move(undefined, [priceCenterX - currentCenterX, 0]);

        // Use external IDMS snippet instead of creating a rectangle
        var idmsPath = ASSET_PATHS.gradientSnippet;
        var idmsFile = new File(idmsPath);
        var bgRect = null;

        if (idmsFile.exists) {
            try {
                // Place the snippet on the page
                var snippetItems = page.place(idmsFile);
                if (snippetItems.length > 0) {
                    bgRect = snippetItems[0];
                    try {
                        if (priceGroup && priceGroup.itemLayer) {
                            bgRect.itemLayer = priceGroup.itemLayer;
                        }
                    } catch (layerErr) { }
                    // Resize and position to match the price group bounds + 0.5mm extra height at bottom and sides
                    bgRect.geometricBounds = [gb[0], gb[1] - 0.5, gb[2] + 0.5, gb[3] + 0.5];
                    // Apply Fill Frame Proportionally
                    try { bgRect.fit(FitOptions.FILL_PROPORTIONALLY); } catch (e) { }
                }
            } catch (e) {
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
        } catch (e) {
            finalPriceGroup = priceGroup;
        }

        if (finalPriceGroup) {
            elements.push(finalPriceGroup);
        }
    }

    return {
        elements: elements
    };
}

function createWidePackPriceAndDescription(page, bounds, innerBounds, imgFrame, data, cardWidth, cardHeight, config) {
    var elements = [];
    var gap = 1.5;

    // First make the image use its natural bounds, then reserve nearby text/price space.
    try {
        imgFrame.fit(FitOptions.PROPORTIONALLY);
        imgFrame.fit(FitOptions.CENTER_CONTENT);
        imgFrame.fit(FitOptions.FRAME_TO_CONTENT);
    } catch (initialFitErr) { }

    var priceElements = createPriceElements(page, 0, 0, 100, data);
    var priceGroup;
    if (priceElements.elements.length > 1) {
        try { priceGroup = page.groups.add(priceElements.elements); } catch (e) { priceGroup = priceElements.elements[0]; }
    } else {
        priceGroup = priceElements.elements[0];
    }

    var pb = priceGroup.geometricBounds;
    var priceHeight = pb[2] - pb[0];
    var priceWidth = pb[3] - pb[1];
    var descHeight = Math.min(13, Math.max(8, cardHeight * 0.12));
    var imgBounds = imgFrame.geometricBounds;
    var desiredImageWidth = Math.max(12, (innerBounds[3] - innerBounds[1]) - priceWidth - gap - 1);
    var desiredImageHeight = Math.max(10, cardHeight * 0.26);
    var blockBottom = bounds[2] - 2.5;
    var blockTop = blockBottom - Math.max(desiredImageHeight + gap + descHeight, priceHeight);
    if (blockTop < innerBounds[0]) blockTop = innerBounds[0];

    var imageLeft = innerBounds[1];
    var imageRight = Math.min(imageLeft + desiredImageWidth, bounds[3] - 2.5 - priceWidth - gap);
    if (imageRight < imageLeft + 8) imageRight = imageLeft + 8;
    var imageTop = blockTop;
    var imageBottom = imageTop + desiredImageHeight;

    imgFrame.geometricBounds = [imageTop, imageLeft, imageBottom, imageRight];
    try {
        imgFrame.fit(FitOptions.PROPORTIONALLY);
        imgFrame.fit(FitOptions.CENTER_CONTENT);
        imgFrame.fit(FitOptions.FRAME_TO_CONTENT);
        imgBounds = imgFrame.geometricBounds;
        imgFrame.move(undefined, [imageLeft - imgBounds[1], imageBottom - imgBounds[2]]);
    } catch (scaleFitErr) { }
    imgBounds = imgFrame.geometricBounds;

    var descTop = imgBounds[2] + gap;
    var descBottom = Math.min(descTop + descHeight, blockBottom);

    var descFrame = page.textFrames.add({
        geometricBounds: [descTop, bounds[1] + 2.5, descBottom, Math.max(bounds[1] + 10, imgBounds[3])],
        contents: normalizeProductText(data.in || ""),
        fillColor: "None",
        strokeWeight: 0
    });
    removeFrameStroke(descFrame);

    try {
        descFrame.textFramePreferences.verticalJustification = VerticalJustification.BOTTOM_ALIGN;
        descFrame.textFramePreferences.autoSizingType = AutoSizingTypeEnum.OFF;
        descFrame.textFramePreferences.noWrap = false;
        descFrame.textFramePreferences.insetSpacing = [0, 0, 0, 0];
        try { descFrame.textFramePreferences.firstBaselineOffset = FirstBaseline.ASCENT_OFFSET; } catch (baselineErr) { }
    } catch (e) { }

    if (descFrame.paragraphs.length > 0) {
        var descPara = descFrame.paragraphs[0];
        try { descPara.justification = Justification.RIGHT_ALIGN; } catch (e2) { }
        try { descPara.hyphenation = false; } catch (e3) { }
        try { descPara.composer = "$ID/Adobe Single-line Composer"; } catch (e4) { }
        setFontAndSize(descPara, getDescFont(), DESC_FONT_STYLE, "OriginalBlack", DESC_FONT_SIZE, DESC_LEADING);
    }
    try { descFrame.label = "MFG_STACKED_DESC"; } catch (labelErr1) { }
    applyMoveOverride(descFrame, data, ["nameX", "descX", "@nameX"], ["nameY", "descY", "@nameY"]);

    try { descFrame.parentStory.recompose(); } catch (composeErr) { }
    if (frameHasOverset(descFrame)) {
        addWarning("Stacked description needs more space: " + descFrame.contents);
    }
    elements.push(descFrame);

    pb = priceGroup.geometricBounds;
    var targetPriceCenterX = bounds[3] - 2.5 - (priceWidth / 2);
    var targetPriceTop = blockBottom - priceHeight;
    priceGroup.move(undefined, [
        targetPriceCenterX - ((pb[1] + pb[3]) / 2),
        targetPriceTop - pb[0]
    ]);
    try { priceGroup.label = "MFG_STACKED_PRICE"; } catch (labelErr2) { }
    applyMoveOverride(priceGroup, data, ["priceX", "@priceX"], ["priceY", "@priceY"]);
    elements.push(priceGroup);

    return { elements: elements };
}

function createStackedPriceAndDescription(page, bounds, innerBounds, imgFrame, data, cardWidth, cardHeight, config) {
    return createWidePackPriceAndDescription(page, bounds, innerBounds, imgFrame, data, cardWidth, cardHeight, config);
}

// Simplified gradient background using regular fill AND transparency feather for true fade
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

        // ✅ Remove stroke completely 
        bgRect.strokeWeight = 0;
        bgRect.strokeColor = doc.swatches.item("None");

        // ✅ Apply transparency effect to fade the left side to 0% opacity 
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

function createDescriptionFrame(page, top, textLeft, textRight, textBottom, data, layout) {
    var frame = page.textFrames.add({
        geometricBounds: [top, textLeft, textBottom, textRight],
        contents: normalizeProductText(data.in || ""),
        fillColor: "None",
        strokeWeight: 0
    });
    removeFrameStroke(frame);

    if (frame.paragraphs.length > 0) {
        var descFontRef = getDescFont();
        var paragraph = frame.paragraphs[0];

        if (layout === "horizontal") {
            try { paragraph.justification = Justification.CENTER_ALIGN; } catch (e) { }
        } else {
            try { paragraph.justification = Justification.LEFT_ALIGN; } catch (e) { }
        }
        try { paragraph.hyphenation = false; } catch (e) { }

        setFontAndSize(paragraph, descFontRef, DESC_FONT_STYLE, "OriginalBlack", DESC_FONT_SIZE, DESC_LEADING);
    }

    try {
        frame.textFramePreferences.verticalJustification = VerticalJustification.TOP_ALIGN;
        frame.textFramePreferences.autoSizingType = AutoSizingTypeEnum.OFF;
    } catch (e) { }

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
    } catch (e) { }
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

function isTrimmableImageFile(imgFile) {
    try {
        var name = String(imgFile.name || "").toLowerCase();
        return (/\.(png|psd|psb|tif|tiff)$/).test(name);
    } catch (e) { }
    return false;
}

function quoteForJsString(value) {
    return "\"" + String(value).replace(/\\/g, "\\\\").replace(/"/g, "\\\"") + "\"";
}

function safeTempName(value) {
    return String(value || "image").replace(/[\\\/:\*\?"<>\|\s]+/g, "_").replace(/_+/g, "_");
}

function getOptimizedImageFile(imgFile) {
    if (!imgFile) return null;
    if (!isTrimmableImageFile(imgFile)) return imgFile;

    var cacheKey = "";
    try {
        cacheKey = imgFile.fsName + "|" + imgFile.modified.getTime();
        if (trimmedImageCache[cacheKey] !== undefined) {
            return trimmedImageCache[cacheKey] || imgFile;
        }
    } catch (cacheErr) { }

    var outFolder = new Folder(Folder.temp.fsName + "/MegaFlyer_ImageTrim");
    try {
        if (!outFolder.exists) outFolder.create();
    } catch (folderErr) {
        if (cacheKey !== "") trimmedImageCache[cacheKey] = imgFile;
        return imgFile;
    }

    var stamp = "0";
    try { stamp = String(imgFile.modified.getTime()); } catch (stampErr) { }
    // Version the filename so stale trim results from older layout engines are never reused.
    var outFile = new File(outFolder.fsName + "/" + safeTempName(imgFile.name) + "_adaptive_v3_" + stamp + ".png");
    if (outFile.exists) {
        if (cacheKey !== "") trimmedImageCache[cacheKey] = outFile;
        return outFile;
    }

    var trimmed = trimImageWithPhotoshop(imgFile, outFile);
    if (!trimmed && !trimWarningShown) {
        addWarning("Some PNG/PSD image canvases could not be auto-trimmed. Keep Photoshop open while generating for the tightest image fit.");
        trimWarningShown = true;
    }
    var finalFile = (trimmed && outFile.exists) ? outFile : imgFile;
    if (cacheKey !== "") trimmedImageCache[cacheKey] = finalFile;
    return finalFile;
}

function trimImageWithPhotoshop(srcFile, outFile) {
    try {
        if (photoshopTrimUnavailable) return false;
        if (typeof BridgeTalk === "undefined") {
            photoshopTrimUnavailable = true;
            return false;
        }
        var target = null;
        try { target = BridgeTalk.getSpecifier("photoshop"); } catch (specErr) { target = null; }
        if (!target) target = "photoshop";

        var body = ""
            + "var src = new File(" + quoteForJsString(srcFile.fsName) + ");\n"
            + "var out = new File(" + quoteForJsString(outFile.fsName) + ");\n"
            + "var ok = false;\n"
            + "if (src.exists) {\n"
            + "  var sourceDoc = app.open(src);\n"
            + "  var workDoc = null;\n"
            + "  try {\n"
            + "    sourceDoc.selection.selectAll();\n"
            + "    sourceDoc.selection.copy(true);\n"
            + "    workDoc = app.documents.add(sourceDoc.width, sourceDoc.height, sourceDoc.resolution, 'MegaFlyer Trim', NewDocumentMode.RGB, DocumentFill.TRANSPARENT);\n"
            + "    workDoc.paste();\n"
            + "  } catch(copyErr) { try { workDoc = sourceDoc.duplicate('MegaFlyer Trim', false); } catch(dupErr) {} }\n"
            + "  try { sourceDoc.close(SaveOptions.DONOTSAVECHANGES); } catch(closeSourceErr) {}\n"
            + "  if (workDoc) {\n"
            + "    try { workDoc.trim(TrimType.TRANSPARENT, true, true, true, true); } catch(e1) {}\n"
            + "    try { workDoc.trim(TrimType.TOPLEFT, true, true, true, true); } catch(e2) {}\n"
            + "    try { workDoc.trim(TrimType.BOTTOMRIGHT, true, true, true, true); } catch(e3) {}\n"
            + "    try { if (workDoc.mode != DocumentMode.RGB) workDoc.changeMode(ChangeMode.RGB); } catch(e4) {}\n"
            + "    try { workDoc.bitsPerChannel = BitsPerChannelType.EIGHT; } catch(e5) {}\n"
            + "    try { var opts = new PNGSaveOptions(); opts.interlaced = false; workDoc.saveAs(out, opts, true, Extension.LOWERCASE); ok = out.exists; } catch(e6) { ok = false; }\n"
            + "    try { workDoc.close(SaveOptions.DONOTSAVECHANGES); } catch(e7) {}\n"
            + "  }\n"
            + "}\n"
            + "ok ? out.fsName : \"\";";

        var done = false;
        var resultPath = "";
        var bt = new BridgeTalk();
        bt.target = target;
        bt.body = body;
        bt.onResult = function (res) {
            resultPath = trim(res.body || "");
            done = true;
        };
        bt.onError = function (res) {
            done = true;
        };

        if (!bt.send()) {
            photoshopTrimUnavailable = true;
            return false;
        }

        var start = (new Date()).getTime();
        while (!done && ((new Date()).getTime() - start) < 45000) {
            try { BridgeTalk.pump(); } catch (pumpErr) { }
            $.sleep(100);
        }

        if (!done) {
            photoshopTrimUnavailable = true;
            return false;
        }

        if (resultPath !== "") {
            var resultFile = new File(resultPath);
            return resultFile.exists;
        }
    } catch (e) { }
    return false;
}

function getImageAspectRatio(imgFile) {
    var cacheKey = "";
    try {
        cacheKey = imgFile.fsName;
        if (imageAspectCache[cacheKey] !== undefined) {
            return imageAspectCache[cacheKey];
        }
    } catch (cacheErr) { }

    var tempDoc;
    var tempFrame;
    var aspect = 1;

    try {
        tempDoc = app.documents.add(false);
        tempFrame = tempDoc.pages[0].rectangles.add({ geometricBounds: [0, 0, 10, 10], strokeWeight: 0 });
        tempFrame.place(imgFile);

        if (tempFrame.graphics.length > 0) {
            var gBounds = tempFrame.graphics[0].geometricBounds;
            var gHeight = Math.abs(gBounds[2] - gBounds[0]);
            var gWidth = Math.abs(gBounds[3] - gBounds[1]);
            if (gHeight > 0 && gWidth > 0) aspect = gWidth / gHeight;
        }
    } catch (e) {
        aspect = 1;
    } finally {
        try {
            if (tempDoc && tempDoc.isValid) {
                tempDoc.close(SaveOptions.NO);
            }
        } catch (closeErr) { }
    }

    if (cacheKey !== "") imageAspectCache[cacheKey] = aspect;
    return aspect;
}

function isImagePortrait(imgFile) {
    var aspect = getImageAspectRatio(imgFile);
    return aspect < 1;
}

function placeAndFitImage(imgFrame, imgFile) {
    try {
        imgFrame.place(imgFile);
        imgFrame.fit(FitOptions.PROPORTIONALLY);
        imgFrame.fit(FitOptions.CENTER_CONTENT);
        imgFrame.fit(FitOptions.FRAME_TO_CONTENT);
    } catch (e) {
        addWarning("Could not place or fit image: " + imgFile.fsName);
    }
}

function placeAndFitFullImageFrame(imgFrame, imgFile) {
    try {
        var originalBounds = imgFrame.geometricBounds;
        imgFrame.place(imgFile);
        imgFrame.geometricBounds = originalBounds;
        imgFrame.fit(FitOptions.PROPORTIONALLY);
        imgFrame.fit(FitOptions.CENTER_CONTENT);
        imgFrame.fit(FitOptions.FRAME_TO_CONTENT);
        scalePlacedGraphicToFrame(imgFrame, 0.05, 0.92);
    } catch (e) {
        addWarning("Could not place or fit full image: " + imgFile.fsName);
    }
}

function scalePlacedGraphicToFrame(imgFrame, xBias, yBias) {
    try {
        if (!imgFrame || !imgFrame.graphics || imgFrame.graphics.length === 0) return;
        var graphic = imgFrame.graphics[0];
        var frameBounds = imgFrame.geometricBounds;
        var graphicBounds = graphic.geometricBounds;
        var frameW = frameBounds[3] - frameBounds[1];
        var frameH = frameBounds[2] - frameBounds[0];
        var graphicW = graphicBounds[3] - graphicBounds[1];
        var graphicH = graphicBounds[2] - graphicBounds[0];
        if (frameW <= 0 || frameH <= 0 || graphicW <= 0 || graphicH <= 0) return;

        var scaleFactor = Math.min(frameW / graphicW, frameH / graphicH);
        if (scaleFactor > 1.001) {
            var matrix = app.transformationMatrices.add({
                horizontalScaleFactor: scaleFactor,
                verticalScaleFactor: scaleFactor
            });
            graphic.transform(CoordinateSpaces.INNER_COORDINATES, AnchorPoint.CENTER_ANCHOR, matrix);
            graphicBounds = graphic.geometricBounds;
            graphicW = graphicBounds[3] - graphicBounds[1];
            graphicH = graphicBounds[2] - graphicBounds[0];
        }

        var targetLeft = frameBounds[1] + Math.max(0, (frameW - graphicW) * (xBias || 0));
        var targetTop = frameBounds[0] + Math.max(0, (frameH - graphicH) * (yBias || 0));
        graphic.move(undefined, [targetLeft - graphicBounds[1], targetTop - graphicBounds[0]]);
    } catch (scaleErr) { }
}

function alignFittedImageToAllocatedArea(imgFrame, allocatedBounds, xBias, yBias) {
    try {
        if (!imgFrame || !allocatedBounds) return;
        var frameBounds = imgFrame.geometricBounds;
        var allocatedW = allocatedBounds[3] - allocatedBounds[1];
        var allocatedH = allocatedBounds[2] - allocatedBounds[0];
        var frameW = frameBounds[3] - frameBounds[1];
        var frameH = frameBounds[2] - frameBounds[0];
        if (allocatedW <= 0 || allocatedH <= 0 || frameW <= 0 || frameH <= 0) return;

        var targetLeft = allocatedBounds[1] + Math.max(0, (allocatedW - frameW) * (xBias || 0));
        var targetTop = allocatedBounds[0] + Math.max(0, (allocatedH - frameH) * (yBias || 0));
        imgFrame.move(undefined, [targetLeft - frameBounds[1], targetTop - frameBounds[0]]);
    } catch (alignErr) { }
}

function removeFrameStroke(frame) {
    try { frame.strokeWeight = 0; } catch (e) { }
    try { frame.strokeColor = "None"; } catch (e) { }
    try { frame.fillColor = "None"; } catch (e) { }
}

function getPriceFont() {
    var fontRef = null;
    try {
        fontRef = app.fonts.itemByName(PRICE_FONT_NAME + "\t" + PRICE_FONT_STYLE);
        if (fontRef && fontRef.isValid) return fontRef;
    } catch (e1) { }
    try {
        fontRef = app.fonts.itemByName(PRICE_FONT_NAME + "\t" + PRICE_FONT_STYLE + "\t");
        if (fontRef && fontRef.isValid) return fontRef;
    } catch (e2) { }
    try {
        fontRef = app.fonts.itemByName(PRICE_FONT_NAME);
        if (fontRef && fontRef.isValid) return fontRef;
    } catch (e3) { }
    return PRICE_FONT_NAME;
}

function getDescFont() {
    var fontRef = null;
    try {
        fontRef = app.fonts.itemByName(DESC_FONT_NAME + "\t" + DESC_FONT_STYLE);
        if (fontRef && fontRef.isValid) return fontRef;
    } catch (e1) { }
    try {
        fontRef = app.fonts.itemByName(DESC_FONT_NAME + "\t" + DESC_FONT_STYLE + "\t");
        if (fontRef && fontRef.isValid) return fontRef;
    } catch (e2) { }
    try {
        fontRef = app.fonts.itemByName(DESC_FONT_NAME);
        if (fontRef && fontRef.isValid) return fontRef;
    } catch (e3) { }
    return DESC_FONT_NAME;
}

function setFontAndSize(target, fontRef, fontStyle, colorName, fontSize, customLeading) {
    try { target.appliedFont = fontRef; } catch (e1) { }
    try { target.fontStyle = fontStyle; } catch (e2) { }
    try { target.pointSize = fontSize + " pt"; } catch (e3) { }
    if (customLeading !== undefined) {
        try { target.leading = customLeading + " pt"; } catch (e4) { }
    } else {
        try { target.leading = fontSize + " pt"; } catch (e4) { }
    }
    try { target.horizontalScale = 100; } catch (e5) { }
    try { target.verticalScale = 100; } catch (e6) { }
    try { target.baselineShift = 0; } catch (e7) { }
    try { target.skew = 0; } catch (e8) { }
    try { target.tracking = 0; } catch (e9) { }
    try { target.kerningMethod = "Metrics"; } catch (e10) { }
    try { target.fillColor = colorName; } catch (e11) { }
}

function fitFrameToContent(frame) {
    try {
        var currentVJ = frame.textFramePreferences.verticalJustification;
        frame.textFramePreferences.verticalJustification = VerticalJustification.TOP_ALIGN;
        frame.fit(FitOptions.FRAME_TO_CONTENT);
        frame.textFramePreferences.verticalJustification = currentVJ;
    } catch (e) { }
}

function getTextNumber(value, fallbackValue) {
    var numericValue = fallbackValue;
    try {
        numericValue = parseFloat(value);
    } catch (e1) { }
    if (isNaN(numericValue) || numericValue <= 0) {
        numericValue = fallbackValue;
    }
    return numericValue;
}

function getTextLeadingRatio(text, fallbackSize, fallbackLeading) {
    var pointSize = getTextNumber(text.pointSize, fallbackSize || DESC_FONT_SIZE || 6);
    var leading = getTextNumber(text.leading, fallbackLeading || DESC_LEADING || pointSize);

    if (!leading || leading <= 0) {
        leading = pointSize;
    }

    return leading / pointSize;
}

function applyProportionalTextSize(text, pointSize, leadingRatio, minLeading) {
    var safeLeadingRatio = leadingRatio || 1;
    var newLeading = pointSize * safeLeadingRatio;

    if (minLeading !== undefined && minLeading !== null) {
        newLeading = Math.max(minLeading, newLeading);
    }

    try { text.pointSize = pointSize + " pt"; } catch (e1) { }
    try { text.leading = newLeading + " pt"; } catch (e2) { }
    try { text.horizontalScale = 100; } catch (e3) { }
    try { text.verticalScale = 100; } catch (e4) { }
}

function frameHasOverset(frame) {
    try { frame.parentStory.recompose(); } catch (recomposeErr) { }
    try { return frame.overflows; } catch (e) { }
    return false;
}

function shrinkTextFrameToFit(frame, minFontSize, maxHeight, lockedBottom) {
    var attempts = 0;
    var minSize = minFontSize || 5;
    var bottom = lockedBottom;
    var text = frame.parentStory.texts[0];
    var leadingRatio = getTextLeadingRatio(text, DESC_FONT_SIZE, DESC_LEADING);

    if (bottom === undefined || bottom === null) {
        try { bottom = frame.geometricBounds[2]; } catch (e) { bottom = null; }
    }

    while (attempts < 24) {
        fitFrameToContent(frame);

        var gb = frame.geometricBounds;
        var currentHeight = gb[2] - gb[0];
        var overset = frameHasOverset(frame);

        if (!overset && (!maxHeight || currentHeight <= maxHeight + 0.05)) {
            break;
        }

        var currentSize;
        try { currentSize = parseFloat(text.pointSize); } catch (e1) { currentSize = 0; }
        if (!currentSize || currentSize <= minSize) break;

        var nextSize = Math.max(minSize, currentSize - 0.5);
        applyProportionalTextSize(text, nextSize, leadingRatio, minSize);
        try { frame.parentStory.recompose(); } catch (e4) { }

        attempts++;
    }

    fitFrameToContent(frame);
    if (bottom !== null) {
        try {
            frame.move(undefined, [0, bottom - frame.geometricBounds[2]]);
        } catch (e4) { }
    }
}

function shrinkFixedTextFrameToFit(frame, minFontSize) {
    var attempts = 0;
    var minSize = minFontSize || 4.5;
    var text = frame.parentStory.texts[0];
    var leadingRatio = getTextLeadingRatio(text, DESC_FONT_SIZE, DESC_LEADING);

    try { frame.parentStory.recompose(); } catch (composeStartErr) { }

    while (attempts < 60 && frameHasOverset(frame)) {
        var currentSize;
        try { currentSize = parseFloat(text.pointSize); } catch (e1) { currentSize = 0; }
        if (!currentSize) break;

        if (currentSize > minSize) {
            var nextSize = Math.max(minSize, currentSize - 0.25);
            applyProportionalTextSize(text, nextSize, leadingRatio, minSize);
        } else {
            break;
        }

        try { frame.parentStory.recompose(); } catch (e4) { }

        attempts++;
    }

    if (frameHasOverset(frame)) {
        try {
            addWarning("Description still overset after shrinking: " + frame.contents);
        } catch (e5) {
            addWarning("A product description is still overset after shrinking.");
        }
    }
}

function getSafeDescriptionRegions(cellBounds, inset, obstacles, gap) {
    var safeInset = inset || 1;
    var safeGap = gap || 1;
    var cellTop = cellBounds[0] + safeInset;
    var cellLeft = cellBounds[1] + safeInset;
    var cellBottom = cellBounds[2] - safeInset;
    var cellRight = cellBounds[3] - safeInset;
    var hasObstacles = obstacles && obstacles.length;
    var regions = hasObstacles ? [] : [[cellTop, cellLeft, cellBottom, cellRight]];

    if (hasObstacles) {
        for (var i = 0; i < obstacles.length; i++) {
            var obs = obstacles[i];
            if (!obs || obs.length < 4) continue;
            var oTop = Math.max(cellTop, obs[0] - safeGap);
            var oLeft = Math.max(cellLeft, obs[1] - safeGap);
            var oBottom = Math.min(cellBottom, obs[2] + safeGap);
            var oRight = Math.min(cellRight, obs[3] + safeGap);
            regions.push([cellTop, cellLeft, cellBottom, Math.min(cellRight, oLeft)]);
            regions.push([cellTop, Math.max(cellLeft, oRight), cellBottom, cellRight]);
            regions.push([cellTop, cellLeft, Math.min(cellBottom, oTop), cellRight]);
            regions.push([Math.max(cellTop, oBottom), cellLeft, cellBottom, cellRight]);
        }
    }

    var usable = [];
    for (var r = 0; r < regions.length; r++) {
        var b = regions[r];
        if ((b[3] - b[1]) >= 6 && (b[2] - b[0]) >= 4) usable.push(b);
    }
    return usable;
}

function fitDescriptionFrameInsideCell(frame, cellBounds, inset, minFontSize, obstacles, finalCheck) {
    if (!frame) return;
    try { frame.parentStory.recompose(); } catch (startComposeErr) { }
    if (!frameHasOverset(frame)) return;

    var text = null;
    try { text = frame.parentStory.texts[0]; } catch (textErr) { }
    if (!text) return;

    var minSize = minFontSize || 4.5;
    var currentSize = 0;
    try { currentSize = parseFloat(text.pointSize); } catch (sizeErr) { }
    if (!currentSize) currentSize = DESC_FONT_SIZE || 7;
    var leadingRatio = getTextLeadingRatio(text, DESC_FONT_SIZE, DESC_LEADING);

    var attempts = 0;
    while (attempts < 80 && frameHasOverset(frame) && currentSize > minSize) {
        currentSize = Math.max(minSize, currentSize - 0.25);
        try { text.pointSize = currentSize + " pt"; } catch (pointErr) { }
        try { text.leading = (currentSize * leadingRatio) + " pt"; } catch (leadingErr) { }
        try { text.horizontalScale = 100; } catch (hScaleErr) { }
        try { text.verticalScale = 100; } catch (vScaleErr) { }
        try { frame.parentStory.recompose(); } catch (loopComposeErr) { }
        attempts++;
    }

    if (frameHasOverset(frame)) {
        try {
            addWarning("Description still overset after text shrink: " + frame.contents);
        } catch (warnErr) {
            addWarning("A product description is still overset after text shrink.");
        }
    }
}

function fitOptimizedDescriptionColumn(descFrame, priceGroup, cellBounds, safeMargin, minFontSize) {
    if (!descFrame || !cellBounds) return;
    var margin = safeMargin || 2;
    var minSize = minFontSize || 4.5;
    var marginOptions = [2, 1, 0.5];
    if (margin <= 1) marginOptions = [1, 0.5];
    if (margin <= 0.5) marginOptions = [0.5];
    var cellTop = cellBounds[0] + margin;
    var cellLeft = cellBounds[1] + margin;
    var cellBottom = cellBounds[2] - margin;
    var cellRight = cellBounds[3] - margin;
    var priceBounds = null;
    try { priceBounds = priceGroup.geometricBounds; } catch (priceErr) { }
    if (!priceBounds) {
        fitDescriptionFrameInsideCell(descFrame, cellBounds, margin, minSize);
        return;
    }
    var priceObstacles = [priceBounds];

    var gapBelowPrice = 1.2;
    var cellW = cellRight - cellLeft;
    var priceW = priceBounds[3] - priceBounds[1];
    var preferredWidth = Math.max(priceW * 0.92, Math.min(cellW * 0.30, 22));
    var minProductAreaRight = cellLeft + cellW * 0.52;
    var descRight = cellRight;
    var descLeft = Math.max(minProductAreaRight, descRight - preferredWidth);
    var descTop = Math.min(cellBottom - 2, priceBounds[2] + gapBelowPrice);
    var descBottom = cellBottom;

    try {
        descFrame.geometricBounds = [Math.max(cellTop, descTop), descLeft, descBottom, descRight];
    } catch (setErr) { }
    fitDescriptionFrameInsideCell(descFrame, cellBounds, margin, minSize, priceObstacles);

    var guard = 0;
    while (frameHasOverset(descFrame) && guard < 24) {
        try {
            var gb = descFrame.geometricBounds;
            var activeMargin = marginOptions[Math.min(marginOptions.length - 1, Math.floor(guard / 8))];
            cellTop = cellBounds[0] + activeMargin;
            cellLeft = cellBounds[1] + activeMargin;
            cellBottom = cellBounds[2] - activeMargin;
            cellRight = cellBounds[3] - activeMargin;
            descRight = cellRight;
            var relaxedProductBoundary = cellLeft + (cellRight - cellLeft) * (activeMargin <= 0.5 ? 0.36 : (activeMargin <= 1 ? 0.42 : 0.52));
            var nextLeft = Math.max(relaxedProductBoundary, gb[1] - 1.5);
            if (nextLeft >= gb[1] - 0.05) break;
            descFrame.geometricBounds = [Math.max(cellTop, gb[0]), nextLeft, Math.min(cellBottom, gb[2]), descRight];
        } catch (expandErr) { break; }
        fitDescriptionFrameInsideCell(descFrame, cellBounds, margin, minSize, priceObstacles);
        guard++;
    }
    try {
        fitFrameToContent(descFrame);
        var finalBounds = descFrame.geometricBounds;
        if (finalBounds[3] > cellRight) descRight = cellRight;
        descFrame.move(undefined, [descRight - finalBounds[3], cellBottom - finalBounds[2]]);
        finalBounds = descFrame.geometricBounds;
        var currentPriceBounds = priceGroup.geometricBounds;
        var priceH = currentPriceBounds[2] - currentPriceBounds[0];
        var targetPriceBottom = finalBounds[0] - gapBelowPrice;
        var targetPriceTop = targetPriceBottom - priceH;
        if (targetPriceTop < cellTop) {
            var overflow = cellTop - targetPriceTop;
            descFrame.move(undefined, [0, overflow]);
            finalBounds = descFrame.geometricBounds;
            targetPriceBottom = finalBounds[0] - gapBelowPrice;
            targetPriceTop = targetPriceBottom - priceH;
        }
        if (finalBounds[0] < cellTop + priceH + gapBelowPrice) {
            descFrame.geometricBounds = [cellTop + priceH + gapBelowPrice, finalBounds[1], cellBottom, finalBounds[3]];
            fitDescriptionFrameInsideCell(descFrame, cellBounds, margin, minSize, priceObstacles);
            finalBounds = descFrame.geometricBounds;
            targetPriceBottom = finalBounds[0] - gapBelowPrice;
        }
        currentPriceBounds = priceGroup.geometricBounds;
        var priceMoveX = descRight - currentPriceBounds[3];
        var priceMoveY = targetPriceBottom - currentPriceBounds[2];
        priceGroup.move(undefined, [priceMoveX, priceMoveY]);
        if (descFrame.paragraphs.length > 0) descFrame.paragraphs[0].justification = Justification.RIGHT_ALIGN;
    } catch (finalAnchorErr) { }
}

function fitHorizontalDescriptionBesidePrice(descFrame, priceGroup, cellBounds, safeMargin, minFontSize) {
    if (!descFrame || !cellBounds) return;
    var margin = safeMargin || 2;
    var minSize = minFontSize || 4.5;
    var marginOptions = [2, 1, 0.5];
    if (margin <= 1) marginOptions = [1, 0.5];
    if (margin <= 0.5) marginOptions = [0.5];
    var cellTop = cellBounds[0] + margin;
    var cellLeft = cellBounds[1] + margin;
    var cellBottom = cellBounds[2] - margin;
    var cellRight = cellBounds[3] - margin;
    var priceBounds = null;
    try { priceBounds = priceGroup.geometricBounds; } catch (priceErr) { }
    if (!priceBounds) {
        fitDescriptionFrameInsideCell(descFrame, cellBounds, margin, minSize);
        return;
    }
    var priceObstacles = [priceBounds];

    var gapToPrice = 1.2;
    var descRight = Math.max(cellLeft + 8, priceBounds[1] - gapToPrice);
    var descLeft = cellLeft;
    var descBottom = Math.min(cellBottom, priceBounds[2]);
    var descTop = Math.max(cellTop, Math.min(priceBounds[0], descBottom - 8));

    try {
        descFrame.geometricBounds = [descTop, descLeft, descBottom, descRight];
        if (descFrame.paragraphs.length > 0) {
            descFrame.paragraphs[0].justification = Justification.RIGHT_ALIGN;
        }
    } catch (setErr) { }

    fitDescriptionFrameInsideCell(descFrame, cellBounds, margin, minSize, priceObstacles);

    var guard = 0;
    while (frameHasOverset(descFrame) && guard < 24) {
        try {
            var activeMargin = marginOptions[Math.min(marginOptions.length - 1, Math.floor(guard / 8))];
            cellTop = cellBounds[0] + activeMargin;
            cellLeft = cellBounds[1] + activeMargin;
            cellBottom = cellBounds[2] - activeMargin;
            cellRight = cellBounds[3] - activeMargin;
            descRight = Math.max(cellLeft + 8, Math.min(cellRight, priceBounds[1] - gapToPrice));
            descLeft = cellLeft;
            descBottom = Math.min(cellBottom, priceBounds[2]);
            var gb = descFrame.geometricBounds;
            var newTop = Math.max(cellTop, gb[0] - 1);
            var newBottom = Math.min(cellBottom, gb[2] + 1);
            descFrame.geometricBounds = [newTop, descLeft, newBottom, descRight];
            if (descFrame.paragraphs.length > 0) descFrame.paragraphs[0].justification = Justification.RIGHT_ALIGN;
        } catch (expandErr) { break; }
        fitDescriptionFrameInsideCell(descFrame, cellBounds, margin, minSize, priceObstacles);
        guard++;
    }
    try {
        fitFrameToContent(descFrame);
        var finalDescBounds = descFrame.geometricBounds;
        if (finalDescBounds[1] < cellLeft) descLeft = cellLeft;
        if (finalDescBounds[3] > descRight) descRight = Math.min(cellRight, descRight);
        var moveX = descRight - finalDescBounds[3];
        var moveY = descBottom - finalDescBounds[2];
        descFrame.move(undefined, [moveX, moveY]);
        finalDescBounds = descFrame.geometricBounds;
        if (finalDescBounds[0] < cellTop) {
            descFrame.geometricBounds = [cellTop, finalDescBounds[1], descBottom, finalDescBounds[3]];
            fitDescriptionFrameInsideCell(descFrame, cellBounds, margin, minSize, priceObstacles);
        }
        if (descFrame.paragraphs.length > 0) descFrame.paragraphs[0].justification = Justification.RIGHT_ALIGN;
    } catch (finalAlignErr) { }
}

main();

function calculateGrid(productCount) {
    var bestCols = 1;
    var bestRows = productCount;
    var bestScore = -9999;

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

        // The user requested a ratio close to a square or 2:3 (width:height = 1:1.5).
        // Heavily penalize excessively tall shapes (ratio > 1.5) and very wide shapes (ratio < 0.6)
        var ratioPenalty = 0;
        if (ratio > 1.5) {
            ratioPenalty = (ratio - 1.5) * 2;
        } else if (ratio < 0.6) {
            ratioPenalty = (0.6 - ratio) * 2;
        }

        var score = area / (1 + ratioPenalty);

        if (score > bestScore) {
            bestScore = score;
            bestCols = cols;
            bestRows = rows;
        }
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
        } catch (e) { }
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
        } catch (e) { }
    }

    addColor("OfferRed", COLOR_OFFER_RED);
    addColor("OriginalBlack", COLOR_ORIGINAL_BLACK);
    addColor("CardWhite", COLOR_CARD_WHITE);
    addRGBColor("DashedStrokeColor", [61, 61, 61]); // #3d3d3d

    try { app.scriptPreferences.measurementUnit = MeasurementUnits.MILLIMETERS; } catch (e) { }
    try {
        doc.viewPreferences.horizontalMeasurementUnit = MeasurementUnits.MILLIMETERS;
        doc.viewPreferences.verticalMeasurementUnit = MeasurementUnits.MILLIMETERS;
        doc.viewPreferences.rulerOrigin = RulerOrigin.PAGE_ORIGIN;
    } catch (e) { }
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

        var isDelimited = (lines[0].indexOf("\t") !== -1 || lines[0].indexOf(",") !== -1);

        if (!isDelimited) {
            return parseFixedWidthData(lines);
        }

        var delimiter = lines[0].indexOf("\t") !== -1 ? "\t" : ",";
        var rawHeaders = parseDelimitedLine(lines[0], delimiter);
        var headers = [];

        for (var h = 0; h < rawHeaders.length; h++) {
            var header = cleanCell(rawHeaders[h]);
            if (header !== "") {
                headers.push(header);
            }
        }

        for (var r = 1; r < lines.length; r++) {
            var rowValues = parseDelimitedLine(lines[r], delimiter);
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

        if (isParsedDataBroken(data)) {
            data = parseFixedWidthData(lines);
        }
    } catch (e) {
        alert("Error parsing file: " + e.message);
    }

    return data;
}

function isParsedDataBroken(data) {
    if (!data || data.length === 0) return true;

    var brokenRows = 0;
    var rowsToCheck = Math.min(data.length, 10);

    for (var i = 0; i < rowsToCheck; i++) {
        var row = data[i];
        var hasName = row.in && trim(row.in) !== "";
        var hasOffer = row.of && trim(row.of) !== "";
        var hasImage = row["@image"] && trim(row["@image"]) !== "";

        // Common failure after visually spaced edits: image path gets stored under a combined header.
        var hasMisnamedImage = false;
        for (var key in row) {
            if (row.hasOwnProperty(key) && key.indexOf("@image") !== -1 && key !== "@image" && trim(row[key]) !== "") {
                hasMisnamedImage = true;
            }
        }

        if (!hasName || !hasOffer || (!hasImage && hasMisnamedImage)) {
            brokenRows++;
        }
    }

    return brokenRows > Math.max(1, rowsToCheck / 3);
}

function parseFixedWidthData(lines) {
    var data = [];
    for (var r = 1; r < lines.length; r++) {
        var entry = parseLooseProductLine(lines[r]);
        if (entry) data.push(entry);
    }

    addWarning("Detected space-aligned text file. Parsed by product name + two prices + image path.");
    return data;
}

function parseLooseProductLine(line) {
    var cleanedLine = trim(line);
    if (cleanedLine === "") return null;

    var layoutMatch = cleanedLine.match(/\s+(auto|widePack|widepack|standard|horizontal|vertical|sidePrice|sideprice|stacked)\s*$/i);
    var layoutValue = "";
    if (layoutMatch) {
        layoutValue = layoutMatch[1];
        cleanedLine = trim(cleanedLine.substring(0, layoutMatch.index));
    }

    var imageMatch = cleanedLine.match(/[A-Za-z]:\\.*$/);
    var imagePath = "";
    var beforeImage = cleanedLine;
    if (imageMatch) {
        imagePath = trim(imageMatch[0]);
        beforeImage = trim(cleanedLine.substring(0, imageMatch.index));
    }

    var parts = beforeImage.match(/^(.*?)[ \t]+([0-9Xx]+(?:\.[0-9Xx]+)?)[ \t]+([0-9Xx]+(?:\.[0-9Xx]+)?)$/);
    if (!parts) {
        // Allow placeholder rows like "FRESH 13.50 10.99" with no image.
        addWarning("Could not parse product row: " + cleanedLine);
        return null;
    }

    return {
        "in": cleanCell(parts[1]),
        "nr": cleanCell(parts[2]),
        "of": cleanCell(parts[3]),
        "@image": imagePath,
        "layout": layoutValue
    };
}

function parseDelimitedLine(line, delimiter) {
    var result = [];
    var current = "";
    var inQuotes = false;

    for (var i = 0; i < line.length; i++) {
        var ch = line.charAt(i);

        if (ch === "\"") {
            if (inQuotes && i + 1 < line.length && line.charAt(i + 1) === "\"") {
                current += "\"";
                i++;
            } else {
                inQuotes = !inQuotes;
            }
        } else if (ch === delimiter && !inQuotes) {
            result.push(current);
            current = "";
        } else {
            current += ch;
        }
    }

    result.push(current);
    return result;
}

function trim(value) {
    return String(value || "").replace(/^\s+|\s+$/g, "");
}

function cleanCell(value) {
    return trim(value).replace(/^["']|["']$/g, "");
}

function normalizeProductText(value) {
    return trim(value)
        .replace(/[\r\n\t]+/g, " ")
        .replace(/\s*([+&])\s*/g, "$1 ")
        .replace(/\s{2,}/g, " ");
}



function applyConfig(size) {
    try { app.scriptPreferences.measurementUnit = MeasurementUnits.MILLIMETERS; } catch (e) { }

    if (size === "A3") {
        PAGE_WIDTH = 297;
        PAGE_HEIGHT = 420;
        DESC_FONT_SIZE = 10.5;
        DESC_LEADING = 10;
        CUTTING_PRICE_FONT_SIZE = 12;
        OFFER_PRICE_INT_FONT_SIZE = 30;
        OFFER_PRICE_DEC_FONT_SIZE = 14.5;
        CURRENCY_SYMBOL_WIDTH = 4.341;
        CURRENCY_SYMBOL_HEIGHT = 3.975;
    } else if (size === "A4+") {
        PAGE_WIDTH = 230;
        PAGE_HEIGHT = 330;
        DESC_FONT_SIZE = 8.5;
        DESC_LEADING = 8;
        CUTTING_PRICE_FONT_SIZE = 8.5;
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
        CUTTING_PRICE_FONT_SIZE = 8.5;
        OFFER_PRICE_INT_FONT_SIZE = 17.5;
        OFFER_PRICE_DEC_FONT_SIZE = 11.5;
        CURRENCY_SYMBOL_WIDTH = 3.37;
        CURRENCY_SYMBOL_HEIGHT = 3.086;
    }
}
