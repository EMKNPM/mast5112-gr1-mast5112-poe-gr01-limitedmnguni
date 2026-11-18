# mast5112-gr1-mast5112-poe-gr01-limitedmnguni
The Chefs Menu Manager is an application built for Chef Christoffel (Christoffel inc.) using React Native and Expo. The Chefs Menu Manager is made for professionals and restaurant operators. The Chefs Menu Manager allows chefs to add, edit, delete, search, filter and analyze menu items. The Chefs Menu Manager keeps price points course classifications and dietary attributes.

The Chefs Menu Manager has a user interface that looks like restaurant management systems. The Chefs Menu Manager uses a cream or white aesthetic. The Chefs Menu Manager displays menu items, in card layouts. The Chefs Menu Manager features bottom tab navigation. The Chefs Menu Manager validates forms in time. The Chefs Menu Manager shows empty states when no data is present.

Features & Functionality

1. Menu Catalogue & CRUD Management

Add New Dishes: Create menu entries with a dish name, course category (Starter, Main Course, Dessert), price (ZAR), culinary description, and dietary classifications.

Edit & Update Items: Select any existing menu card to pre-fill the form, modify details, and save changes immediately.

Delete Items: Remove dishes from the catalogue with a native confirmation dialog to prevent accidental deletions.

2. Search & Course Filtering

Live Search: Instant, case-insensitive filtering by dish name as the user types.

Course Filter Chips: Quickly filter items across All, Starter, Main Course, and Dessert categories with live item counts.

One-Tap Reset: Clear active search queries and course filters to restore the full menu view.

3. Menu Statistics Dashboard

Overview Metrics: Automatically calculates and displays the total number of menu items and the average dish price across the menu.

Course Breakdown: Presents item counts per course (Starters, Main Courses, Desserts) in a clear, scannable card layout.

4. User Experience (UX) & Validation

Form Validation: Enforces mandatory fields for Dish Name and numeric Price values greater than zero.

Feedback & Alerts: Displays clear error alerts for invalid inputs and confirmation popups upon saving, updating, or deleting items.

Empty State Indicator: Displays a helpful prompt when no menu items match the search/filter or when the catalogue is empty.

*References*

React State Hook (useState) — Used to manage local component state across re-renders for form inputs, active tabs, and menu arrays.

Reference: Meta Platforms, Inc. (2026). State: A Component's Memory – React Documentation. Available online: react.dev/learn/state-a-component-memory.

React Native List Component (FlatList) — Used for performant rendering of dynamic menu item cards.

Reference: Expo & Meta Platforms, Inc. (2026). FlatList – React Native Core Components. Available online: reactnative.dev/docs/flatlist.JavaScript Array Filtering (Array.prototype.filter()) — Used for live name searching, course filtering, item deletion, and per-course statistical counts.

Reference: Mozilla Contributors (2026). Array.prototype.filter() – JavaScript | MDN. Available online: developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter.

JavaScript Array Reduction (Array.prototype.reduce()) — Used to aggregate menu prices and calculate the average dish price in the statistics view.

Reference: Mozilla Contributors (2026). Array.prototype.reduce() – JavaScript | MDN. Available online: developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce.

React Native Alert API (Alert.alert) — Used to display validation error messages, success notifications, and deletion confirmation dialogs.

Reference: Expo & Meta Platforms, Inc. (2026). Alert – React Native APIs. Available online: reactnative.dev/docs/alert.
