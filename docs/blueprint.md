# **App Name**: Diagnosis Decipher

## Core Features:

- Game Hosting: Allows a user to host a new game with custom settings (specialty, difficulty) and share a unique game code.
- Role Assignment: Secretly assigns roles (Doctor, Misguided Doctor, DocMystère) to each player at the start of the game.
- Clue Submission: Players submit clues based on their assigned role and medical term (or lack thereof).
- Voting Phase: Players vote to eliminate a suspected imposter, with the game revealing the eliminated player's role.
- AI-Powered Pedagogical Sheet: After the game, a tool leveraging Google's Gemini API will generate a summary of the diagnosed medical condition to enrich understanding.
- Real-Time Updates: Uses Firebase Firestore listeners to provide real-time game state updates to all players.
- Solo Play: The user can play alone with various scenarios

## Style Guidelines:

- Primary color: Deep teal (#008080) to evoke a sense of medical authority and calmness.
- Background color: Light teal (#E0F8F8) to maintain a clean, clinical aesthetic without being sterile.
- Accent color: Muted coral (#F08080) for interactive elements and highlights, providing a warm contrast.
- Body and headline font: 'Inter', a sans-serif font providing a modern, neutral, machined feel. Clean and readable.
- Code font: 'Source Code Pro' for displaying code snippets (should this be necessary to display anything from the AI tool.)
- Use clear, professional icons related to medical specialties, diagnoses, and game actions, prioritizing understandability.
- Subtle animations for transitions and feedback during game phases to maintain user engagement without distraction.