// InDesign ExtendScript: Bazaar Town Mall Page Layout Generator (Cover & Inner Pages)
// Creates A4 Cover Page & Inner Page matching exact specs:
// Cover Header: Black Curved Polygon + BAZAAR Logo + "1 to 10" Badge
// Cover Footer: W:210mm, H:25.63mm (Front Page Footer.ai)
// Inner Header: W:210mm, H:24.5mm (Inner Footer Header.ai)
// Inner Footer: W:210mm, H:22.248mm (Inner Footer.ai)

#target "InDesign"

var BAZAAR_ASSETS = {
    logo: "E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\Bazzaar.ai",
    badge1To10: "E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\new\\1 to 10.ai",
    frontFooter: "E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\new\\Front Page Footer.ai",
    innerFooter: "E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\new\\Inner Footer.ai",
    innerHeader: "E:\\PERSONAL TEMP\\ELEMENTS\\BAZAAR\\new\\Inner Footer Header.ai"
};

function buildBazaarFrontPage(doc, page) {
    var pageW = 210; // mm
    var pageH = 297; // mm

    // 1. Black Curved Vector Header Polygon
    var headerPoly = page.polygons.add();
    var path = headerPoly.paths[0];

    var curveX = pageW * 0.58; // ~122mm
    var curveY = 73; // mm
    var handleDx = 18;
    var handleDy = 6;

    path.entirePath = [
        [0, 0],
        [0, 84],
        [[curveX - handleDx, curveY + handleDy], [curveX, curveY], [curveX + handleDx, curveY - handleDy]],
        [pageW, 0]
    ];

    headerPoly.fillColor = getCMYKSwatch(doc, "Black", [0, 0, 0, 100]);
    headerPoly.strokeColor = getSwatch(doc, "None");

    // 2. Place BAZAAR Logo (Top-Right of Header, W: 55.071 mm, H: 7.435 mm, shifted 11.701mm left)
    if (File(BAZAAR_ASSETS.logo).exists) {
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
            logoFrame.place(File(BAZAAR_ASSETS.logo));
            logoFrame.fit(FitOptions.PROPORTIONALLY);
        } catch (e) {}
    }

    // 3. Place "1 to 10" Badge Graphic (Right Overlap, W: 76.096 mm, H: 68.997 mm, shifted 4.583mm down & 6.84mm left)
    if (File(BAZAAR_ASSETS.badge1To10).exists) {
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
            badgeFrame.place(File(BAZAAR_ASSETS.badge1To10));
            badgeFrame.fit(FitOptions.PROPORTIONALLY);
            badgeFrame.bringToFront();
        } catch (e) {}
    }

    // 4. Vertical Red "Offer Valid" Date Text on Right Side (2-line layout, exact 11pt, 90 deg rotated)
    var dateVal = "2026 Jan 02nd to 04th only";
    var offerDateStr = "Offer valid from:\r" + dateVal;

    var offerDateFrame = page.textFrames.add();
    offerDateFrame.geometricBounds = ["126mm", "156mm", "144mm", "236mm"];
    try { offerDateFrame.rotationAngle = 90; } catch (rotErr) {}
    offerDateFrame.contents = offerDateStr;

    var redColor = getCMYKSwatch(doc, "OfferRed", [0, 100, 100, 0]);
    offerDateFrame.parentStory.pointSize = "11 pt";
    offerDateFrame.parentStory.leading = "13 pt";
    offerDateFrame.parentStory.fillColor = redColor;
    offerDateFrame.parentStory.justification = Justification.LEFT_ALIGN;
    try { offerDateFrame.parentStory.appliedFont = app.fonts.itemByName("Poppins\tSemiBold"); } catch (e) {}

    for (var pIdx = 0; pIdx < offerDateFrame.paragraphs.length; pIdx++) {
        var pItem = offerDateFrame.paragraphs[pIdx];
        pItem.pointSize = "11 pt";
        pItem.leading = "13 pt";
        pItem.fillColor = redColor;
        pItem.justification = Justification.LEFT_ALIGN;
    }

    // 4. Cover Page Footer (W:210mm, H:25.63mm)
    var footerH = 25.63;
    var footerY1 = pageH - footerH;
    var footerFrame = page.rectangles.add();
    footerFrame.geometricBounds = [footerY1 + "mm", "0mm", pageH + "mm", pageW + "mm"];
    footerFrame.strokeColor = getSwatch(doc, "None");

    if (File(BAZAAR_ASSETS.frontFooter).exists) {
        try {
            footerFrame.place(File(BAZAAR_ASSETS.frontFooter));
            footerFrame.fit(FitOptions.FILL_PROPORTIONALLY);
        } catch (e) {}
    }
}

function buildBazaarInnerPage(doc, page) {
    var pageW = 210; // mm
    var pageH = 297; // mm

    // 1. Inner Header (W:210mm, H:24.5mm)
    var headerH = 24.5;
    var headerFrame = page.rectangles.add();
    headerFrame.geometricBounds = ["0mm", "0mm", headerH + "mm", pageW + "mm"];
    headerFrame.strokeColor = getSwatch(doc, "None");

    if (File(BAZAAR_ASSETS.innerHeader).exists) {
        try {
            headerFrame.place(File(BAZAAR_ASSETS.innerHeader));
            headerFrame.fit(FitOptions.FILL_PROPORTIONALLY);
        } catch (e) {}
    }

    // 2. Inner Page Footer (W:210mm, H:22.248mm)
    var footerH = 22.248;
    var footerY1 = pageH - footerH;
    var footerFrame = page.rectangles.add();
    footerFrame.geometricBounds = [footerY1 + "mm", "0mm", pageH + "mm", pageW + "mm"];
    footerFrame.strokeColor = getSwatch(doc, "None");

    if (File(BAZAAR_ASSETS.innerFooter).exists) {
        try {
            footerFrame.place(File(BAZAAR_ASSETS.innerFooter));
            footerFrame.fit(FitOptions.FILL_PROPORTIONALLY);
        } catch (e) {}
    }
}

function getSwatch(doc, name) {
    try {
        var sw = doc.swatches.itemByName(name);
        if (sw.isValid) return sw;
    } catch (e) {}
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

function main() {
    app.scriptPreferences.measurementUnit = MeasurementUnits.MILLIMETERS;

    var doc = app.documents.add();
    doc.documentPreferences.pageWidth = "210mm";
    doc.documentPreferences.pageHeight = "297mm";
    doc.documentPreferences.facingPages = false;

    // Page 1: Cover Page
    var page1 = doc.pages[0];
    buildBazaarFrontPage(doc, page1);

    // Page 2: Inner Page
    var page2 = doc.pages.add();
    buildBazaarInnerPage(doc, page2);

    alert("Bazaar Town Mall Cover Page & Inner Page Created Successfully!");
}

main();
