#target "InDesign"
var doc = app.activeDocument;
var page = doc.pages[0];

var rect = page.rectangles.add();
rect.geometricBounds = [10, 10, 50, 50];
rect.fillColor = doc.swatches.item("Paper");

var gf = rect.transparencySettings.gradientFeatherSettings;
gf.applied = true;
gf.type = GradientType.LINEAR;
gf.angle = 180;

var stops = gf.opacityGradientStops;
stops.item(0).location = 0;
stops.item(0).opacity = 100;
stops.item(1).location = 100;
stops.item(1).opacity = 0;

// Set midpoint
stops.item(0).midpoint = 75;

// Check what value it actually saved
alert("Midpoint is: " + stops.item(0).midpoint);