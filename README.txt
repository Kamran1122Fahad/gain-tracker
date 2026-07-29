GainTrack Liquid Diet PWA

What is included

1. A complete seven day starter weight gain plan.
2. A centre plus menu for creating, editing, and importing diet plans.
3. Automatic diet file analysis for TXT, Notes text exports, Markdown, CSV, JSON, and GainTrack backup files.
4. Imported meals, calories, protein, daily goals, Plan page, Home page, charts, suggestions, and shopping list update automatically.
5. A lower blur liquid glass bottom navigation with the fixed white shine removed.
6. A moving glass selection lens when switching between Home, Progress, Plan, and Settings.
7. A dedicated in app scrolling wrapper for smooth iPhone scrolling.
8. A light pulse interaction when icons, controls, meals, and navigation buttons are tapped.
9. A diet streak button beside the appearance control, with current streak, best streak, and weekly completion.
10. Correct edge alignment between the app content and bottom navigation.
11. Equal navigation button sizes with no overlap in light or dark mode.
12. Meal completion buttons that add or remove calories and protein.
13. Profile photo selection with drag, zoom, rotation, crop, save, and reset controls.
14. Light, dark, and automatic appearance modes with six complete palettes: orange, green, blue, purple, black, and white.
15. Manual steps, water tracking, weight logging, backup import, and backup export.
16. Offline support after the first successful online load.

Use the centre plus button

1. Tap the centre plus button.
2. Choose Create or edit diet plan to build a plan manually.
3. Choose Import a diet file to analyse a text, Markdown, CSV, JSON, or GainTrack backup file.
4. Choose Add food eaten today to log an extra item that is not part of the weekly plan.

Supported plain text structure

The importer understands headings such as Day 1, Monday, Breakfast, Lunch, Evening snack, Dinner, and Before sleep.

Example

Plan name: My Weight Gain Plan
Calorie target: 2800
Protein goal: 95

Day 1
Breakfast
3 eggs
3 bread slices
1 banana

Lunch
Chicken tikka boti
3 rotis
Dahi

Repeat the same pattern through Day 7. Calories and protein can be written in the file. When they are missing, GainTrack estimates them from the listed foods.

CSV columns

Use these column names:

day, meal, food, calories, protein, icon

Separate several food items inside the food column with a semicolon.

Run locally

1. Open Terminal in this folder.
2. Run this command:

python3 -m http.server 8080

3. Open this address in a browser:

http://localhost:8080

Add to iPhone Home Screen

1. Deploy the complete app folder to an HTTPS website host such as Vercel.
2. Open the live website in Safari on the iPhone.
3. Tap Share.
4. Tap Add to Home Screen.
5. Turn on Open as Web App when that option is shown.
6. Tap Add.

Important notes

The website stores its data on the current device and browser. Clearing Safari website data can remove saved progress. Use Export backup from Settings before clearing browser data or moving to another device.

The web version stores steps manually. Automatic Apple Health step reading requires a native iPhone app using HealthKit, or a separate Apple Shortcut workflow.
