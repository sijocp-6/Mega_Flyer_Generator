// Smart Supermarket Promotional Flyer Generator ExtendScript for Adobe InDesign
// Version: 1.4 - Added "Bazaar Town Mall" Location with Custom Curved Header, 1-to-10 Badge, and Custom Page Dimensions
// Compatible with InDesign CS6 through InDesign CC 2026+

#target "InDesign"

/**
 * CONFIGURATION CONSTANTS & BRANDING ASSETS
 */
var SCRIPT_NAME = "Smart Flyer Generator (Hero & Grid Engine)";

// Default Margins and Gutters (in mm)
var MARGIN_TOP = 15;
var MARGIN_BOTTOM = 15;
var MARGIN_LEFT = 15;
var MARGIN_RIGHT = 15;
var GUTTER_HORIZONTAL = 0.8;
var GUTTER_VERTICAL = 0.8;

// Fonts
var PRICE_FONT_NAME = "Poppins";
var PRICE_FONT_STYLE = "SemiBold";
var DESC_FONT_NAME = "Calibri";
var DESC_FONT_STYLE = "Regular";

// Asset Paths (Matching Mega Flyer Generator)
var CURRENCY_SYMBOL_PATH = "E:\\PERSONAL TEMP\\ELEMENTS\\Tag Asets\\Links\\AED Symbl.png";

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
        "E:\\PERSONAL TEMP\\ELEMENTS\\Tag Asets\\Links\\Wow.png"
    ]
};

// Color Swatches (CMYK)
var COLOR_OFFER_RED = [0, 100, 100, 0];
var COLOR_ORIGINAL_BLACK = [0, 0, 0, 100];
var COLOR_CARD_WHITE = [0, 0, 0, 0];
var COLOR_HERO_GOLD = [0, 25, 100, 0];

// Page Background Color Themes
var PAGE_BACKGROUND_COLORS = [
    { name: "White", rgb: [255, 255, 255] },
    { name: "Warm Cream", rgb: [255, 249, 244] },
    { name: "Soft Ivory", rgb: [255, 253, 242] },
    { name: "Blush Mist", rgb: [255, 243, 244] },
    { name: "Rose Mist", rgb: [255, 239, 242] },
    { name: "Soft Peach", rgb: [255, 244, 235] },
    { name: "Mint Mist", rgb: [239, 250, 243] },
    { name: "Ice Blue", rgb: [238, 248, 255] },
    { name: "Soft Sky", rgb: [235, 244, 255] },
    { name: "Lavender Mist", rgb: [247, 241, 255] }
];

/**
 * 2D GRID OCCUPANCY MATRIX CLASS
 */
function LayoutGridMatrix(cols, rows) {
    this.cols = cols;
    this.rows = rows;
    this.grid = [];
    for (var r = 0; r < rows; r++) {
        var rowArr = [];
        for (var c = 0; c < cols; c++) {
            rowArr.push(false);
        }
        this.grid.push(rowArr);
    }
}

LayoutGridMatrix.prototype.findSlot = function(spanCols, spanRows) {
    for (var r = 0; r <= this.rows - spanRows; r++) {
        for (var c = 0; c <= this.cols - spanCols; c++) {
            if (this.isFree(r, c, spanCols, spanRows)) {
                this.mark(r, c, spanCols, spanRows, true);
                return { row: r, col: c, spanCols: spanCols, spanRows: spanRows };
            }
        }
    }
    return null;
};

LayoutGridMatrix.prototype.isFree = function(startRow, startCol, spanCols, spanRows) {
    for (var r = startRow; r < startRow + spanRows; r++) {
        for (var c = startCol; c < startCol + spanCols; c++) {
            if (this.grid[r][c] === true) return false;
        }
    }
    return true;
};

LayoutGridMatrix.prototype.mark = function(startRow, startCol, spanCols, spanRows, val) {
    for (var r = startRow; r < startRow + spanRows; r++) {
        for (var c = startCol; c < startCol + spanCols; c++) {
            this.grid[r][c] = val;
        }
    }
};

/**
 * MAIN SCRIPT EXECUTION WRAPPED IN UNDO TRANSACTION
 */
function runSmartFlyerGenerator() {
    app.doScript(
        function() {
            mainLogic();
        },
        ScriptLanguage.JAVASCRIPT,
        [],
        UndoModes.AUTO_UNDO,
        "Generate Smart Flyer Layout"
    );
}

function mainLogic() {
    app.scriptPreferences.measurementUnit = MeasurementUnits.MILLIMETERS;
    app.viewPreferences.showFrameEdges = false;

    var config = showSmartDialog();
    if (!config) return;

    var dataFile = File.openDialog("Select Product Data File (.txt or .csv)", "Data files:*.txt;*.csv;All files:*.*");
    if (!dataFile) return;

    var products = parseProductData(dataFile);
    if (products.length === 0) {
        alert("No valid product records found in the selected data file.");
        return;
    }

    var pageW = 210;
    var pageH = 297;
    if (config.pageSize === "A3") {
        pageW = 297;
        pageH = 420;
    } else if (config.pageSize === "A4+") {
        pageW = 230;
        pageH = 330;
    }

    var doc = app.documents.add();
    doc.documentPreferences.pageWidth = pageW + "mm";
    doc.documentPreferences.pageHeight = pageH + "mm";
    doc.documentPreferences.facingPages = false;

    var isBazaar = (config.location.indexOf("Bazaar") !== -1);
    var isFirstPage = true; // Default page 1 generation

    var page = doc.pages[0];

    if (config.bgColorRGB) {
        createPageBackground(doc, page, config.bgColorRGB, pageW, pageH);
    }

    var headerHeight = isBazaar ? (isFirstPage ? 84 : 24.5) : 38;
    var footerHeight = isBazaar ? (isFirstPage ? 25.63 : 22.248) : 25;

    addHeader(doc, page, config.location, config.offerText, pageW, headerHeight, isFirstPage);
    addFooter(doc, page, config.location, pageW, pageH, footerHeight, isFirstPage);

    var gridTop = MARGIN_TOP + (isBazaar && isFirstPage ? 75 : headerHeight);
    var gridBottom = pageH - MARGIN_BOTTOM - footerHeight;
    var gridLeft = MARGIN_LEFT;
    var gridRight = pageW - MARGIN_RIGHT;

    var gridWidth = gridRight - gridLeft;
    var gridHeight = gridBottom - gridTop;

    var cols = config.cols || 4;
    var rows = config.rows || 4;

    var cellW = (gridWidth - (cols - 1) * GUTTER_HORIZONTAL) / cols;
    var cellH = (gridHeight - (rows - 1) * GUTTER_VERTICAL) / rows;

    var matrix = new LayoutGridMatrix(cols, rows);

    var heroProducts = [];
    var regularProducts = [];

    for (var i = 0; i < products.length; i++) {
        if (products[i].isHero) {
            heroProducts.push(products[i]);
        } else {
            regularProducts.push(products[i]);
        }
    }

    for (var h = 0; h < heroProducts.length; h++) {
        var slot = matrix.findSlot(2, 2);
        if (!slot) slot = matrix.findSlot(2, 1);
        if (slot) {
            placeProductCard(doc, page, heroProducts[h], slot, gridLeft, gridTop, cellW, cellH, true);
        } else {
            regularProducts.unshift(heroProducts[h]);
        }
    }

    for (var r = 0; r < regularProducts.length; r++) {
        var slot1x1 = matrix.findSlot(1, 1);
        if (slot1x1) {
            placeProductCard(doc, page, regularProducts[r], slot1x1, gridLeft, gridTop, cellW, cellH, false);
        } else {
            break;
        }
    }

    alert("Smart Flyer Generation Complete!\nPlaced " + products.length + " products for " + config.location + ".");
}

/**
 * PRODUCT CARD PLACEMENT ENGINE WITH COLLISION AVOIDANCE
 */
function placeProductCard(doc, page, product, slot, gridLeft, gridTop, cellW, cellH, isHero) {
    var x = gridLeft + slot.col * (cellW + GUTTER_HORIZONTAL);
    var y = gridTop + slot.row * (cellH + GUTTER_VERTICAL);
    var w = slot.spanCols * cellW + (slot.spanCols - 1) * GUTTER_HORIZONTAL;
    var h = slot.spanRows * cellH + (slot.spanRows - 1) * GUTTER_VERTICAL;

    var cardRect = page.rectangles.add();
    cardRect.geometricBounds = [y + "mm", x + "mm", (y + h) + "mm", (x + w) + "mm"];
    cardRect.fillColor = getSwatch(doc, "Paper");
    cardRect.strokeColor = isHero ? getCMYKSwatch(doc, "HeroGold", COLOR_HERO_GOLD) : getCMYKSwatch(doc, "OfferRed", COLOR_OFFER_RED);
    cardRect.strokeWeight = isHero ? 1.5 : 0.75;
    applyCardCorners(cardRect, 3);

    var innerPadding = 3;
    var imgH = h * (isHero ? 0.55 : 0.50);

    var imgFrame = page.rectangles.add();
    imgFrame.geometricBounds = [
        (y + innerPadding) + "mm",
        (x + innerPadding) + "mm",
        (y + innerPadding + imgH) + "mm",
        (x + w - innerPadding) + "mm"
    ];
    imgFrame.strokeColor = getSwatch(doc, "None");
    imgFrame.fillColor = getSwatch(doc, "None");

    if (product.imagePath && File(product.imagePath).exists) {
        try {
            imgFrame.place(File(product.imagePath));
            imgFrame.fit(FitOptions.PROPORTIONALLY);
            imgFrame.fit(FitOptions.CENTER_CONTENT);
        } catch (imgErr) {}
    }

    var descFrame = page.textFrames.add();
    var descHeight = isHero ? 18 : 12;
    var descY1 = y + h - innerPadding - descHeight;
    descFrame.geometricBounds = [
        descY1 + "mm",
        (x + innerPadding) + "mm",
        (y + h - innerPadding) + "mm",
        (x + w - innerPadding) + "mm"
    ];

    descFrame.contents = product.name;
    var descPara = descFrame.paragraphs[0];
    try { descPara.appliedFont = app.fonts.itemByName(DESC_FONT_NAME + "\t" + DESC_FONT_STYLE); } catch (e) {}
    descPara.pointSize = isHero ? 10 : 8;
    descPara.justification = Justification.CENTER_ALIGN;

    try {
        descFrame.fit(FitOptions.FRAME_TO_CONTENT);
        var actualDescBounds = descFrame.geometricBounds;
        var actualDescHeight = actualDescBounds[2] - actualDescBounds[0];
        descFrame.geometricBounds = [
            (y + h - innerPadding - actualDescHeight) + "mm",
            (x + innerPadding) + "mm",
            (y + h - innerPadding) + "mm",
            (x + w - innerPadding) + "mm"
        ];
        descY1 = y + h - innerPadding - actualDescHeight;
    } catch (fitErr) {}

    var priceHeight = isHero ? 16 : 12;
    var priceY = descY1 - priceHeight - 1;
    var priceW = w * 0.70;
    var priceX = x + (w - priceW) / 2;

    var priceFrame = page.textFrames.add();
    priceFrame.geometricBounds = [
        priceY + "mm",
        priceX + "mm",
        (priceY + priceHeight) + "mm",
        (priceX + priceW) + "mm"
    ];
    priceFrame.fillColor = getCMYKSwatch(doc, "OfferRed", COLOR_OFFER_RED);
    priceFrame.strokeColor = getSwatch(doc, "None");

    var offerParts = (product.offerPrice || "0.00").split(".");
    var intPart = offerParts[0];
    var decPart = offerParts.length > 1 ? offerParts[1] : "00";

    priceFrame.contents = "AED " + intPart + "." + decPart;
    if (product.originalPrice) {
        priceFrame.contents += "  WAS " + product.originalPrice;
    }

    var pricePara = priceFrame.paragraphs[0];
    pricePara.fillColor = getSwatch(doc, "Paper");
    try { pricePara.appliedFont = app.fonts.itemByName(PRICE_FONT_NAME + "\t" + PRICE_FONT_STYLE); } catch (e) {}
    pricePara.pointSize = isHero ? 14 : 11;
    pricePara.justification = Justification.CENTER_ALIGN;

    if (product.tagIndex !== undefined && ASSET_PATHS.tags[product.tagIndex]) {
        var tagPath = ASSET_PATHS.tags[product.tagIndex];
        if (File(tagPath).exists) {
            var tagFrame = page.rectangles.add();
            var tagSize = isHero ? 18 : 14;
            tagFrame.geometricBounds = [
                (y + 1) + "mm",
                (x + w - tagSize - 1) + "mm",
                (y + 1 + tagSize) + "mm",
                (x + w - 1) + "mm"
            ];
            tagFrame.strokeColor = getSwatch(doc, "None");
            try {
                tagFrame.place(File(tagPath));
                tagFrame.fit(FitOptions.PROPORTIONALLY);
                tagFrame.bringToFront();
            } catch (tagErr) {}
        }
    }
}

function applyCardCorners(rect, radiusMm) {
    try {
        rect.cornerOption = CornerOptions.ROUNDED_CORNER;
        rect.cornerRadius = radiusMm;
    } catch (e1) {
        try {
            rect.topLeftCornerOption = CornerOptions.ROUNDED_CORNER;
            rect.topRightCornerOption = CornerOptions.ROUNDED_CORNER;
            rect.bottomLeftCornerOption = CornerOptions.ROUNDED_CORNER;
            rect.bottomRightCornerOption = CornerOptions.ROUNDED_CORNER;
            rect.topLeftCornerRadius = radiusMm;
            rect.topRightCornerRadius = radiusMm;
            rect.bottomLeftCornerRadius = radiusMm;
            rect.bottomRightCornerRadius = radiusMm;
        } catch (e2) {}
    }
}

/**
 * HEADER CREATION LOGIC FOR BAZAAR TOWN MALL, AL QUOZ & MANGO MARKET
 */
function addHeader(doc, page, location, offerText, pageW, headerHeight, isFirstPage) {
    var isBazaar = (location.indexOf("Bazaar") !== -1);

    if (isBazaar) {
        if (isFirstPage) {
            // 1. Black Vector Curved Header Polygon (First Page)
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

            poly.fillColor = getCMYKSwatch(doc, "Black", [0, 0, 0, 100]);
            poly.strokeColor = getSwatch(doc, "None");

            // 2. Bazaar Logo (Bazzaar.ai) (W: 55.071 mm, H: 7.435 mm, shifted 11.701mm left)
            if (File(ASSET_PATHS.bazaar.logo).exists) {
                var logoW = 55.071;
                var logoH = 7.435;
                var logoX2 = (pageW - 8) - 11.701;
                var logoX1 = logoX2 - logoW;
                var logoY1 = 4;
                var logoY2 = logoY1 + logoH;

                var logoFrame = page.rectangles.add();
                logoFrame.geometricBounds = [logoY1 + "mm", logoX1 + "mm", logoY2 + "mm", logoX2 + "mm"];
                logoFrame.strokeColor = getSwatch(doc, "None");
                try {
                    logoFrame.place(File(ASSET_PATHS.bazaar.logo));
                    logoFrame.fit(FitOptions.PROPORTIONALLY);
                } catch (e) {}
            }

            // 3. 1 to 10 Badge Graphic (1 to 10.ai) (W: 76.096 mm, H: 68.997 mm, shifted 4.583mm down & 6.84mm left)
            if (File(ASSET_PATHS.bazaar.badge1To10).exists) {
                var badgeW = 76.096;
                var badgeH = 68.997;
                var badgeX2 = (pageW - 8) - 6.84;
                var badgeX1 = badgeX2 - badgeW;
                var badgeY1 = 12 + 4.583;
                var badgeY2 = badgeY1 + badgeH;

                var badgeFrame = page.rectangles.add();
                badgeFrame.geometricBounds = [badgeY1 + "mm", badgeX1 + "mm", badgeY2 + "mm", badgeX2 + "mm"];
                badgeFrame.strokeColor = getSwatch(doc, "None");
                try {
                    badgeFrame.place(File(ASSET_PATHS.bazaar.badge1To10));
                    badgeFrame.fit(FitOptions.PROPORTIONALLY);
                    badgeFrame.bringToFront();
                } catch (e) {}
            }

            // 4. Vertical Red "Offer Valid" Date Text on Right Side (2-line layout, exact 11pt, 90 deg rotated)
            var dateVal = offerText || "2026 Jan 02nd to 04th only";
            if (dateVal.indexOf("Offer valid from:") === 0) {
                dateVal = dateVal.substring("Offer valid from:".length).replace(/^\s+/, "");
            }
            var offerDateStr = "Offer valid from:\r" + dateVal;

            var offerDateFrame = page.textFrames.add();
            offerDateFrame.geometricBounds = ["126mm", "156mm", "144mm", "236mm"];
            try { offerDateFrame.rotationAngle = 90; } catch (rotErr) {}
            offerDateFrame.contents = offerDateStr;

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
        } else {
            // Inner Page Header (Inner Footer Header.ai)
            var headerFrame = page.rectangles.add();
            headerFrame.geometricBounds = ["0mm", "0mm", "24.5mm", pageW + "mm"];
            headerFrame.strokeColor = getSwatch(doc, "None");

            if (File(ASSET_PATHS.bazaar.innerHeader).exists) {
                try {
                    headerFrame.place(File(ASSET_PATHS.bazaar.innerHeader));
                    headerFrame.fit(FitOptions.FILL_PROPORTIONALLY);
                } catch (e) {}
            }
        }
    } else {
        // Standard Banner for Al Quoz and Mango Market
        var headerRect = page.rectangles.add();
        headerRect.geometricBounds = ["0mm", "0mm", headerHeight + "mm", pageW + "mm"];
        headerRect.fillColor = getCMYKSwatch(doc, "OfferRed", COLOR_OFFER_RED);
        headerRect.strokeColor = getSwatch(doc, "None");

        var logoPath = (location.indexOf("Mango Market 6") !== -1) ? ASSET_PATHS.logos.mangoMarket6 : ASSET_PATHS.logos.alQuoz;
        if (File(logoPath).exists) {
            var logoFrame = page.rectangles.add();
            logoFrame.geometricBounds = ["2mm", "10mm", (headerHeight - 6) + "mm", "70mm"];
            logoFrame.strokeColor = getSwatch(doc, "None");
            try {
                logoFrame.place(File(logoPath));
                logoFrame.fit(FitOptions.PROPORTIONALLY);
            } catch (e) {}
        }

        var offerFrame = page.textFrames.add();
        offerFrame.geometricBounds = ["6mm", "75mm", (headerHeight - 8) + "mm", (pageW - 10) + "mm"];
        offerFrame.contents = offerText || "SPECIAL PROMOTIONAL OFFER - VALID WHILE STOCKS LAST";
        var p = offerFrame.paragraphs[0];
        p.fillColor = getSwatch(doc, "Paper");
        p.pointSize = 13;
        p.justification = Justification.RIGHT_ALIGN;
        try { p.appliedFont = app.fonts.itemByName(PRICE_FONT_NAME + "\t" + PRICE_FONT_STYLE); } catch (e) {}
    }
}

/**
 * FOOTER CREATION LOGIC FOR BAZAAR TOWN MALL, AL QUOZ & MANGO MARKET
 */
function addFooter(doc, page, location, pageW, pageH, footerHeight, isFirstPage) {
    var isBazaar = (location.indexOf("Bazaar") !== -1);
    var footerY = pageH - footerHeight;

    if (isBazaar) {
        var footerPath = isFirstPage ? ASSET_PATHS.bazaar.frontFooter : ASSET_PATHS.bazaar.innerFooter;
        var footerFrame = page.rectangles.add();
        footerFrame.geometricBounds = [footerY + "mm", "0mm", pageH + "mm", pageW + "mm"];
        footerFrame.strokeColor = getSwatch(doc, "None");

        if (File(footerPath).exists) {
            try {
                footerFrame.place(File(footerPath));
                footerFrame.fit(FitOptions.FILL_PROPORTIONALLY);
            } catch (e) {}
        }
    } else {
        var footerPath = (location.indexOf("Mango Market 6") !== -1) ? ASSET_PATHS.footers.mangoFront : ASSET_PATHS.footers.alQuozFront;
        if (File(footerPath).exists) {
            var footerFrame = page.rectangles.add();
            footerFrame.geometricBounds = [footerY + "mm", "0mm", pageH + "mm", pageW + "mm"];
            footerFrame.strokeColor = getSwatch(doc, "None");
            try {
                footerFrame.place(File(footerPath));
                footerFrame.fit(FitOptions.FILL_PROPORTIONALLY);
            } catch (e) {}
        } else {
            var textFooter = page.textFrames.add();
            textFooter.geometricBounds = [footerY + "mm", "15mm", pageH + "mm", (pageW - 15) + "mm"];
            textFooter.contents = location + " - Terms & Conditions Apply";
            var p = textFooter.paragraphs[0];
            p.justification = Justification.CENTER_ALIGN;
            p.pointSize = 9;
        }
    }
}

/**
 * CONFIGURATION DIALOG
 */
function showSmartDialog() {
    var dlg = new Window("dialog", "Smart Flyer Layout Generator");
    dlg.orientation = "column";
    dlg.alignChildren = ["fill", "top"];

    var pnlSize = dlg.add("panel", undefined, "Page & Layout Setup");
    pnlSize.orientation = "column";
    pnlSize.alignChildren = ["left", "top"];

    var grpSize = pnlSize.add("group");
    grpSize.add("statictext", undefined, "Page Size:");
    var drpSize = grpSize.add("dropdownlist", undefined, ["A4 (210 x 297 mm)", "A4+ (230 x 330 mm)", "A3 (297 x 420 mm)"]);
    drpSize.selection = 0;

    var grpGrid = pnlSize.add("group");
    grpGrid.add("statictext", undefined, "Grid Columns:");
    var txtCols = grpGrid.add("edittext", undefined, "4");
    txtCols.characters = 3;
    grpGrid.add("statictext", undefined, "Grid Rows:");
    var txtRows = grpGrid.add("edittext", undefined, "4");
    txtRows.characters = 3;

    var pnlBrand = dlg.add("panel", undefined, "Location & Background Setup");
    pnlBrand.orientation = "column";
    pnlBrand.alignChildren = ["left", "top"];

    var grpLocation = pnlBrand.add("group");
    grpLocation.add("statictext", undefined, "Location:");
    var drpLocation = grpLocation.add("dropdownlist", undefined, ["Al Quoz Mall", "Mango Market 6", "Bazaar Town Mall"]);
    drpLocation.selection = 2; // Default to Bazaar Town Mall

    var grpBg = pnlBrand.add("group");
    grpBg.add("statictext", undefined, "Background Color:");
    var bgNames = [];
    for (var b = 0; b < PAGE_BACKGROUND_COLORS.length; b++) {
        bgNames.push(PAGE_BACKGROUND_COLORS[b].name);
    }
    var drpBg = grpBg.add("dropdownlist", undefined, bgNames);
    drpBg.selection = 0;

    var grpOffer = dlg.add("group");
    grpOffer.add("statictext", undefined, "Offer Text Banner:");
    var txtOffer = grpOffer.add("edittext", undefined, "Offers Valid From: Aug 20 to Aug 30 Only!");
    txtOffer.characters = 35;

    var grpBtns = dlg.add("group");
    grpBtns.alignment = "right";
    var btnCancel = grpBtns.add("button", undefined, "Cancel");
    var btnOK = grpBtns.add("button", undefined, "Generate Layout", { name: "ok" });

    if (dlg.show() !== 1) return null;

    var selectedSizeStr = drpSize.selection.text;
    var sizeKey = "A4";
    if (selectedSizeStr.indexOf("A3") !== -1) sizeKey = "A3";
    if (selectedSizeStr.indexOf("A4+") !== -1) sizeKey = "A4+";

    return {
        pageSize: sizeKey,
        cols: parseInt(txtCols.text, 10) || 4,
        rows: parseInt(txtRows.text, 10) || 4,
        location: drpLocation.selection.text,
        bgColorRGB: PAGE_BACKGROUND_COLORS[drpBg.selection.index].rgb,
        offerText: txtOffer.text
    };
}

/**
 * PRODUCT DATA PARSER
 */
function parseProductData(file) {
    file.open("r");
    var content = file.read();
    file.close();

    var lines = content.split(/\r\n|\r|\n/);
    var products = [];

    for (var i = 0; i < lines.length; i++) {
        var line = lines[i];
        if (!line || line.length === 0) continue;

        var parts = line.split("\t");
        if (parts.length < 3) parts = line.split(",");
        if (parts.length < 3) parts = line.split(";");

        if (parts.length >= 2) {
            var rawName = parts[0];
            var isHero = (rawName.indexOf("#HERO#") !== -1) || (parts.length >= 5 && parts[4].toLowerCase() === "true");
            var cleanName = rawName.replace("#HERO#", "").replace(/^\s+|\s+$/g, "");

            products.push({
                name: cleanName,
                offerPrice: parts[1] || "0.00",
                originalPrice: parts[2] || "",
                imagePath: parts[3] || "",
                isHero: isHero,
                tagIndex: (parts.length >= 6) ? parseInt(parts[5], 10) : (i % ASSET_PATHS.tags.length)
            });
        }
    }
    return products;
}

/**
 * HELPER SWATCH FUNCTIONS
 */
function getSwatch(doc, name) {
    try {
        var sw = doc.swatches.itemByName(name);
        if (sw.isValid) return sw;
    } catch (e) {}
    try { return doc.swatches.item(name); } catch (e2) {}
    return doc.swatches[0];
}

function getCMYKSwatch(doc, name, cmykArr) {
    var swatch = doc.colors.itemByName(name);
    if (!swatch.isValid) {
        swatch = doc.colors.add({
            name: name,
            model: ColorModel.PROCESS,
            space: ColorSpace.CMYK,
            colorValue: cmykArr
        });
    }
    return swatch;
}

function createPageBackground(doc, page, rgb, pageW, pageH) {
    var bgRect = page.rectangles.add();
    bgRect.geometricBounds = ["0mm", "0mm", pageH + "mm", pageW + "mm"];
    var colorName = "Bg_RGB_" + rgb.join("_");
    var cmykVal = rgbToCmyk(rgb[0], rgb[1], rgb[2]);
    bgRect.fillColor = getCMYKSwatch(doc, colorName, cmykVal);
    bgRect.strokeColor = getSwatch(doc, "None");
    bgRect.sendToBack();
}

function rgbToCmyk(r, g, b) {
    var c = 1 - (r / 255);
    var m = 1 - (g / 255);
    var y = 1 - (b / 255);
    var k = Math.min(c, Math.min(m, y));
    if (k === 1) return [0, 0, 0, 100];
    return [
        Math.round(((c - k) / (1 - k)) * 100),
        Math.round(((m - k) / (1 - k)) * 100),
        Math.round(((y - k) / (1 - k)) * 100),
        Math.round(k * 100)
    ];
}

// Execute Entry Point
runSmartFlyerGenerator();
