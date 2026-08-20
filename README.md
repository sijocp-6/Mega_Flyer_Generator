# Supermarket Promotional Flyer Generator (ExtendScript for Adobe InDesign)

A powerful, full-featured **Adobe InDesign ExtendScript (JSX)** designed for automated creation, layout, and styling of supermarket promotional flyers, product catalogs, price tags, and multi-page marketing collateral.

---

## 🌟 Key Features

- **Automated Product Grid Layouts**: Dynamically calculates row, column, gutter, margin, and card dimensions for A3, A4, and custom page formats.
- **Dynamic Price Tag System**:
  - Highlights offer price vs. original cutting price with dual integer/decimal formatting.
  - Custom font scaling using **Poppins SemiBold** for price numbers and **Calibri Regular** for item descriptions.
  - Automatic currency symbol positioning and gap calculations.
- **Color Palette & Theme Support**: 30+ curated CMYK/RGB background color themes (Warm Cream, Soft Ivory, Mint Mist, Rose Mist, etc.).
- **Asset & Tag Management**: Direct integration with product badges, promotional stickers ("KILLER PRICE", "BEST PRICE", "HOT DEAL"), brand logos, and footer snippets.
- **Photoshop Trim & Image Caching**: Automatic aspect ratio caching and optional Photoshop trim integration for product photos.

---

## 📁 Repository Structure

```
.
├── Mega_Flyer_Generator.jsx       # Main Supermarket Flyer Generator Script (v5.3)
├── Create_Pages.jsx               # Utility to initialize multi-page document structures
├── Export_Open_Documents_To_PDF.jsx # Batch exporter for open InDesign documents
├── Fit Frame to Content.jsx       # Content fitting helper script
├── Garments.jsx                   # Apparel catalog flyer generator script
├── Rectangle Creation.jsx         # Helper script for layout grid rectangles
├── Ungroup.jsx                    # Selection ungrouping helper
├── A3.jsx / A4.jsx                # Page dimension preset scripts
├── .qoder/repowiki/               # Detailed documentation guides & technical reference
└── README.md                      # Repository Overview
```

---

## 📋 Requirements & Prerequisites

1. **Adobe InDesign** (CC 2018 or newer / Version 18.0+)
2. **Supported Fonts**:
   - `Poppins` (Style: `SemiBold`)
   - `Calibri` (Style: `Regular`)
3. **ExtendScript Toolkit / Scripts Panel**

---

## 🚀 Getting Started

1. **Download / Clone the Repository**:
   ```bash
   git clone https://github.com/sijocp-6/Mega_Flyer_Generator.git
   ```

2. **Install in Adobe InDesign**:
   - Open **Adobe InDesign**.
   - Navigate to `Window` > `Utilities` > `Scripts` to open the **Scripts Panel**.
   - Right-click the `User` folder in the Scripts panel and select **Reveal in Explorer** (Windows) or **Reveal in Finder** (macOS).
   - Copy `Mega_Flyer_Generator.jsx` (and accompanying scripts) into the `Scripts Panel` folder.

3. **Running the Script**:
   - Double-click `Mega_Flyer_Generator.jsx` in the InDesign Scripts Panel.
   - Follow the interactive dialog prompts to select your dataset, page dimensions, background themes, and branding assets.

---

## 📄 License

This repository is maintained for internal promotional layout automation.
