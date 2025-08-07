# Airtable Timeline

This project is a React-based timeline visualization component that arranges items in horizontal lanes in a compact, space-efficient way. It was developed as a solution to the Airtable timeline assignment, which required creating a flexible and interactive timeline for visualizing items with start and end dates.

## How to Run This Project

To get started, follow these simple steps:

1.  Navigate to the project directory in your terminal.
2.  Install the necessary dependencies by running `npm install`.
3.  Start the development server by running `npm start`. This command will initialize and connect to a Node.js server and open the application in your default web browser.

## What I Like About This Implementation

I am proud of how this implementation combines a clean, intuitive user interface with powerful interactive features. Here are some highlights:

-   **Interactive Timeline**: The timeline is fully interactive, allowing users to zoom, drag and drop items to change their dates, and resize them to adjust their duration. These features make it easy to manage and visualize project timelines dynamically.
-   **Efficient Lane Management**: The component uses an intelligent algorithm to assign items to lanes, ensuring that space is used efficiently. If an item ends before another begins, they can share the same lane, which keeps the timeline compact and easy to read.
-   **Inline Editing**: Users can edit the names of items directly on the timeline by double-clicking them, which streamlines the editing process and improves usability.
-   **Comprehensive Dashboard**: The dashboard provides a high-level overview of the project, including the total number of items, the timeline's duration, and the average item duration. This gives users a quick snapshot of the project's scope.
-   **Item Management**: The application includes a separate section for managing items, where users can add, edit, and delete items in a structured and organized manner.

## What I Would Change

If I were to implement this project again, I would make a few changes to improve its architecture and a nd development process:

-   **Add and Improve Features**: I would focus on adding new features and improving existing ones, such as allowing users to edit dates directly from the item table. This would enhance the user experience by providing more flexibility and control over the timeline.
-   **Backend Integration**: It would be interesting to explore integrating the timeline with a backend service. This would allow for persistent storage of timeline data, real-time collaboration, and the ability to share timelines with other users.
-   **Improve State Management**: I would centralize state management using a dedicated library like Zustand or Redux to provide a more predictable state container. This would also simplify the process of sharing state between components.
-   **Enhance Component Reusability**: I would focus on creating more reusable components to reduce code duplication and improve maintainability. This would involve breaking down larger components into smaller, more focused ones.

## Design Decisions

The design of this timeline was inspired by modern project management tools like Airtable and Asana, as well as by examples from the community, such as this [CodePen](https://codepen.io/outofambit/pen/edzGZd) and this other [CodePen](https://codepen.io/Paulo-Castanheira/details/zxxOrar). The goal was to create a clean, minimalist interface that is both visually appealing and easy to navigate. Here are some key design decisions:

-   **Color-Coded Items**: Each item on the timeline is assigned a unique color, making it easy to distinguish between different tasks or projects at a glance.
-   **Compact and Efficient Layout**: The lane assignment algorithm was designed to be space-efficient while ensuring that item names remain readable. This approach prevents visual clutter and makes the timeline easy to scan.
-   **Interactive Elements**: The ability to drag, drop, and resize items was included to provide a more engaging and interactive user experience. These features allow users to make changes to the timeline in a natural and intuitive way.
-   **Help and Guidance**: The "How to Use" modal was added to provide users with clear instructions on how to interact with the timeline's features. This ensures that even first-time users can quickly get up to speed.

## How I Would Test This

If I had more time, I would implement a comprehensive testing strategy to ensure the application's reliability and stability. My approach would include:

-   **Unit Testing**: I would write unit tests for individual components and functions to verify their behavior in isolation. This would involve testing edge cases and ensuring that each component renders correctly based on its props.
-   **Integration Testing**: I would create integration tests to verify that different parts of the application work together as expected. This would include testing the flow of data between components and ensuring that user interactions trigger the correct state changes.
-   **End-to-End Testing**: I would use a framework like Cypress or Playwright to simulate user interactions and test the application from the user's perspective. This would involve creating test scripts for common user scenarios, such as adding a new item, editing its properties, and moving it on the timeline.
-   **Performance Testing**: I would analyze the application's performance to identify and address any bottlenecks. This would involve measuring rendering times, monitoring memory usage, and optimizing any code that is causing performance issues.

## Extra Features Implemented

Beyond the core requirements, several additional features were implemented to enhance the user experience and functionality of the timeline application:

-   **Dark/Light Theme**: A theme toggle has been included, allowing users to switch between a light and dark mode for improved visual comfort in different lighting conditions.
-   **Fully Interactive Timeline**: The timeline is not just a static view. It offers rich user interactions:
    -   **Drag & Drop**: Items can be moved along the timeline to dynamically adjust their start and end dates.
    -   **Resizing**: The duration of items can be easily changed by resizing them directly on the timeline.
-   **Item Management via Modal**: Instead of simple inline editing, a comprehensive modal is used for both creating new items and editing existing ones. This provides a structured and user-friendly interface for managing item details, including name, start date, and end date.
-   **Alternative Item List View**: Alongside the timeline visualization, a separate `ItemList` component displays all items in a tabular format. This provides a clear, alternative way to view and manage the items.
-   **Centralized State Management with Context API**: React's Context API (`TimelineContext.js`) is utilized to manage and share the application's state (like items and lanes) across components, ensuring data consistency without prop drilling.
-   **Reusable Logic with Custom Hooks**: To keep the component logic clean and reusable, custom hooks were created for complex functionalities:
    -   `useDragAndDrop.js`: Encapsulates the logic for dragging and dropping items.
    -   `useResize.js`: Manages the item resizing functionality.
    -   `useModal.js`: Handles the state and behavior of the modal windows.

## Technologies and Tools Used

This project was built using a modern stack of technologies and tools to ensure a high-quality, maintainable, and efficient application.

### Core Frameworks & Libraries

-   **React**: The core library for building the user interface with its component-based architecture.
-   **Parcel**: A zero-configuration web application bundler that provides a fast and smooth development experience.
-   **Tailwind CSS**: A utility-first CSS framework that enables rapid UI development and highly customizable designs without writing custom CSS.

### UI and Component Libraries

-   **Shadcn/ui**: A collection of reusable, accessible, and unstyled components that are copied into your project and can be easily customized. This project leverages `Shadcn/ui` for components like `DropdownMenu`, `Popover`, `Slot`, and `Switch`, which are built on top of Radix UI.
-   **Lucide React**: A library of clean and consistent icons used throughout the application to enhance usability.
-   **re-resizable**: A React component that made implementing the item resizing feature straightforward.
-   **React Day Picker**: A flexible and customizable date picker component used in the item creation/editing form.

### State & Form Management

-   **React Context API**: Used for simple global state management to share timeline data across the component tree.
-   **React Hook Form**: A performant and flexible library for managing form state and validation.
-   **Zod**: A TypeScript-first schema declaration library used with React Hook Form for robust form validation.
-   **React IMask**: A React component for applying input masks, used here to ensure consistent date formatting.

### Utilities

-   **date-fns**: A modern and lightweight library for date manipulation, used for handling all date-related logic.
-   **clsx & tailwind-merge**: Helper utilities for conditionally applying and merging Tailwind CSS classes without style conflicts.

### Development Tools

-   **PostCSS & Autoprefixer**: Used to transform CSS and automatically add vendor prefixes, ensuring cross-browser compatibility.

