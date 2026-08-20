# Getting Started Guide

<cite>
**Referenced Files in This Document**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Diagnos.jsx](file://Diagnos.jsx)
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)
- [Ungroup.jsx](file://Ungroup.jsx)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)
10. [Appendices](#appendices)

## Introduction
This guide helps you install, configure, and run Adobe InDesign automation scripts from the Scripts Panel. It covers prerequisites, installation steps, script execution via the File → Scripts menu, system requirements, supported InDesign versions, and file path configuration for external assets. It also includes step-by-step tutorials for first-time users, troubleshooting tips, and safety recommendations.

## Project Structure
The Scripts Panel folder contains several ready-to-use scripts. Each script targets InDesign and uses ExtendScript to automate tasks such as creating flyer pages, fitting frames to content, setting bleeds, creating rectangles, diagnosing font sizes, and ungrouping objects.

```mermaid
graph TB
subgraph "Scripts Panel Folder"
CFPP["Create_Flyer_Pages.jsx"]
DIAG["Diagnos.jsx"]
FIT["Fit Frame to Content.jsx"]
RECT["Rectangle Creation.jsx"]
BLEED["Set_Bleed_Shortcut.jsx"]
UNG["Ungroup.jsx"]
end
```

**Diagram sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Diagnos.jsx](file://Diagnos.jsx)
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)
- [Ungroup.jsx](file://Ungroup.jsx)

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Diagnos.jsx](file://Diagnos.jsx)
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)
- [Ungroup.jsx](file://Ungroup.jsx)

## Core Components
- Create_Flyer_Pages.jsx: Creates multiple separate documents with predefined page sizes, optional bleeds, headers, footers, and price tags. Requires external PNG assets configured in the script.
- Diagnos.jsx: Creates a test page to verify font size application and measurement units.
- Fit Frame to Content.jsx: Automatically fits image frames proportionally and to content across all pages.
- Rectangle Creation.jsx: Generates a grid of rectangles with a 4:5 ratio inside page margins, grouped for convenience.
- Set_Bleed_Shortcut.jsx: Provides a dialog to quickly set or change bleed values across documents.
- Ungroup.jsx: Ungroups all top-level groups on all pages of the active document.

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Diagnos.jsx](file://Diagnos.jsx)
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)
- [Ungroup.jsx](file://Ungroup.jsx)

## Architecture Overview
ExtendScript-based scripts communicate with InDesign through the InDesign JavaScript API. Scripts target InDesign, create dialogs for user input, and manipulate documents, pages, frames, colors, and preferences.

```mermaid
graph TB
ID["Adobe InDesign"]
ES["ExtendScript Engine"]
SCRIPTS["Scripts Panel Scripts"]
UI["ScriptUI Dialogs"]
DOC["Active Document"]
PREF["Document Preferences"]
SCRIPTS --> ES
ES --> ID
SCRIPTS --> UI
SCRIPTS --> DOC
SCRIPTS --> PREF
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

## Detailed Component Analysis

### Create_Flyer_Pages.jsx
Purpose: Automates creation of multiple separate flyer documents with configurable page counts, sizes, optional bleeds, headers, and footer images. Places price tags from external PNG assets.

Key behaviors:
- Validates page count input and limits.
- Presents a dialog with page count, page size, bleed option, and header option.
- Uses document presets to define page dimensions and margins.
- Adds headers, footers, offer text, and price tags.
- Configures measurement units and bleed preferences.
- Uses external PNG assets for footers and tags.

```mermaid
sequenceDiagram
participant User as "User"
participant Script as "Create_Flyer_Pages.jsx"
participant UI as "ScriptUI Dialog"
participant ID as "InDesign"
participant FS as "File System"
User->>Script : Run script
Script->>UI : Show dialog
User->>UI : Configure options
UI-->>Script : Return selections
Script->>ID : Create document presets
Script->>ID : Add documents
Script->>FS : Load footer PNGs and tags
Script->>ID : Place images and text
Script-->>User : Show completion message
```

**Diagram sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)

### Diagnos.jsx
Purpose: Creates a test page to diagnose font size application and measurement unit handling.

Key behaviors:
- Sets measurement units to millimeters.
- Creates a text frame with explicit bounds.
- Applies a font and point size.
- Fits content and reports the actual point size applied.

```mermaid
flowchart TD
Start(["Run Diagnos.jsx"]) --> Setup["Set measurement units to mm"]
Setup --> CreateDoc["Create test document"]
CreateDoc --> AddText["Add text frame with bounds"]
AddText --> ApplyFont["Apply font and point size"]
ApplyFont --> FitContent["Fit frame to content"]
FitContent --> Report["Report requested vs actual point size"]
Report --> End(["End"])
```

**Diagram sources**
- [Diagnos.jsx](file://Diagnos.jsx)

**Section sources**
- [Diagnos.jsx](file://Diagnos.jsx)

### Fit Frame to Content.jsx
Purpose: Automatically fits image-containing frames proportionally and to content across all pages.

Key behaviors:
- Checks for an open document.
- Iterates through all pages and items.
- Identifies rectangles containing images.
- Fits frames proportionally and to content.

```mermaid
sequenceDiagram
participant User as "User"
participant Script as "Fit Frame to Content.jsx"
participant ID as "InDesign"
User->>Script : Run script
Script->>ID : Access active document
Script->>ID : Iterate pages and items
Script->>ID : Fit frames with images
Script-->>User : Show count of fitted frames
```

**Diagram sources**
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)

**Section sources**
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)

### Rectangle Creation.jsx
Purpose: Creates a grid of rectangles with a 4:5 width-to-height ratio inside page margins, grouped for convenience.

Key behaviors:
- Prompts for the number of products.
- Computes rows and columns to fill margins.
- Enforces a 4:5 ratio while filling margins.
- Groups rectangles into a single group named “ProductGrid”.

```mermaid
flowchart TD
Start(["Run Rectangle Creation.jsx"]) --> Prompt["Prompt for number of products"]
Prompt --> Compute["Compute rows, columns, gaps"]
Compute --> Draw["Draw rectangles with 4:5 ratio"]
Draw --> Group["Group rectangles as 'ProductGrid'"]
Group --> Alert["Show completion summary"]
Alert --> End(["End"])
```

**Diagram sources**
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)

**Section sources**
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)

### Set_Bleed_Shortcut.jsx
Purpose: Provides a dialog to quickly set or change bleed values across documents.

Key behaviors:
- Shows current bleed value.
- Offers quick presets (3mm, 5mm, No Bleed).
- Allows custom bleed input with validation.
- Can apply to all open documents.

```mermaid
sequenceDiagram
participant User as "User"
participant Script as "Set_Bleed_Shortcut.jsx"
participant UI as "ScriptUI Dialog"
participant ID as "InDesign"
User->>Script : Run script
Script->>UI : Show dialog with presets and custom input
User->>UI : Choose preset or enter custom value
UI-->>Script : Confirm action
Script->>ID : Apply bleed to selected documents
Script-->>User : Show status message
```

**Diagram sources**
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)

**Section sources**
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)

### Ungroup.jsx
Purpose: Ungroups all top-level groups on all pages of the active document.

Key behaviors:
- Checks for an open document.
- Iterates pages and groups in reverse order to safely ungroup.
- Counts and reports ungrouped groups.

```mermaid
sequenceDiagram
participant User as "User"
participant Script as "Ungroup.jsx"
participant ID as "InDesign"
User->>Script : Run script
Script->>ID : Access active document
Script->>ID : Iterate pages and groups
Script->>ID : Ungroup top-level groups
Script-->>User : Show count of ungrouped groups
```

**Diagram sources**
- [Ungroup.jsx](file://Ungroup.jsx)

**Section sources**
- [Ungroup.jsx](file://Ungroup.jsx)

## Dependency Analysis
- All scripts target InDesign via ExtendScript and use the InDesign JavaScript API.
- Create_Flyer_Pages.jsx depends on external PNG assets for footers and tags. Paths are embedded in the script and must be valid on the target machine.
- Diagnos.jsx creates a temporary test document to validate font and measurement settings.
- Fit Frame to Content.jsx and Ungroup.jsx operate on the active document’s items and groups.
- Rectangle Creation.jsx computes layout mathematically and draws shapes.
- Set_Bleed_Shortcut.jsx updates document preferences and refreshes the view.

```mermaid
graph TB
CFPP["Create_Flyer_Pages.jsx"]
DIAG["Diagnos.jsx"]
FIT["Fit Frame to Content.jsx"]
RECT["Rectangle Creation.jsx"]
BLEED["Set_Bleed_Shortcut.jsx"]
UNG["Ungroup.jsx"]
EXT["External PNG Assets"]
CFPP --> EXT
```

**Diagram sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Diagnos.jsx](file://Diagnos.jsx)
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)
- [Ungroup.jsx](file://Ungroup.jsx)

## Performance Considerations
- Batch operations (e.g., creating many documents or fitting many frames) can take time. Consider running during off-peak hours.
- Large external assets can slow placement. Optimize asset sizes and formats where possible.
- Prefer applying changes to all open documents selectively to avoid unnecessary work.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common setup and runtime issues:

- Permission problems
  - Symptom: Cannot place images or write to folders.
  - Resolution: Ensure the Scripts Panel folder and asset locations are accessible. Run InDesign as an administrator if necessary. Verify that the external asset paths in Create_Flyer_Pages.jsx are reachable from the machine running the script.

- Missing dependencies
  - Symptom: Fonts not applied or incorrect sizes.
  - Resolution: Use Diagnos.jsx to verify font size application and measurement units. Ensure fonts are installed on the system.

- Asset path errors
  - Symptom: Price tags or footers not placed.
  - Resolution: Update the embedded asset paths in Create_Flyer_Pages.jsx to match your local drive structure. Confirm file extensions (.png) and filenames.

- No document open
  - Symptom: Scripts fail with “No document open”.
  - Resolution: Open a document before running scripts that require an active document (e.g., Fit Frame to Content.jsx, Ungroup.jsx, Set_Bleed_Shortcut.jsx).

- Validation failures
  - Symptom: Dialogs reject inputs (e.g., invalid page count).
  - Resolution: Follow the prompts and enter valid numeric values within the allowed ranges.

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Diagnos.jsx](file://Diagnos.jsx)
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)
- [Ungroup.jsx](file://Ungroup.jsx)

## Conclusion
These scripts streamline repetitive InDesign tasks. By installing them in the Scripts Panel, configuring external assets, and following the step-by-step tutorials below, you can automate flyer creation, fit frames, set bleeds, and manage groups efficiently. Always back up your work before running batch operations and verify measurements and fonts using the diagnostic script.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Installation and Execution Workflow
- Prerequisites
  - Adobe InDesign installed with ExtendScript support.
  - Windows file system access to the Scripts Panel folder.

- Installation steps
  - Copy the desired script files into the Scripts Panel folder:
    - Windows: C:\Users\<username>\AppData\Roaming\Adobe\InDesign\Version <version>\en_US\Scripts\Scripts Panel
  - Restart InDesign to refresh the Scripts Panel.

- Running scripts
  - Open an InDesign document.
  - Navigate to File → Scripts and select the desired script.
  - Follow the script’s dialog prompts and confirm actions.

- System requirements
  - Adobe InDesign with ExtendScript support.
  - Windows operating system.
  - Sufficient disk space for external assets.

- Supported InDesign versions
  - Scripts target InDesign via ExtendScript and are compatible with recent InDesign versions. Ensure your InDesign version supports the API features used by the scripts.

- File path configuration for external assets
  - Update asset paths in Create_Flyer_Pages.jsx to match your local drive structure.
  - Ensure PNG files exist at the specified locations and are readable by InDesign.

- Step-by-step tutorials
  - First-time user tutorial
    - Select a script from File → Scripts.
    - Review the dialog options and adjust parameters as needed.
    - Confirm to execute the script.
    - Review the output and next steps shown by the script.
  - Example: Create_Flyer_Pages.jsx
    - Choose page count, page size, and options for bleeds and headers.
    - Confirm creation; the script will generate multiple documents and show next steps.
  - Example: Fit Frame to Content.jsx
    - Ensure an open document with image frames.
    - Run the script; it will fit frames and report the count.
  - Example: Set_Bleed_Shortcut.jsx
    - Choose a preset or enter a custom bleed value.
    - Optionally apply to all open documents.
  - Example: Rectangle Creation.jsx
    - Enter the number of products.
    - The script creates a grid and groups the rectangles.
  - Example: Ungroup.jsx
    - Run to ungroup all top-level groups on all pages.
  - Example: Diagnos.jsx
    - Run to verify font size application and measurement units.

- Safety considerations and backups
  - Back up your InDesign document(s) before running batch operations.
  - Test scripts on a copy of your document first.
  - Use Diagnos.jsx to verify measurements and fonts before automating.

[No sources needed since this section provides general guidance]