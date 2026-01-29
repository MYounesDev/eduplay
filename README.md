# EduPlay - Classroom Gaming Platform

EduPlay is a modern, interactive web platform designed specifically for educators to facilitate engaging gaming sessions in the classroom or during remote learning. 

Built with a "screen-share first" philosophy, the interface is optimized for high visibility on Zoom, Microsoft Teams, and Google Meet, ensuring all students can clearly see the game board.

##  Key Features

*   **Screen-Share Optimized:** High-contrast visuals, large typography, and a "fit-to-screen" layout that eliminates scrolling.
*   **Multiplayer Focus:** All games support turn-based local multiplayer (e.g., "Player X" vs. "Player O"), perfect for teachers managing a class competition.
*   **Zero Setup:** No login required. Just launch a game and start playing.
*   **Responsive Design:** Games automatically scale to fit the available viewport height, ensuring a perfect view on any projector or shared screen.

##  Available Games

1.  **Tic-Tac-Toe:** The classic strategy game with an "Infinite Mode" variant where pieces fade out after 3 moves.
2.  **Connect Four:** A gravity-based strategy game where students race to connect four colored discs.
3.  **Memory Match:** A card-flipping game to test concentration and memory skills.
4.  **Word Builder:** An anagram puzzle game to help build vocabulary.

##  Getting Started

### Prerequisites

*   Node.js 
*   npm, yarn, or pnpm

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/eduplay.git
    cd eduplay
    ```

2.  Install dependencies:
    ```bash
    npm install
    # or
    pnpm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) with your browser.


##  Design Philosophy

*   **Single Screen Experience:** We prioritize layouts that fit strictly within `100vh` to prevent the teacher from needing to scroll while presenting.
*   **Bold & Clear:** UI elements are larger than average to ensure legibility when compressed over video streams.
*   **Interactive Feedback:** Subtle animations (confetti, bounces, glows) keep students engaged without being distracting.

