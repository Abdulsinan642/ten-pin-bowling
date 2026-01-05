# React + Vite

Install Dependencies:-
  pnpm install

Run the Development Server:-
  pnpm run dev

A fully validated Ten-Pin Bowling score calculator built with React, React Hook Form, ,Tailwind CSS and Vitest(Unit testing).

    -Key features of this project include:-

        Live Input Validation – Scores are validated as the user types, ensuring only legal rolls (X, /, -, 0-9) are allowed.
        Accurate Bowling Scoring – Supports all ten-pin rules, including strike and spare bonuses.
        Frame-by-Frame Display – Each frame is shown individually, including the 10th frame’s special rules.
        Running Totals – Cumulative scores are automatically calculated and updated after each frame.
        10th Frame Handling – Properly manages bonus rolls, strikes, and spares in the final frame.
        Auto-stop Input on Completion – Prevents further typing once the game is complete but allows corrections via backspace.
        Clear Validation Messages – Users get immediate feedback for invalid entries or illegal sequences.
        Test Coverage - Includes unit tests that validate every core process in the application—input validation, frame parsing, score calculation, running totals, and game completion logic

    InputValidation:-

        Lowercase x is invalid and shows the error:-
            Use only uppercase 'X' for a strike
        Allowed characters:
            X (strike), / (spare), - (miss), digits 0–9.
        Frames 1–9 rules:
            A strike (X) ends the frame immediately.
            A spare (/) cannot be the first roll of a frame.
            The sum of two rolls cannot exceed 9 unless the second roll is a spare (/).
            Strike cannot be the second roll of a frame
        10th frame rules:
            First roll cannot be a spare.
            Bonus rolls are allowed only for a strike or spare.
            Spare cannot directly follow a strike.
            Strike cannot be the second roll if the first roll was a number.
            Third roll rules after a strike/spare are validated to prevent illegal sequences (e.g., / after X in the bonus roll).
            Open frame cannot have a third roll.

    Score Calculation:-

        Convert rolls into numeric values:
            "X" → 10 (strike)
            "/" → 10 - previous roll (spare)
            "-" → 0 (miss)
            Digits "0–9" → their numeric value
            Example:
                game = "X4/9-"
                rolls = [10, 4,6, 9, 0]

        Frame-by-frame calculation (10 frames):
            Strike: 10 + next two rolls
            Spare: 10 + next roll
            Open frame: sum of the two rolls

        Handle 10th frame bonus rolls automatically:
            The function naturally calculates extra rolls if the 10th frame is a strike or spare

    Parse Frame:-
        Iterates over the game string:
            Loops through each roll in the game string (X, /, -, or digits).
            Tracks the current frame number (1–10).

        Handles Frames 1–9:
            Strike (X): counts as a single-roll frame.
            Other frames: includes two rolls (numbers, spare /, or miss -).

        Handles the 10th frame:

            Includes up to three rolls, depending on strikes or spares.
            Uses .filter(Boolean) to ignore undefined rolls if the game is incomplete.
            Example:-
                const game = "X7/9-X-88/-6XXX81";
                const frames = parseFrames(game);

                frames output:
                    [
                        ["X"],
                        ["7","/"],
                        ["9","-"],
                        ["X"],
                        ["-","8"],
                        ["8","/"],
                        ["-","6"],
                        ["X"],
                        ["X"],
                        ["X","8","1"]
                    ]
    
    Running Totals:-
        Track the cumulative score:
            Each frame’s score is added to the previous total.
            The function returns an array of running totals, matching the 10 frames
            Example:
                const game = "X7/9-X-88/-6XXX81";
                const totals = calculateRunningTotals(game);

                 totals output:
                [20, 39, 48, 66, 74, 84, 90, 120, 148, 167]

    Game Complete:-
        Iterates frame by frame (1–10) while reading the input string.
         Frames 1–9:
            "X" (strike) → consumes 1 roll
            Any other valid frame → consumes 2 rolls

         10th frame rules:
            Strike ("X") → requires 3 rolls
            Spare ("/") → requires 3 rolls
            Open frame → requires 2 rolls

        Once the required rolls for the 10th frame are present, the game is marked as complete.
        Example:-
            isGameComplete("X7/9-X-88/-6XXX81"); // true
            isGameComplete("X7/9-X-88/-6XXX");   // false
            isGameComplete("9-9-9-9-9-9-9-9-9-9-"); // true


