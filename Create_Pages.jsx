/*
====================================================================
FLYER PAGES CREATOR - SEPARATE DOCUMENTS
Updated: Tag file paths changed from .psd to .png
====================================================================
*/

#target indesign

function main() {
    
    var dialog = createDialog();
    
    if (dialog.show() == 1) {
        var generationMode = dialog.modeOption.selection.index === 0 ? "single" : "multiple";
        var pageNum = 1;
        var isLastPage = false;
        var pageCount = 16;
        
        if (generationMode === "single") {
            pageNum = parseInt(dialog.pageDropdown.selection.text);
            isLastPage = dialog.isLastPageOption.value;
        } else {
            pageCount = parseInt(dialog.pageField.text);
            if (isNaN(pageCount) || pageCount < 1 || pageCount > 100) {
                alert("Please enter a valid page count (1-100)");
                return;
            }
        }
        
        var pageSize = dialog.pageSizeGroup.sizeDropdown.selection.text;
        var addBleeds = generationMode === "single" ? true : dialog.bleedOption.value;
        var addHeadersToInnerPages = dialog.headerOption.value;
        var includeFirstPage = dialog.includeFirstPageOption.value;
        var locationType = dialog.locationOption.selection.text;
        var templateType = dialog.templateOption.selection.text;
        
        createSeparateFlyerDocuments(generationMode, pageNum, isLastPage, pageCount, pageSize, addBleeds, addHeadersToInnerPages, includeFirstPage, locationType, templateType);
        
        
    }
}

function createDialog() {
    var dialog = new Window("dialog", "Create Flyer Pages");
    dialog.orientation = "column";
    dialog.alignChildren = ["fill", "top"];
    dialog.spacing = 15;
    dialog.margins = 20;
    
    var titleGroup = dialog.add("group");
    var title = titleGroup.add("statictext", undefined, "AL MADINA FLYER CREATOR");
    title.graphics.font = ScriptUI.newFont("Arial", "BOLD", 14);
    
    // GENERATION MODE PANEL
    var modePanel = dialog.add("panel", undefined, "Generation Mode");
    modePanel.orientation = "column";
    modePanel.alignChildren = ["left", "top"];
    modePanel.spacing = 10;
    modePanel.margins = 10;
    
    var modeDropdown = modePanel.add("dropdownlist", undefined, ["Single Page Mode", "Multiple Pages"]);
    modeDropdown.selection = 0; // Default to Single Page Mode
    dialog.modeOption = modeDropdown;
    
    var pageCountGroup = modePanel.add("group");
    pageCountGroup.orientation = "row";
    var pageLabel = pageCountGroup.add("statictext", undefined, "Create Exact Page #:");
    dialog.pageLabel = pageLabel;
    
    // Create dropdown for page numbers 1-32
    var pageNumbers = [];
    for (var i = 1; i <= 32; i++) pageNumbers.push(i.toString());
    var pageDropdown = pageCountGroup.add("dropdownlist", undefined, pageNumbers);
    pageDropdown.selection = 0; // Default to 1
    dialog.pageDropdown = pageDropdown;
    
    // Hidden edit text for Multiple Pages mode
    var pageField = pageCountGroup.add("edittext", undefined, "16");
    pageField.characters = 5;
    pageField.visible = false;
    dialog.pageField = pageField;
    
    var isLastPageCheckbox = modePanel.add("checkbox", undefined, "This is the final page (Use last page footer)");
    isLastPageCheckbox.value = false;
    isLastPageCheckbox.visible = true; // Visible in Single Page Mode
    dialog.isLastPageOption = isLastPageCheckbox;
    
    var pageSizeGroup = dialog.add("group");
    pageSizeGroup.orientation = "row";
    pageSizeGroup.add("statictext", undefined, "Page Size:");
    var sizeDropdown = pageSizeGroup.add("dropdownlist", undefined, ["A4 (210mm x 297mm)", "A3 (297mm x 420mm)", "A4+ (230mm x 330mm)"]);
    sizeDropdown.selection = 0;
    dialog.pageSizeGroup = pageSizeGroup;
    dialog.pageSizeGroup.sizeDropdown = sizeDropdown;
    
    var bleedPanel = dialog.add("panel", undefined, "Bleed Options");
    bleedPanel.orientation = "column";
    bleedPanel.alignChildren = ["left", "top"];
    bleedPanel.spacing = 5;
    bleedPanel.margins = 10;
    bleedPanel.visible = false; // Default hidden in Single Page Mode
    
    var bleedCheckbox = bleedPanel.add("checkbox", undefined, "Add bleeds (3mm all sides)");
    bleedCheckbox.value = true;
    dialog.bleedOption = bleedCheckbox;
    dialog.bleedPanel = bleedPanel;
    
    var headerPanel = dialog.add("panel", undefined, "Header Options");
    headerPanel.orientation = "column";
    headerPanel.alignChildren = ["left", "top"];
    headerPanel.spacing = 5;
    headerPanel.margins = 10;
    
    var headerCheckbox = headerPanel.add("checkbox", undefined, "Add header rectangle to pages 2+ (light green)");
    headerCheckbox.value = false;
    dialog.headerOption = headerCheckbox;
    
    var locationPanel = dialog.add("panel", undefined, "Location Selection");
    locationPanel.orientation = "column";
    locationPanel.alignChildren = ["left", "top"];
    locationPanel.spacing = 5;
    locationPanel.margins = 10;
    
    var locationDropdown = locationPanel.add("dropdownlist", undefined, ["Al Quoz Mall", "Mango Market 6"]);
    locationDropdown.selection = 0;
    dialog.locationOption = locationDropdown;
    
    var templatePanel = dialog.add("panel", undefined, "Template Options");
    templatePanel.orientation = "column";
    templatePanel.alignChildren = ["left", "top"];
    templatePanel.spacing = 5;
    templatePanel.margins = 10;
    
    var templateDropdown = templatePanel.add("dropdownlist", undefined, ["None", "Grid Template (A4=18 / A3=24)", "Grid Template (A3=29)"]);
    templateDropdown.selection = 0;
    dialog.templateOption = templateDropdown;
    
    var firstPagePanel = dialog.add("panel", undefined, "First Page Options");
    firstPagePanel.orientation = "column";
    firstPagePanel.alignChildren = ["left", "top"];
    firstPagePanel.spacing = 5;
    firstPagePanel.margins = 10;
    firstPagePanel.visible = false; // Default hidden in Single Page Mode
    
    var includeFirstPageCheckbox = firstPagePanel.add("checkbox", undefined, "Include first page (home page with different footer)");
    includeFirstPageCheckbox.value = true;
    dialog.includeFirstPageOption = includeFirstPageCheckbox;
    dialog.firstPagePanel = firstPagePanel;
    
    modeDropdown.onChange = function () {
        if (modeDropdown.selection.index === 0) { // Single Page Mode
            pageLabel.text = "Create Exact Page #:";
            pageDropdown.visible = true;
            pageField.visible = false;
            isLastPageCheckbox.visible = true;
            firstPagePanel.visible = false;
            bleedPanel.visible = false; // Hide bleed options in Single Page Mode
        } else { // Multiple Pages
            pageLabel.text = "Number of Pages:";
            pageDropdown.visible = false;
            pageField.visible = true;
            isLastPageCheckbox.visible = false;
            firstPagePanel.visible = true;
            bleedPanel.visible = true; // Show bleed options in Multiple Pages Mode
        }
    }
    var buttonGroup = dialog.add("group");
    buttonGroup.add("button", undefined, "Cancel", {name: "cancel"});
    buttonGroup.add("button", undefined, "Create Pages", {name: "ok"});
    
    return dialog;
}

function createSeparateFlyerDocuments(generationMode, pageNum, isLastPage, pageCount, pageSizeText, addBleeds, addHeadersToInnerPages, includeFirstPage, locationType, templateType) {
    
    app.scriptPreferences.measurementUnit = MeasurementUnits.MILLIMETERS;
    
    var pageWidth, pageHeight, marginSize;
    var firstPageHeaderWidth, firstPageHeaderHeight;
    var innerPageHeaderWidth, innerPageHeaderHeight;
    var firstPageFooterWidth, firstPageFooterHeight;
    var otherPageFooterWidth, otherPageFooterHeight;
    var offerTextX, offerTextY, offerTextSize;
    var tagRightOffset;
    var logoX, logoY, logoSize;
    var firstPageTopAssetWidth, firstPageTopAssetHeight;
    var firstPageYellowWidth, firstPageYellowHeight;
    var firstPageFooterAssetWidth, firstPageFooterAssetHeight;
    var firstPageProductTop;
    
    if (pageSizeText.indexOf("A4 (210mm") === 0) {
        pageWidth = 210;
        pageHeight = 297;
        marginSize = 7;
        firstPageHeaderWidth = 196;
        firstPageHeaderHeight = 65.025;
        firstPageTopAssetWidth = 196; firstPageTopAssetHeight = 27.871;
        firstPageYellowWidth = 196; firstPageYellowHeight = 48.029;
        firstPageFooterAssetWidth = 196; firstPageFooterAssetHeight = 34.584;
        innerPageHeaderWidth = 196;
        innerPageHeaderHeight = 22.762;
        firstPageFooterWidth = 196;
        firstPageFooterHeight = 35.277;
        otherPageFooterWidth = 196;
        otherPageFooterHeight = 22.762;
        offerTextX = 14.43;
        offerTextY = 270.751;
        offerTextSize = 12;
        tagRightOffset = 10;
        logoX = 174.625;
        logoY = 35.372;
        logoSize = 40;
        
    } else if (pageSizeText.indexOf("A3") === 0) {
        pageWidth = 297;
        pageHeight = 420;
        marginSize = 7;
        firstPageHeaderWidth = 283;
        firstPageHeaderHeight = 92.753;
        firstPageTopAssetWidth = 283; firstPageTopAssetHeight = 40.243;
        firstPageYellowWidth = 283; firstPageYellowHeight = 69.348;
        firstPageFooterAssetWidth = 283; firstPageFooterAssetHeight = 49.935;
        innerPageHeaderWidth = 283;
        innerPageHeaderHeight = 33.532;
        firstPageFooterWidth = 283;
        firstPageFooterHeight = 50.915;
        otherPageFooterWidth = 283;
        otherPageFooterHeight = 33.532;
        offerTextX = 18.6;
        offerTextY = 383.7;
        offerTextSize = 16;
        tagRightOffset = 40;
        logoX = 254.3;
        logoY = 42.7;
        logoSize = 55;
        
    } else {
        pageWidth = 230;
        pageHeight = 330;
        marginSize = 7;
        firstPageHeaderWidth = 216;
        firstPageHeaderHeight = 72.166;
        firstPageTopAssetWidth = 216; firstPageTopAssetHeight = 30.716;
        firstPageYellowWidth = 216; firstPageYellowHeight = 52.93;
        firstPageFooterAssetWidth = 216; firstPageFooterAssetHeight = 38.113;
        innerPageHeaderWidth = 216;
        innerPageHeaderHeight = 25.775;
        firstPageFooterWidth = 216;
        firstPageFooterHeight = 39.277;
        otherPageFooterWidth = 216;
        otherPageFooterHeight = 25.775;
        offerTextX = 14.8;
        offerTextY = 301.4;
        offerTextSize = 12.5;
        tagRightOffset = 10;
        logoX = 194.832;
        logoY = 34.272;
        logoSize = 40;
    }
    firstPageHeaderHeight = firstPageTopAssetHeight + firstPageYellowHeight;
    firstPageFooterHeight = firstPageFooterAssetHeight;
    firstPageProductTop = marginSize + firstPageHeaderHeight + 1;
    
    // Set footer paths based on location selection
    var frontPageFile, innerPageFolder, firstPageTopFile, firstPageFooterFile;
    
    if (locationType === "Mango Market 6") {
        frontPageFile = "E:\\PERSONAL TEMP\\ELEMENTS\\Mango Market 6 Footer\\cover footer-01.jpeg";
        innerPageFolder = "E:\\PERSONAL TEMP\\ELEMENTS\\Mango Market 6 Footer\\Inner Footer\\";
        firstPageTopFile = "E:\\PERSONAL TEMP\\ELEMENTS\\Mango Market 6 Footer\\Inner Footer\\Inner Footer 1.ai";
        firstPageFooterFile = "E:\\PERSONAL TEMP\\ELEMENTS\\Mango Market 6 Footer\\Inner Footer\\Inner Footer 2.ai";
    } else {
        // Default: Al Quoz Mall
        frontPageFile = "E:\\PERSONAL TEMP\\ELEMENTS\\Al Quoz Footers\\Front Page Footer-01.png";
        innerPageFolder = "E:\\PERSONAL TEMP\\ELEMENTS\\Al Quoz Footers\\Inner Page\\";
        firstPageTopFile = "E:\\PERSONAL TEMP\\ELEMENTS\\Al Quoz Footers\\Inner Page\\Front page footer 1.ai";
        firstPageFooterFile = "E:\\PERSONAL TEMP\\ELEMENTS\\Al Quoz Footers\\Inner Page\\Front page footer.ai";
    }
    
    // UPDATED: Changed .psd files to .png, and Wow0.psd to Wow.png
    var tagFiles = [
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
    ];
    
    // Determine start page and document naming offset
    var startPage, endPage, docNameOffset;
    if (generationMode === "single") {
        startPage = pageNum;
        endPage = pageNum;
        docNameOffset = 0; // page number is exact
    } else {
        startPage = includeFirstPage ? 1 : 2;
        docNameOffset = includeFirstPage ? 0 : 1; // If skipping first page, doc names start from 1
        endPage = startPage + pageCount - 1;
    }
    
    for (var i = startPage; i <= endPage; i++) {
        
        var docPreset = app.documentPresets.add();
        docPreset.pageWidth = pageWidth;
        docPreset.pageHeight = pageHeight;
        docPreset.facingPages = false;
        docPreset.pageOrientation = PageOrientation.PORTRAIT;
        docPreset.top = marginSize;
        docPreset.bottom = marginSize;
        docPreset.left = marginSize;
        docPreset.right = marginSize;
        
        var doc = app.documents.add(true, docPreset);
        docPreset.remove();
        
        var docNameNumber = (generationMode === "single") ? pageNum : (i - docNameOffset);
        doc.name = "Page-" + docNameNumber;
        
        doc.viewPreferences.horizontalMeasurementUnits = MeasurementUnits.MILLIMETERS;
        doc.viewPreferences.verticalMeasurementUnits = MeasurementUnits.MILLIMETERS;
        
        doc.documentPreferences.documentBleedUniformSize = false;
        if (addBleeds) {
            var leftBleed = (i % 2 !== 0) ? 0 : 3;
            var rightBleed = (i % 2 === 0) ? 0 : 3;
            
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
        
        if (i === 1) {
            // First page (home page) with different footer
            var footerRect = decorateFirstPageTopYellowFooter(doc, marginSize, firstPageTopAssetWidth, firstPageTopAssetHeight, firstPageYellowWidth, firstPageYellowHeight, firstPageFooterAssetWidth, firstPageFooterAssetHeight, firstPageTopFile, firstPageFooterFile);
            addFirstPageOfferText(doc, footerRect.geometricBounds, offerTextSize);
        } else {
            // Inner pages
            if (addHeadersToInnerPages) {
                addHeaderRectangle(doc, innerPageHeaderWidth, innerPageHeaderHeight, marginSize);
            }
            
            var isLast = false;
            if (generationMode === "single") {
                isLast = isLastPage;
            } else {
                isLast = (i === endPage);
            }
            
            var footerFile;
            if (locationType === "Mango Market 6") {
                if (i % 2 === 0) {
                    footerFile = innerPageFolder + "Footer-02.jpg";
                } else {
                    footerFile = innerPageFolder + "Inner Footers-04.jpeg";
                }
            } else {
                if (i % 2 === 0) {
                    footerFile = innerPageFolder + "Footer-01.jpg";
                } else {
                    footerFile = innerPageFolder + "Page-4.png";
                }
            }
            addFooterRectangle(doc, otherPageFooterWidth, otherPageFooterHeight, marginSize, footerFile);
            
            if (templateType.indexOf("Grid") !== -1) {
                if (pageSizeText.indexOf("A4 (210mm") === 0) {
                    add18ProductsGrid(doc, innerPageHeaderHeight, otherPageFooterHeight, marginSize, addHeadersToInnerPages);
                } else if (pageSizeText.indexOf("A3") === 0) {
                    var is29 = (templateType.indexOf("29") !== -1);
                    addProductsGridA3(doc, innerPageHeaderHeight, otherPageFooterHeight, marginSize, addHeadersToInnerPages, is29);
                }
            }
        }

        if (i === 1 && templateType.indexOf("Grid") !== -1) {
            if (pageSizeText.indexOf("A4 (210mm") === 0) {
                add18ProductsGrid(doc, 0, firstPageFooterHeight, marginSize, false, firstPageProductTop);
            } else if (pageSizeText.indexOf("A3") === 0) {
                var firstIs29 = (templateType.indexOf("29") !== -1);
                addProductsGridA3(doc, 0, firstPageFooterHeight, marginSize, false, firstIs29, firstPageProductTop);
            }
        }
        
        addPriceTags(doc, tagFiles, tagRightOffset);
    }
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
    } catch (e) {
        var fallback = doc.colors.add();
        fallback.name = name;
        fallback.model = ColorModel.PROCESS;
        fallback.space = ColorSpace.RGB;
        fallback.colorValue = rgb;
        return fallback;
    }
}

function addCenteredPlacedRectangle(doc, rectWidth, rectHeight, top, marginSize, imageFile) {
    var page = doc.pages[0];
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
        } catch (e) {}
    }
    return rect;
}

function decorateFirstPageTopYellowFooter(doc, marginSize, topW, topH, yellowW, yellowH, footerW, footerH, topFile, footerFile) {
    var page = doc.pages[0];
    var bounds = page.bounds;
    addCenteredPlacedRectangle(doc, topW, topH, marginSize, marginSize, topFile);

    var yellowTop = marginSize + topH;
    var yellowColor = getOrCreateRgbColor(doc, "First Page Yellow", [255, 221, 0]);
    var marginLeft = bounds[1] + marginSize;
    var marginRight = bounds[3] - marginSize;
    var centerX = (marginLeft + marginRight) / 2;
    var yellowLeft = centerX - (yellowW / 2);
    page.rectangles.add({
        geometricBounds: [bounds[0] + yellowTop, yellowLeft, bounds[0] + yellowTop + yellowH, yellowLeft + yellowW],
        strokeWeight: 0,
        fillColor: yellowColor
    });

    return addCenteredPlacedRectangle(doc, footerW, footerH, bounds[2] - bounds[0] - marginSize - footerH, marginSize, footerFile);
}

function addFirstPageOfferText(doc, footerBounds, fontSize) {
    var page = doc.pages[0];
    var textTop = footerBounds[0] + 0.96;
    var textLeft = footerBounds[1] + 8;
    var textFrame = page.textFrames.add({
        geometricBounds: [textTop, textLeft, textTop + 8, footerBounds[3] - 2],
        contents: "Offer Valid from : Xxxx xxst to  xxnd Only.",
        fillColor: "None",
        strokeWeight: 0
    });
    try {
        var allText = textFrame.texts[0];
        try { allText.appliedFont = app.fonts.item("D-DIN Exp\tDINExp-Bold"); } catch (fontErr1) {
            try { allText.appliedFont = app.fonts.item("D-DIN Exp"); allText.fontStyle = "DINExp-Bold"; } catch (fontErr2) { }
        }
        allText.pointSize = fontSize + " pt";
        allText.leading = fontSize + " pt";
        allText.fillColor = doc.swatches.item("Black");
        textFrame.fit(FitOptions.FRAME_TO_CONTENT);
        textFrame.strokeWeight = 0;
        textFrame.fillColor = doc.swatches.item("None");
    } catch (e) {}
}

function addOfferText(doc, xPos, yPos, fontSize) {
    
    var page = doc.pages[0];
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
    
    textFrame.contents = "Offer valid from: 2026 Xxxxx xxth to xxth only.";
    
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

function addPriceTags(doc, tagFiles, tagRightOffset) {
    
    var page = doc.pages[0];
    var bounds = page.bounds;
    var pageTop = bounds[0];
    var pageRight = bounds[3];
    var pageHeight = bounds[2] - bounds[0];
    
    var tagSize = 17;
    var spacing = 2;
    var rightOffset = (tagRightOffset !== undefined) ? tagRightOffset : 10;
    
    var totalHeight = (tagSize * 9) + (spacing * 8);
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
        
        var tagFile = new File(tagFiles[i]);
        
        if (tagFile.exists) {
            try {
                tagRect.place(tagFile);
                app.select(tagRect);
                app.menuActions.itemByName("Fit Content Proportionally").invoke();
                app.menuActions.itemByName("Fit Frame to Content").invoke();
                app.select(null);
            } catch (e) {}
        }
    }
}

function addHeaderRectangle(doc, rectWidth, rectHeight, marginSize) {
    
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
    
    var page = doc.pages[0];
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
}

function addFooterRectangle(doc, rectWidth, rectHeight, marginSize, imageFile) {
    
    var page = doc.pages[0];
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
            app.select(rect);
            app.menuActions.itemByName("Fill Frame Proportionally").invoke();
            app.select(null);
        } catch (e) {}
    }
}

function addLogoToFirstPage(doc, xPos, yPos, size, imagePath) {
    var page = doc.pages[0];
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
            app.select(rect);
            app.menuActions.itemByName("Fit Content to Frame").invoke();
            app.select(null);
        } catch (e) {}
    }
}

function add18ProductsGrid(doc, headerHeight, footerHeight, marginSize, hasHeader, topOverride) {
    var page = doc.pages[0];
    var bounds = page.bounds;
    var pageTop = bounds[0];
    var pageLeft = bounds[1];
    var pageBottom = bounds[2];
    var pageRight = bounds[3];
    
    var marginTop = pageTop + (topOverride !== undefined ? topOverride : marginSize);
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
            
            var rect = page.rectangles.add();
            rect.geometricBounds = [currentY, currentX, currentY + actualHeight, currentX + currentWidth];
            rect.strokeWeight = 0;
            rect.fillColor = gridColor;
            
            currentX += currentWidth + gutter;
        }
        currentY += currentHeight + gutter;
    }
}

function addProductsGridA3(doc, headerHeight, footerHeight, marginSize, hasHeader, is29Products, topOverride) {
    var page = doc.pages[0];
    var bounds = page.bounds;
    var pageTop = bounds[0];
    var pageLeft = bounds[1];
    var pageBottom = bounds[2];
    var pageRight = bounds[3];
    
    var marginTop = pageTop + (topOverride !== undefined ? topOverride : marginSize);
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
            
            var rect = page.rectangles.add();
            rect.geometricBounds = [currentY, currentX, currentY + actualHeight, currentX + currentWidth];
            rect.strokeWeight = 0;
            rect.fillColor = gridColor;
            
            currentX += currentWidth + gutter;
        }
        currentY += currentHeight + gutter;
    }
}

main();
