# 5 a-side (Landing page)

Mission M5 · Pixel Perfect — Web Development I.

## How to use

1. Open a terminal in the project folder and run npm install (only the first time). Copy .env.example to .env if you also have the Mission 4 app.
2. Run npm run dev and open the link that appears (http://localhost:5180).
3. The page is the landing page of 5 a-side, the weekend five-a-side league from Mission 4. It has these sections:
   - Hero: the big first screen with the pitch stripes, the main heading and the buttons to register or see how it works.
   - The league in numbers: 8 teams, 3 match days, 5 to 10 players and 1 trophy.
   - Why play with us: six cards with what the league offers.
   - How it works: the 3 steps to join the league.
   - Choose how you play: the Casual and Competitive formats with their prices. Competitive is highlighted as the most popular.
   - Questions: an FAQ that opens and closes, a last button to register and the footer.
4. The moon/sun button in the menu switches between light and dark mode. The choice is saved, so it stays the same when you reload.
5. The register buttons open the Mission 4 app if it is set in .env. If not, they take you to the FAQ, where it explains how to register.
6. Bonus: when the page loads, the hero appears piece by piece with an entrance animation.

## Use of AI

I used claude code as a partner to code the app. Prompt Examples:

- "i want the register buttons to open my mission 4 app, but if the teacher doesnt have it running they shouldnt go to a broken link"
- "when i reload the page i want it to always start at the top so the animation can be seen"

The commits were made with claude code following my ideas and instructions. I made sure it only used things we have seen in the unit presentation or code logic that I understood. After each step I tested it myself with npm run dev in light and dark mode and using only the keyboard, and checked that everything worked before committing to github.

Something that I decided was to make the landing page for the football league of Mission 4, using the same colours and the same logo (the S of "side" is a 5), so both projects look like the same brand. I also decided the two formats (Casual and Competitive) to match the levels of the registration form.

## Autopsy

1. I decided to put the address of the registration app in the .env file, so the register buttons open it only when it is set, and if not they go to the FAQ. The alternative that I discarded was writing the localhost link directly in the code, but anyone without my Mission 4 app running would click it and get a page that doesn't load.

2. I decided to make dark mode with a button that saves the choice, and the first time it follows the computer's setting. The alternative that I discarded was only following the computer's setting, which is simpler, but then the user couldn't choose the theme they prefer for this page.
