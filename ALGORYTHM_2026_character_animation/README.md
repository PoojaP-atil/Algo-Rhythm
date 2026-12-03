# Upside Down Tech Fest

Build a complete, fully functional, responsive college technical fest website for the Computer Science (CS), Data Science (DS), and Artificial Intelligence & Machine Learning (AIML) departments.

THEME: STRANGER THINGS / THE UPSIDE DOWN.

IMPORTANT: I need an actual working website with complete source code, not just a static design or UI prototype.

1. VISUAL DESIGN:
- Create a cinematic Stranger Things-inspired dark theme.
- Use black, dark red, crimson, dark grey and glowing neon effects.
- Use atmospheric fog, particles, flickering lights, glowing text, animated backgrounds and subtle transitions.
- Use a horror/sci-fi cinematic typography style.
- Create a premium, professional college technical fest appearance.
- Make the website fully responsive for mobile, tablet and desktop.

2. INTRODUCTION / LOADING SCREEN:
- Display a full-screen Stranger Things-inspired cinematic banner.
- Show animated fog, particles and flickering lights.
- Display the technical fest name and department names.
- Add an animated ENTER THE UPSIDE DOWN button.
- Transition smoothly to the homepage.
- Add an optional background music toggle, disabled by default.

3. HOMEPAGE:
Include:
- Fest logo and fest name.
- CS, DS and AIML department information.
- Navigation bar: Home, About, Events, Brochures, Schedule, Gallery and Contact.
- Fest introduction.
- Countdown timer to the fest date.
- Animated event highlights.
- Registration call-to-action.
- Footer with college details and social links.

4. INTERACTIVE CHARACTER-BASED EVENTS:
This is the most important feature.
Create a visually attractive interactive event section.
Each competition should be represented by a Stranger Things character.
Use suitable character artwork or user-provided/licensed images. If unavailable, use original Stranger Things-inspired character artwork rather than unauthorized copyrighted assets.

Examples:
- Eleven – Coding Competition.
- Dustin – Technical Quiz.
- Mike – Web Development.
- Max – Gaming Competition.
- Steve – Project Competition.
- Lucas – Data Science Competition.

These are placeholders and must be editable.

When visitors hover over a character:
- Character image should animate.
- Add red glowing effects.
- Display competition name.

When visitors click a character:
- Open a dedicated event details modal or page.
- Display event description, objectives, rules, eligibility, team size, date, time, venue, registration fees, prizes and coordinator details.
- Display a brochure PDF viewing and download option.
- Add a REGISTER NOW button.

5. EVENT REGISTRATION:
Create separate dynamic registration forms for every competition.

Registration fields:
- Participant name.
- College name.
- Department.
- Year of study.
- Email address.
- Mobile number.
- Individual or team registration.
- Team name.
- Team members and their details, where applicable.
- Event selection.

Requirements:
- Validate all fields.
- Validate email and mobile number.
- Prevent duplicate registrations for the same event using an appropriate unique registration rule.
- Generate a unique registration ID.
- Display a registration success page with registration ID.
- Show clear error messages.
- Include a privacy notice and consent checkbox.

6. GOOGLE SHEETS BACKEND:
Use Google Apps Script as the backend and Google Sheets as the database.

Requirements:
- Connect the registration forms to Google Sheets using a Google Apps Script Web App API.
- Automatically save every registration.
- Create separate sheets for individual events or a master sheet with an event column.
- Save registration ID, timestamp, participant details, college, department, contact information, team details and event name.
- Support multiple simultaneous registrations.
- Validate submitted information on the backend.
- Prevent duplicate submissions.
- Never expose private credentials or administrative access in frontend JavaScript.

Provide:
- Complete Google Apps Script code.
- Instructions to create the Google Sheet.
- Instructions to deploy the Apps Script as a Web App.
- Instructions to connect the Web App URL to the website.
- Instructions to test registration and verify saved records.

Do not use mock registration functionality. The actual Google Sheets integration must work after configuration.

7. BROCHURES:
- Create a dedicated brochure section.
- Allow PDF preview and downloading.
- Each event should have its own brochure.
- Use placeholder PDF files initially.
- Make it easy to replace brochures later.

8. SCHEDULE:
- Display event date, time, venue and event coordinator.
- Use an attractive timeline layout.

9. CONTACT SECTION:
- College name and address.
- Faculty coordinators.
- Student coordinators.
- Email and contact numbers.
- Google Maps location placeholder.

10. TECHNICAL REQUIREMENTS:
- Use React, Vite, JavaScript and modern CSS or Tailwind CSS.
- Use Framer Motion for animations where appropriate.
- Create reusable components.
- Use clean and organized source code.
- Use a scalable event configuration so I can add, edit or remove competitions easily.
- Optimize images and website loading.
- Make all buttons and navigation links functional.
- Add accessibility features and responsive layouts.
- Include deployment instructions.

11. FINAL DELIVERABLE:
I want:
- Complete frontend source code.
- Complete backend Google Apps Script code.
- Functional registration system.
- Google Sheets integration.
- Responsive website.
- Event management through editable configuration.
- Instructions for hosting and publishing the website.

Start by building the complete website with sample events and placeholder details. Do not stop at creating a homepage. Build all pages, interactions and registration workflows. Clearly identify anything that requires my Google account credentials or configuration. Do not claim that the backend works until it has been tested with an actual Google Sheet.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4a99cd17-cb29-4c98-8e9a-04259b349ae1).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
