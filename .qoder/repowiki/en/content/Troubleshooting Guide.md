# Troubleshooting Guide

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
This troubleshooting guide focuses on common issues encountered when running Adobe InDesign automation scripts in the Scripts Panel. It consolidates practical solutions for file path errors, missing assets, permission issues, ExtendScript runtime errors, measurement unit conflicts, document creation failures, font and color swatch problems, dialog interaction pitfalls, and performance bottlenecks during batch operations. It also outlines debugging strategies, logging approaches, and recovery procedures tailored to the scripts included in this repository.

## Project Structure
The Scripts Panel contains six automation scripts that demonstrate typical InDesign scripting tasks:
- Create_Flyer_Pages.jsx: Creates multiple flyer documents with headers, footers, and price tags, using local file paths for images.
- Diagnos.jsx: Validates font size application and measurement units in a test document.
- Fit Frame to Content.jsx: Fits image-containing frames proportionally and to content across all pages.
- Rectangle Creation.jsx: Creates a grid of rectangles with a custom color swatch and groups them.
- Set_Bleed_Shortcut.jsx: Provides a dialog to quickly set document bleed values across one or all open documents.
- Ungroup.jsx: Ungroups top-level groups on all pages of the active document.

```mermaid
graph TB
subgraph "Scripts Panel"
CFPP["Create_Flyer_Pages.jsx"]
DIAG["Diagnos.jsx"]
FIT["Fit Frame to Content.jsx"]
RECT["Rectangle Creation.jsx"]
BLEED["Set_Bleed_Shortcut.jsx"]
UNG["Ungroup.jsx"]
end
CFPP --> |"Uses"| RECT
CFPP --> |"Creates"| DIAG
CFPP --> |"Calls"| FIT
CFPP --> |"Sets"| BLEED
CFPP --> |"Interacts with"| UNG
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
- Dialog-driven workflows: Several scripts rely on ScriptUI dialogs to gather user input. These include validation and error messaging for invalid entries.
- Document creation and measurement units: Scripts consistently set measurement units to millimeters and configure document presets before adding documents.
- Asset placement: Scripts place external images into rectangles and fit them to content, often using try/catch blocks to handle missing files or unsupported operations.
- Color and swatch management: Scripts create or reuse color swatches and apply them to shapes and text.
- Batch operations: Scripts iterate over pages and page items, applying transformations and fitting frames.

Key implementation patterns observed:
- Measurement unit normalization via script preferences and document view preferences.
- Robustness through try/catch around potentially failing operations (font assignment, image placement, menu action invocation).
- Dialog validation for numeric inputs and selection choices.

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Diagnos.jsx](file://Diagnos.jsx)
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)
- [Ungroup.jsx](file://Ungroup.jsx)

## Architecture Overview
The scripts share a common ExtendScript architecture:
- Target InDesign and operate on the active document or create new ones.
- Use ScriptUI for interactive dialogs and user prompts.
- Manipulate document objects (pages, rectangles, text frames, images, groups).
- Employ menu actions and fit options to refine placements.

```mermaid
sequenceDiagram
participant User as "User"
participant Script as "Script"
participant ID as "InDesign Engine"
participant FS as "File System"
User->>Script : "Run script"
Script->>ID : "Configure measurement units"
Script->>ID : "Create document(s)"
Script->>FS : "Open external assets"
FS-->>Script : "Asset availability"
Script->>ID : "Place assets into frames"
Script->>ID : "Fit frames to content"
Script-->>User : "Status/alert"
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

## Detailed Component Analysis

### Create_Flyer_Pages.jsx
- Purpose: Creates multiple separate flyer documents with configurable page sizes, margins, optional bleeds, and headers/footers. Places PNG images into rectangles and applies proportional fills.
- Key behaviors:
  - Dialog collects page count, page size, and options for bleeds and headers.
  - Validates page count and invokes document creation routine.
  - Uses millimeter-based measurement units and sets document bleed offsets.
  - Places tag images into rectangles and fits them to content.
  - Applies fallback font resolution for text frames.
  - Creates a custom color swatch if not present.

Common issues and resolutions:
- File path errors: Ensure all referenced PNG paths exist on the target machine. Use absolute paths or adjust to match the environment.
- Missing assets: Wrap placement operations in try/catch and provide fallbacks or skip silently when assets are missing.
- Permission issues: Verify read permissions for asset folders and ensure InDesign has access to the drive locations.
- Measurement unit conflicts: Confirm script preferences and document view preferences are set consistently before placing items.
- Font-related errors: Implement fallback font resolution and fontStyle adjustments for bold variants.
- Dialog interaction problems: Validate numeric inputs and selections before proceeding.

```mermaid
flowchart TD
Start(["Start"]) --> Dialog["Show dialog<br/>Collect inputs"]
Dialog --> Validate{"Validate inputs"}
Validate --> |Invalid| Alert["Alert user and exit"]
Validate --> |Valid| Units["Set measurement units"]
Units --> CreateDocs["Create documents with presets"]
CreateDocs --> PlaceAssets["Place images into rectangles"]
PlaceAssets --> Fit["Fit frames to content"]
Fit --> Fonts["Apply fonts with fallbacks"]
Fonts --> Done(["Done"])
```

**Diagram sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)

### Diagnos.jsx
- Purpose: Creates a small test document and validates font size application and measurement unit handling.
- Key behaviors:
  - Sets measurement units to millimeters.
  - Adds a text frame and applies font and size.
  - Alerts the user with requested vs. actual point size for verification.

Common issues and resolutions:
- Measurement unit conflicts: Ensure both script preferences and document view preferences are set to millimeters before placing items.
- Font-related errors: Use robust font assignment with fallbacks and confirm font availability.

```mermaid
sequenceDiagram
participant User as "User"
participant Script as "Diagnos.jsx"
participant ID as "InDesign Engine"
Script->>ID : "Create test document"
Script->>ID : "Set measurement units"
Script->>ID : "Add text frame"
Script->>ID : "Apply font and size"
Script-->>User : "Alert requested vs. actual size"
```

**Diagram sources**
- [Diagnos.jsx](file://Diagnos.jsx)

**Section sources**
- [Diagnos.jsx](file://Diagnos.jsx)

### Fit Frame to Content.jsx
- Purpose: Iterates through all pages and frames containing images, fitting them proportionally and to content.
- Key behaviors:
  - Checks for open documents and active page items.
  - Filters rectangles with images and applies fit options.
  - Counts successful fits and alerts the user.

Common issues and resolutions:
- ExtendScript runtime errors: Wrap fit operations in try/catch to prevent crashes on unsupported items.
- Performance optimization: Limit scope to frames with images and avoid unnecessary operations.

```mermaid
flowchart TD
Start(["Start"]) --> CheckDoc{"Any open documents?"}
CheckDoc --> |No| Exit["Exit with message"]
CheckDoc --> |Yes| Iterate["Iterate pages and items"]
Iterate --> Filter{"Is Rectangle with Images?"}
Filter --> |No| Next["Next item"]
Filter --> |Yes| Fit["Fit proportionally and to content"]
Fit --> Count["Increment counter"]
Next --> Iterate
Count --> Iterate
Iterate --> Done(["Alert count"])
```

**Diagram sources**
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)

**Section sources**
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)

### Rectangle Creation.jsx
- Purpose: Creates a grid of rectangles with a custom color swatch and groups them.
- Key behaviors:
  - Validates numeric input for product count.
  - Creates a custom color swatch if not present.
  - Computes layout with gaps and enforces a 4:5 width-to-height ratio.
  - Groups rectangles into a single group named for later manipulation.

Common issues and resolutions:
- Color swatch conflicts: Ensure swatch creation handles duplicates and invalid names gracefully.
- Measurement unit conflicts: Set measurement units before computing bounds and geometric bounds.
- Dialog interaction problems: Validate numeric input and handle invalid entries with alerts.

```mermaid
flowchart TD
Start(["Start"]) --> Prompt["Prompt for product count"]
Prompt --> Validate{"Valid number?"}
Validate --> |No| Alert["Alert and exit"]
Validate --> |Yes| Swatch["Ensure color swatch exists"]
Swatch --> Layout["Compute rows, columns, gaps"]
Layout --> Draw["Draw rectangles with bounds"]
Draw --> Group["Group rectangles"]
Group --> Done(["Alert completion"])
```

**Diagram sources**
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)

**Section sources**
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)

### Set_Bleed_Shortcut.jsx
- Purpose: Provides a dialog to quickly set document bleed values across one or all open documents.
- Key behaviors:
  - Displays current bleed and quick preset buttons.
  - Supports custom value input with validation.
  - Applies bleed to selected documents and refreshes the view.

Common issues and resolutions:
- Document creation failures: Ensure at least one document is open before running.
- Dialog interaction problems: Validate numeric input and enforce bounds for custom values.
- Error handling: Wrap bleed application in try/catch and alert on failure.

```mermaid
sequenceDiagram
participant User as "User"
participant Script as "Set_Bleed_Shortcut.jsx"
participant ID as "InDesign Engine"
Script->>ID : "Check open documents"
Script->>User : "Show dialog with presets and custom input"
User->>Script : "Select preset or enter custom value"
Script->>ID : "Apply bleed to selected documents"
Script-->>User : "Status update and view refresh"
```

**Diagram sources**
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)

**Section sources**
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)

### Ungroup.jsx
- Purpose: Ungroups top-level groups on all pages of the active document.
- Key behaviors:
  - Iterates pages and groups in reverse order to safely ungroup.
  - Counts successful ungroup operations and alerts the user.

Common issues and resolutions:
- ExtendScript runtime errors: Wrap ungroup operations in try/catch to avoid crashes on protected or locked groups.
- Performance optimization: Ungroup in reverse order to minimize collection mutation effects.

```mermaid
flowchart TD
Start(["Start"]) --> CheckDoc{"Any open documents?"}
CheckDoc --> |No| Exit["Exit with message"]
CheckDoc --> |Yes| Iterate["Iterate pages and groups"]
Iterate --> Reverse["Iterate in reverse order"]
Reverse --> Ungroup["Ungroup each group"]
Ungroup --> Count["Increment counter"]
Count --> Iterate
Iterate --> Done(["Alert count"])
```

**Diagram sources**
- [Ungroup.jsx](file://Ungroup.jsx)

**Section sources**
- [Ungroup.jsx](file://Ungroup.jsx)

## Dependency Analysis
- Inter-script dependencies: None among the scripts; each operates independently.
- External dependencies:
  - File system paths for PNG assets in Create_Flyer_Pages.jsx.
  - InDesign menu actions invoked indirectly via menu name strings.
  - Font availability and swatch existence checks.

Potential circular dependencies: Not applicable here.

```mermaid
graph LR
CFPP["Create_Flyer_Pages.jsx"] --> RECT["Rectangle Creation.jsx"]
CFPP --> DIAG["Diagnos.jsx"]
CFPP --> FIT["Fit Frame to Content.jsx"]
CFPP --> BLEED["Set_Bleed_Shortcut.jsx"]
CFPP --> UNG["Ungroup.jsx"]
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

## Performance Considerations
- Minimize repeated property reads: Cache page bounds and computed values when iterating over many items.
- Batch operations: Group items before applying styles or transformations to reduce overhead.
- Avoid excessive menu action invocations: Prefer direct API methods when available.
- Limit scope: Filter items early (e.g., only frames with images) to reduce iteration time.
- Memory management: Release references to large collections after use and avoid accumulating temporary arrays unnecessarily.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide

### File Path Errors
Symptoms:
- Missing asset files cause silent failures or runtime errors.
- Scripts fail when referenced paths do not exist.

Resolutions:
- Verify all asset paths exist on the target machine.
- Use absolute paths or adjust to match the environment.
- Add pre-checks for file existence before attempting placement.
- Consider relative paths from a known base directory if feasible.

Recovery procedures:
- Log missing files and prompt the user to provide corrected paths.
- Provide a fallback asset or skip missing items with a warning.

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)

### Missing Asset Files
Symptoms:
- Image placement fails with exceptions.
- Frames remain empty after script execution.

Resolutions:
- Wrap placement operations in try/catch blocks.
- Check file existence before placing and skip if missing.
- Use placeholder graphics or default assets when originals are unavailable.

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)

### Permission Issues
Symptoms:
- Scripts cannot read assets or write to locations.
- Access denied errors occur during file operations.

Resolutions:
- Ensure InDesign has read access to asset directories.
- Run InDesign with appropriate privileges.
- Store assets on local drives or network shares with proper permissions.

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)

### ExtendScript Runtime Errors
Symptoms:
- Unexpected crashes or script termination.
- Exceptions thrown during menu action invocation or fit operations.

Resolutions:
- Wrap risky operations in try/catch blocks.
- Validate object types and states before invoking methods.
- Use safer alternatives when menu actions are not available.

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)
- [Ungroup.jsx](file://Ungroup.jsx)

### Measurement Unit Conflicts
Symptoms:
- Incorrect placement or sizing of frames and text.
- Discrepancies between requested and actual measurements.

Resolutions:
- Set script preferences and document view preferences to millimeters before placing items.
- Use consistent units throughout the script lifecycle.
- Validate units when reading bounds or applying geometric bounds.

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Diagnos.jsx](file://Diagnos.jsx)
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)

### Document Creation Failures
Symptoms:
- New documents fail to create or preset application fails.
- Errors when setting document preferences.

Resolutions:
- Ensure document presets are valid and within supported ranges.
- Wrap document creation in try/catch and alert on failure.
- Verify that at least one document is open when operating on existing documents.

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Diagnos.jsx](file://Diagnos.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)

### Font-Related Errors
Symptoms:
- Text frames do not render with the expected font or style.
- Bold variants or specific fonts are not available.

Resolutions:
- Implement fallback font resolution (e.g., Calibri Bold -> Calibri with style -> Arial Bold).
- Check font availability before applying and handle exceptions.
- Use font names that are commonly installed on target systems.

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Diagnos.jsx](file://Diagnos.jsx)

### Color Swatch Conflicts
Symptoms:
- Custom color swatches fail to create or overwrite existing ones.
- Fill colors do not apply as expected.

Resolutions:
- Ensure swatch names are unique and valid.
- Create swatches with explicit color models and values.
- Handle exceptions during swatch creation and fall back to defaults.

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)

### Dialog Interaction Problems
Symptoms:
- Invalid numeric inputs cause unexpected behavior.
- Dialogs do not respond to user input or validation fails.

Resolutions:
- Validate numeric inputs and enforce reasonable ranges.
- Provide clear error messages for invalid entries.
- Use dialog events and listeners carefully; ensure proper event handling.

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)

### Debugging Strategies for Script Execution Problems
- Use alerts strategically to inspect intermediate states.
- Break long operations into smaller steps and validate assumptions.
- Log errors with meaningful messages and stack traces when available.
- Temporarily disable parts of the script to isolate failing sections.

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Diagnos.jsx](file://Diagnos.jsx)
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)
- [Ungroup.jsx](file://Ungroup.jsx)

### Memory Issues During Batch Operations
- Reduce memory footprint by processing items in batches.
- Avoid storing large arrays of references; process and discard as needed.
- Minimize repeated property reads by caching values.
- Group operations to reduce repeated API calls.

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)

### Performance Optimization Tips
- Filter items early (e.g., only frames with images).
- Use direct API methods instead of menu actions when possible.
- Minimize UI updates during batch operations.
- Group items before applying styles to reduce overhead.

**Section sources**
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)

### Logging Approaches and Recovery Procedures
- Implement structured logging with timestamps and operation details.
- Provide recovery procedures such as retry mechanisms for transient failures.
- Offer rollback steps for partial operations (e.g., undo last changes).
- Encourage users to save backups before running long batch scripts.

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)

### Resolving InDesign Scripting Environment Issues
- Ensure the target InDesign version supports required APIs.
- Test scripts on clean environments with minimal plugins.
- Disable conflicting plugins temporarily to isolate issues.
- Validate script targets and ensure they match the InDesign build.

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Diagnos.jsx](file://Diagnos.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)

### Plugin Conflicts and Compatibility Across Versions
- Test scripts across target InDesign versions to identify breaking changes.
- Avoid deprecated APIs and use documented alternatives.
- Provide version-specific fallbacks when necessary.
- Document known compatibility issues and workarounds.

**Section sources**
- [Create_Flyer_Pages.jsx](file://Create_Flyer_Pages.jsx)
- [Diagnos.jsx](file://Diagnos.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)

## Conclusion
By following the troubleshooting strategies and best practices outlined above, you can resolve common issues in InDesign automation scripts effectively. Focus on validating inputs, handling exceptions gracefully, managing resources efficiently, and maintaining consistent measurement units. Use the provided scripts as references for robust patterns in dialogs, document creation, asset placement, and batch operations.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Appendix A: Common Error Messages and Likely Causes
- “No document open”: Ensure a document is active before running scripts that operate on existing documents.
- “Invalid number”: Validate numeric inputs in dialogs and prompts.
- “File does not exist”: Verify asset paths and permissions.
- “Menu action not found”: Prefer direct API methods over menu actions when available.

**Section sources**
- [Fit Frame to Content.jsx](file://Fit Frame to Content.jsx)
- [Rectangle Creation.jsx](file://Rectangle Creation.jsx)
- [Set_Bleed_Shortcut.jsx](file://Set_Bleed_Shortcut.jsx)