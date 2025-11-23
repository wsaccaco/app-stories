# Project Overview

This is a React Native application built with Expo. It allows users to browse a library of stories and read them. The app uses Firebase for data storage and authentication.

## Folder Structure

The project follows a modular structure, with a clear separation of concerns. The main directories are:

*   `src/app`: Contains the different screens of the application.
*   `src/components`: Contains reusable components used throughout the application.
*   `src/config`: Contains configuration files, such as Firebase configuration.
*   `src/hooks`: Contains custom hooks.
*   `src/navigation`: Contains the navigation logic, using `react-navigation`.
*   `src/providers`: Contains context providers, such as the `AuthProvider`.
*   `src/services`: Contains services for interacting with external APIs, such as Firebase.
*   `src/theme`: Contains the application's theme and color definitions.

## Building and Running

To run the application, you can use the following commands:

*   `npm start`: Starts the Metro bundler.
*   `npm run android`: Runs the app on an Android emulator or connected device.
*   `npm run ios`: Runs the app on an iOS simulator or connected device.
*   `npm run web`: Runs the app in a web browser.

## Development Conventions

### Coding Style

*   The project uses functional components with hooks.
*   Components are separated into their own folders, with the main component file (`.tsx`) and a dedicated styles file (`.styles.ts`).
*   Styling is done using `StyleSheet.create` for static styles and inline styles for dynamic styling based on props.
*   Type definitions are used for component props.

### Linting

The project uses ESLint for linting. To check for linting errors, run:

*   `npm run lint`

To automatically fix linting errors, run:

*   `npm run lint:fix`

### Formatting

The project uses Prettier for code formatting. To format the code, run:

*   `npm run format`

To check for formatting errors, run:

*   `npm run format:check`

## Pautas

*   Siempre incluir manejo de errores (try/catch).
*   Escribir comentarios solo para lógica no obvia.
