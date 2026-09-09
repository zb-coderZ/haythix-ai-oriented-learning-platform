# Haythix

Haythix is a cross-platform, AI-assisted learning application built with React Native and Expo. It is designed to help learners explore programming and other technical subjects through structured lessons, topic navigation, and an in-app AI tutor.

The current learning experience is focused on C++. Additional Technology, Engineering, Medical, and community areas are present in the navigation, with several marked as coming soon.

## What the app includes

- Welcome screen with Sign In and Sign Up entry points
- Client-side sign-in/sign-up flow for the current prototype
- Home learning hub with Technology, Engineering, Medical, and Q/A areas
- Technology catalogue covering programming, AI, web/mobile development, cybersecurity, networking, and more
- Programming language catalogue with a working C++ learning path
- C++ roadmap and history pages
- C++ lessons covering:
  - Introduction and syntax
  - Variables and data types
  - Input and output
  - Operators and control flow
  - Functions, arrays, strings, and structures
  - Enumerations, pointers, references, and dynamic memory
  - Storage classes, preprocessor directives, file handling, and exception handling
- Topic-aware Haythix AI chatbot for C++, Python, and JavaScript
- Profile screen with in-memory account details and sign out action

## Technology stack

- React Native 0.81
- Expo SDK 54
- Expo Router 6 with file-based routing
- React 19
- TypeScript 5
- React Navigation
- Expo Linear Gradient, Haptics, Image, and related Expo modules
- Google Gemini API integration for chatbot fallback responses

## Requirements

Install the following before running the project:

- Node.js LTS
- npm
- Expo-compatible Android or iOS development environment, or Expo Go
- Android Studio and an Android emulator for Android development
- Xcode and an iOS simulator for iOS development on macOS

The project can also be opened in a web browser through Expo web support.

## Getting started

Clone or open the project, then install its dependencies:

```bash
npm install
```

Start the Expo development server:

```bash
npm start
```

Use the Expo CLI prompts to open the application in Expo Go, an Android emulator, an iOS simulator, or a web browser.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm start` | Start the Expo development server |
| `npm run android` | Start Expo and open an Android target |
| `npm run ios` | Start Expo and open an iOS target |
| `npm run web` | Start Expo with the web target |
| `npm run lint` | Run the Expo ESLint configuration |
| `npm run reset-project` | Move starter code to `app-example` and reset the app directory |

## Main navigation

Expo Router maps directories in `app/` to application routes. The main flow is:

```text
/                 Welcome screen
/SignIn           Sign in
/SignUp           Create an account
/Home             Learning hub
/Technology       Technology categories
/ProgrammingLanguage  Programming language catalogue
/cpp              C++ course home
/cpp/<lesson>     Individual C++ lessons
/Profile          User profile and sign out
/QACommunity      Community placeholder
```

The C++ course also includes `/cpp/cppRoadMap` and `/cpp/cppHistory`.

## Chatbot behavior

The chatbot uses a two-level response strategy:

1. It checks the question against built-in responses for common programming topics.
2. If no built-in response matches, it sends the question to the configured AI provider, currently Google Gemini.

The chatbot supports topic configurations for C++, Python, and JavaScript. The C++ course opens the chatbot with the C++ topic selected.

### API key security

Do not commit API keys to the repository or ship provider credentials directly inside a mobile client. Before deploying this app:

1. Revoke and rotate any Gemini key that has previously been placed in source code.
2. Store the key in a secure environment or server-side service.
3. Proxy AI requests through a backend that can enforce authentication, rate limits, and usage controls.
4. Keep only non-sensitive configuration in the Expo client.

For local development, configure the provider using the project's environment configuration approach and verify that the key is not included in source control or a client bundle.

## Project structure

```text
app/                  Expo Router screens and lesson routes
app/cpp/              C++ course index and lesson screens
components/           Reusable UI components, including the AI chatbot
contexts/             Shared React context such as user state
assets/images/        App icons, splash images, and learning artwork
app.json              Expo application configuration
package.json          Scripts and dependencies
tsconfig.json         TypeScript configuration and `@/*` alias
```

## Current prototype limitations

- Sign-in and sign-up data are stored only in React context and are lost when the app restarts.
- There is no backend account system, database, password hashing, or session management yet.
- Engineering, Medical, and Q/A areas are currently placeholders or partially connected screens.
- Several catalogue buttons are visual placeholders and do not yet open lesson content.
- The AI chatbot requires network access and a valid, securely configured provider credential for questions that are not answered locally.

## Development notes

- Add new screens inside `app/` to create Expo Router routes.
- Use the existing `@/` path alias for imports from the project root.
- Keep lesson content and topic navigation close to the relevant course directory.
- Run linting before submitting changes:

```bash
npm run lint
```

## Useful documentation

- [Expo documentation](https://docs.expo.dev/)
- [Expo Router documentation](https://docs.expo.dev/router/introduction/)
- [React Native documentation](https://reactnative.dev/docs/getting-started)
- [Google Gemini API documentation](https://ai.google.dev/gemini-api/docs)
