
# FitBuilder

### Create workouts that match your goals, your pace, and your lifestyle.

**Developer:** Leighwith Macauley  
**Course:** INST377  
**University:** University of Maryland  
**Version:** 1.0.0

## Project Description

FitBuilder is a women-centered fitness and workout planning
application designed to make exercise information more accessible
and less overwhelming, especially for beginners.

The application allows users to discover exercises based on
their fitness goals, experience, and available equipment.
Users can build customized workout routines, adjust sets
and repetitions, and save their routines for future reference.

FitBuilder was designed with simplicity, accessibility,
confidence, and personal growth in mind. Although the
application is designed with women in mind, it welcomes
anyone looking for a more approachable fitness experience.

## Features

- Search exercises by name.
- Filter exercises by muscle group, equipment, and difficulty.
- View exercise instructions.
- Create customized workout routines.
- Adjust sets and repetitions.
- Save and retrieve workouts using Supabase.
- Visualize targeted muscle groups using Chart.js.
- Receive interactive notifications using SweetAlert2.
- Navigate a responsive and accessibility-focused interface.

## Application Pages

- Home: Exercise finder and workout builder.
- My Workouts: Saved routines and muscle group visualization.
- About: Project purpose, intended audience, and accessibility.
- Help: Application instructions and frequently asked questions.

## Target Browsers

FitBuilder is designed for modern web browsers, including:

- Google Chrome
- Safari
- Microsoft Edge
- Mozilla Firefox
- Safari on iOS
- Chrome on Android

The application uses responsive CSS to accommodate desktop,
tablet, and mobile screen sizes. Full cross-browser testing
has not yet been completed.

## Technologies Used

### Front End

- HTML
- CSS
- JavaScript
- Fetch API
- Chart.js
- SweetAlert2
- SVG icons

### Back End

- Node.js
- Express.js
- Body Parser
- Supabase JavaScript SDK
- dotenv

### External Services

- Supabase
- Kinetic Exercises API
- GitHub
- Vercel

## Developer Manual

See the [Developer Manual](docs/developer-manual.md) for
installation instructions, database configuration, API
documentation, testing, and future development.

## Credits

FitBuilder was developed as an INST377 final project using
the Week 13 sample application provided by Anmol Dash.

Exercise information is provided by the
[Kinetic Exercises API](https://github.com/kinetic-place/exercises-api).

---

# Developer Documentation

## Installation

1. Install Node.js and npm.
2. Clone the FitBuilder GitHub repository.
3. Open the project folder in a code editor.
4. Run `npm install` to install the dependencies.
5. Create a Supabase project and configure the workouts table.
6. Create a `.env` file in the main project directory.

The environment variables required are:

- SUPABASE_URL
- SUPABASE_KEY

Environment variables must not be committed to GitHub.

## Running the Application

Run `npm start` from the main project directory.

The local application is available at:

http://localhost:3000

Restart the server manually after making changes
to the backend code.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /exercises | Retrieves exercise information from Kinetic. |
| GET | /workouts | Retrieves saved workouts from Supabase. |
| POST | /workout | Saves a new workout to Supabase. |

## Testing

The application is tested manually through the browser.
Automated tests have not been implemented.

Developers should verify exercise filtering, workout creation,
database storage, workout retrieval, chart rendering,
navigation, and responsive layouts.

## Known Limitations

- Individual user accounts are not implemented.
- Saved workouts are visible to all visitors.
- Saved workouts cannot be edited or deleted through the UI.
- Unsaved workouts are lost when the page is refreshed.
- The exercise finder depends on the external Kinetic API.
- The exercise endpoint returns up to 50 results per request.
- Workout charts represent saved exercise entries rather
  than completed physical activity.

## Future Development

- Implement user authentication.
- Introduce private workout storage.
- Allow users to edit and delete their own saved workouts.
- Create personalized workout charts.
- Automatically save unfinished workout drafts.
- Add pagination for exercise search results.
- Expand accessibility and cross-browser testing.
- Improve server-side input validation.
