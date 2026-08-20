# Script Catalog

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

## Introduction
This document catalogs six automation scripts in the Scripts Panel project designed to streamline repetitive tasks in Adobe InDesign. Each script targets a specific workflow: flyer page creation with configurable page counts and sizes, quick bleed setting with batch support, grid-based rectangle layout generation, batch image frame optimization, batch ungrouping, and font size verification. Practical examples, parameter explanations, and integration workflows are provided to help users adopt these scripts efficiently.

## Project Structure
The Scripts Panel folder contains six standalone JavaScript (.jsx) files, each implementing a distinct automation routine. They share common patterns:
- Targeting the InDesign scripting environment
- Using ScriptUI dialogs for interactive parameter input
- Performing batch operations across pages or documents
- Leveraging InDesign’s measurement units and preferences

```mermaid
graph TB
subgraph "Scripts Panel"
CFPP["Create_Flyer_Pages.jsx"]
SB["Set_Bleed_Shortcut.jsx"]
RC["Rectangle Creation.jsx"]
FFC["Fit Frame to Content.jsx"]
UN["Ungroup.jsx"]
DIAG["Diagnos.jsx"]
end
```

**Diagram sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)
- [Ungroup.jsx](file://Ungroup.jsx)
- [Diagnos.jsx](file://Diagnos.jsx)

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)
- [Ungroup.jsx](file://Ungroup.jsx)
- [Diagnos.jsx](file://Diagnos.jsx)

## Core Components
- Create_Flyer_Pages.jsx: Generates multiple separate InDesign documents with predefined page sizes, optional bleeds, and header/footer elements. It supports A4, A3, and A4+ sizes, configurable page counts, and optional header rectangles on inner pages.
- Set_Bleed_Shortcut.jsx: Provides a quick interface to set uniform bleed across all sides of a document or across all open documents, with presets and custom values.
- Rectangle Creation.jsx: Creates a grid of rectangles sized to maintain a 4:5 proportion while filling page margins, optimizing column distribution and grouping results.
- Fit Frame to Content.jsx: Automatically fits all image-containing frames proportionally and then fits the frames to content across all pages.
- Ungroup.jsx: Ungroups all top-level groups on all pages of the active document, iterating backward to safely handle dynamic collections.
- Diagnos.jsx: Validates applied font sizes by creating a test page and reporting the actual size applied, useful for unit and font consistency checks.

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)
- [Ungroup.jsx](file://Ungroup.jsx)
- [Diagnos.jsx](file://Diagnos.jsx)

## Architecture Overview
Each script follows a consistent lifecycle:
- Initialization: Sets measurement units and validates document availability
- Parameter collection: Uses ScriptUI dialogs or prompts for user input
- Execution: Performs targeted operations on pages or documents
- Reporting: Alerts users with counts or summaries

```mermaid
sequenceDiagram
participant User as "User"
participant Script as "Script Runtime"
participant ID as "InDesign Engine"
User->>Script : Run script
Script->>Script : Initialize preferences/measurement units
Script->>User : Present dialog/prompt
User-->>Script : Provide parameters
Script->>ID : Create/modify documents/pages/items
ID-->>Script : Operation results
Script-->>User : Summary/alert
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

## Detailed Component Analysis

### Create_Flyer_Pages.jsx
Purpose:
- Automates creation of multiple separate InDesign documents tailored for flyer production. It configures page sizes, margins, optional bleeds, and adds standardized header/footer elements. It also places promotional price tags and applies proportional fit and frame-to-content adjustments.

Key parameters and behaviors:
- Page count: Integer between 1 and 100, validated before generation.
- Page size: Dropdown selection among A4, A3, and A4+ with fixed millimeter dimensions and margins.
- Bleed option: Boolean toggle to set 3mm bleed on all sides or disable.
- Header option: Boolean toggle to add a header rectangle to inner pages (light green).
- Image assets: Hardcoded paths for front page footer, inner page footers, and promotional tags; images are placed and proportionally fitted.

Integration workflow:
- Open the script to present a dialog with page count, page size, bleed, and header options.
- On confirmation, the script creates documents with the selected parameters, applies bleeds, and inserts headers/footers.
- Price tags are placed along the right margin with proportional fit and frame-to-content fit applied.
- Next steps prompt includes manual bleed adjustment if needed and hiding frame edges.

Practical examples:
- Generate 16 A4 flyers with 3mm bleeds and headers on inner pages.
- Produce A3 flyers with custom page count and no headers, focusing on bleed-only setup.

```mermaid
flowchart TD
Start(["Open Create_Flyer_Pages.jsx"]) --> Dialog["Show dialog<br/>- Page count<br/>- Page size<br/>- Bleed option<br/>- Header option"]
Dialog --> Confirm{"User confirms?"}
Confirm --> |No| End(["Exit"])
Confirm --> |Yes| Validate["Validate page count (1-100)"]
Validate --> Valid{"Valid?"}
Valid --> |No| Alert["Alert invalid count"] --> End
Valid --> |Yes| CreateDocs["Create N documents with selected size/margins"]
CreateDocs --> Bleed{"Bleed enabled?"}
Bleed --> |Yes| SetBleed["Set 3mm bleed on all sides"]
Bleed --> |No| NoBleed["Set 0 bleed on all sides"]
SetBleed --> FirstPage["Add header/footer on first page"]
NoBleed --> FirstPage
FirstPage --> InnerPages["Add header/footer on inner pages (optional)"]
InnerPages --> Tags["Place and fit promotional tags"]
Tags --> Summary["Show next steps alert"]
Summary --> End
```

**Diagram sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)

### Set_Bleed_Shortcut.jsx
Purpose:
- Provides a quick and consistent way to set document bleed across all sides, with presets (3mm, 5mm, No Bleed), a custom value input, and an option to apply to all open documents.

Key parameters and behaviors:
- Preset buttons: Apply 3mm, 5mm, or 0mm bleed instantly.
- Custom value: Numeric input with validation (0–50mm).
- Batch application: Checkbox to apply bleed to all open documents.
- Immediate feedback: Status message updates with success count and refreshes the view to show bleed guides.

Integration workflow:
- Run the script to open the dialog.
- Choose a preset or enter a custom value.
- Optionally enable “Apply to ALL open documents.”
- Click “Apply” to set bleed uniformly and receive a confirmation message.

Practical examples:
- Set 3mm bleed for the active document.
- Apply 5mm bleed across all open documents for a print job requiring larger trim allowances.

```mermaid
sequenceDiagram
participant User as "User"
participant Dialog as "Quick Bleed Setter"
participant Doc as "Active Document"
participant AllDocs as "All Open Documents"
User->>Dialog : Open dialog
Dialog->>User : Show current bleed and presets
User-->>Dialog : Select preset/custom or check "apply to all"
Dialog->>Doc : Set bleed on active document
alt Apply to all
Dialog->>AllDocs : Iterate and set bleed
end
Dialog-->>User : Show success message and refresh view
```

**Diagram sources**
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)

**Section sources**
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)

### Rectangle Creation.jsx
Purpose:
- Generates a grid of rectangles sized to maintain a 4:5 width-to-height proportion while filling page margins. It optimizes column distribution so the bottom rows have more columns than the top, and groups all rectangles for easy manipulation.

Key parameters and behaviors:
- Product count: Prompted integer controlling the number of rectangles to create.
- Proportion: Enforced 4:5 ratio with minimum width safeguards.
- Layout algorithm: Computes rows and columns to fill margins, adjusting widths per row to ensure full margin coverage and proportional sizing.
- Grouping: All created rectangles are grouped under a single group named “ProductGrid.”

Integration workflow:
- Run the script to prompt for product count.
- The script calculates optimal rows/columns, draws rectangles with enforced proportions, and groups them.
- Reports the final counts and layout characteristics.

Practical examples:
- Create a 26-product grid with proportional rectangles and more columns on the bottom row.
- Scale to larger grids by increasing the product count; the algorithm adapts automatically.

```mermaid
flowchart TD
Start(["Run Rectangle Creation.jsx"]) --> Prompt["Prompt for product count"]
Prompt --> CountValid{"Valid count?"}
CountValid --> |No| Exit["Exit with alert"]
CountValid --> |Yes| Init["Initialize measurement units and page bounds"]
Init --> Compute["Compute rows/columns to fill margins<br/>Enforce 4:5 proportion"]
Compute --> Draw["Draw rectangles with geometric bounds"]
Draw --> Group["Group all rectangles as 'ProductGrid'"]
Group --> Report["Report rows/columns and completion"]
Report --> End(["Done"])
```

**Diagram sources**
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)

**Section sources**
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)

### Fit Frame to Content.jsx
Purpose:
- Performs batch optimization of image-containing frames by fitting them proportionally and then fitting the frames to content across all pages of the active document.

Key parameters and behaviors:
- Scope: Iterates through all pages and items.
- Filtering: Targets only rectangles that contain images.
- Operations: Applies proportional fit followed by frame-to-content fit.
- Reporting: Alerts with the total number of frames processed.

Integration workflow:
- Ensure a document is open.
- Run the script to process all pages.
- Review the alert indicating how many frames were fitted.

Practical examples:
- Optimize dozens of product images across a layout with mixed content.
- Use after importing images to ensure consistent framing without manual adjustments.

```mermaid
sequenceDiagram
participant User as "User"
participant Script as "Fit Frame to Content.jsx"
participant Doc as "Active Document"
participant Page as "Pages"
participant Item as "Page Items"
User->>Script : Run script
Script->>Doc : Access active document
loop For each page
Script->>Page : Iterate items
alt Is rectangle with images
Script->>Item : Fit proportionally
Script->>Item : Fit frame to content
end
end
Script-->>User : Alert with count of fitted frames
```

**Diagram sources**
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)

**Section sources**
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)

### Ungroup.jsx
Purpose:
- Ungroups all top-level groups on all pages of the active document, iterating backward to safely handle collections that change during iteration.

Key parameters and behaviors:
- Scope: Iterates through all pages and groups.
- Safety: Iterates backward to prevent skipping items after ungrouping.
- Reporting: Alerts with the total number of groups ungrouped.

Integration workflow:
- Ensure a document is open.
- Run the script to ungroup all top-level groups.
- Review the alert indicating how many groups were processed.

Practical examples:
- Clean up complex layouts by removing unnecessary group nesting.
- Prepare documents for export or further editing by flattening top-level groups.

```mermaid
flowchart TD
Start(["Run Ungroup.jsx"]) --> CheckDoc{"Any open document?"}
CheckDoc --> |No| Exit["Exit with alert"]
CheckDoc --> |Yes| Iterate["Iterate pages and groups"]
Iterate --> Backward["Iterate backward to avoid skipping"]
Backward --> Ungroup["Ungroup each group"]
Ungroup --> Count["Increment count"]
Count --> Done["Alert total groups ungrouped"]
Done --> End(["Done"])
```

**Diagram sources**
- [Ungroup.jsx](file://Ungroup.jsx)

**Section sources**
- [Ungroup.jsx](file://Ungroup.jsx)

### Diagnos.jsx
Purpose:
- Verifies the actual font size applied to text by creating a test page, applying a specific size, and reporting the resulting size shown in the character panel.

Key parameters and behaviors:
- Test setup: Creates a small A4 document with standard margins and a text frame at a fixed position.
- Application: Sets font and point size, then fits the frame to content.
- Verification: Alerts with requested vs. actual size to confirm applied values.

Integration workflow:
- Run the script to create a test page and apply the desired font size.
- Compare the reported actual size with expectations.
- Use the result to adjust font settings or troubleshoot inconsistencies.

Practical examples:
- Validate whether a requested 9.5pt size is correctly applied.
- Test font rendering across different fonts and styles.

```mermaid
sequenceDiagram
participant User as "User"
participant Script as "Diagnos.jsx"
participant Doc as "Test Document"
participant Text as "Text Frame"
User->>Script : Run script
Script->>Doc : Create A4 test document with margins
Script->>Text : Add text frame and set content
Script->>Text : Apply font and point size
Script->>Text : Fit frame to content
Script-->>User : Alert with requested vs. actual size
```

**Diagram sources**
- [Diagnos.jsx](file://Diagnos.jsx)

**Section sources**
- [Diagnos.jsx](file://Diagnos.jsx)

## Dependency Analysis
- Inter-script dependencies: None. Each script operates independently.
- InDesign API dependencies:
  - Document creation and preferences
  - Page and item manipulation (pages, rectangles, text frames, groups)
  - Measurement units and fit options
  - Menu actions invoked programmatically for proportional fit and frame-to-content fit
- External asset dependencies:
  - Create_Flyer_Pages.jsx references hardcoded image paths for footers and tags; ensure these paths exist on the target system.

```mermaid
graph TB
CFPP["Create_Flyer_Pages.jsx"] --> ID["InDesign API"]
SB["Set_Bleed_Shortcut.jsx"] --> ID
RC["Rectangle Creation.jsx"] --> ID
FFC["Fit Frame to Content.jsx"] --> ID
UN["Ungroup.jsx"] --> ID
DIAG["Diagnos.jsx"] --> ID
```

**Diagram sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)
- [Ungroup.jsx](file://Ungroup.jsx)
- [Diagnos.jsx](file://Diagnos.jsx)

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)
- [Ungroup.jsx](file://Ungroup.jsx)
- [Diagnos.jsx](file://Diagnos.jsx)

## Performance Considerations
- Batch operations: Ungroup.jsx iterates backward to avoid costly re-indexing during ungrouping.
- Proportional fit: Fit Frame to Content.jsx applies two fit operations per item; consider limiting scope to known image frames for large documents.
- Document creation: Create_Flyer_Pages.jsx generates multiple documents; ensure sufficient memory and disk space for large page counts.
- Image placement: Rectangle Creation.jsx and Create_Flyer_Pages.jsx rely on menu actions for proportional fit; these are efficient but can be slow with very large images.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- No document open: Several scripts check for an active document and exit with alerts if none is found. Ensure a document is open before running Ungroup.jsx, Fit Frame to Content.jsx, and others that require a document context.
- Invalid input:
  - Create_Flyer_Pages.jsx requires a page count between 1 and 100; entering invalid values triggers an alert and exits.
  - Rectangle Creation.jsx requires a positive integer for product count; invalid entries trigger an alert and exit.
  - Set_Bleed_Shortcut.jsx validates custom bleed values between 0 and 50mm.
- Asset paths missing:
  - Create_Flyer_Pages.jsx uses hardcoded image paths for footers and tags. If paths do not exist, images will not be placed; update paths to match your environment.
- Fit operations errors:
  - Fit Frame to Content.jsx wraps fit operations in try/catch blocks; errors are silently ignored. Verify that frames contain images and are not locked or protected.
- Bleed application:
  - Set_Bleed_Shortcut.jsx applies bleed to all open documents when the “apply to all” checkbox is checked; confirm the intended scope before clicking “Apply.”

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)
- [Ungroup.jsx](file://Ungroup.jsx)

## Conclusion
These six scripts provide powerful automation for common InDesign tasks: flyer page generation, quick bleed setup, grid layout creation, batch frame optimization, batch ungrouping, and font size verification. By leveraging ScriptUI dialogs, measurement units, and InDesign’s fit and menu actions, they streamline workflows and reduce manual effort. Integrate them into your daily routine to improve consistency, speed, and quality across projects.