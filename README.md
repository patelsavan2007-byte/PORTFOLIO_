# Savan Patel · AI & ML portfolio

I study artificial intelligence and machine learning at CHARUSAT. This portfolio brings together my work in retrieval, computer vision, generative AI and data science.

[Résumé](client/public/SAVAN_PATEL_RESUME.pdf) · [GitHub](https://github.com/patelsavan2007-byte) · [LinkedIn](https://www.linkedin.com/in/savan-patel-096a49348/)

## Selected projects

| Project                                                                                             | What it does                                                                                                                                  |
| --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| [CHARUSAT course assistant](https://github.com/patelsavan2007-byte/CHATBOT-OnlineCourse)            | Answers questions about four online degree programmes using university sources. [Try the demo](https://chatbot-online-course.vercel.app/chat) |
| [Fashion recommendation system](https://github.com/patelsavan2007-byte/Fashion-Recommdation-System) | Finds five visually similar items among roughly 44,000 product photos.                                                                        |
| [AI video generator](https://github.com/patelsavan2007-byte/AI-Video-Generator)                     | Turns text prompts into videos with a React preview interface.                                                                                |
| [Synent internship](https://github.com/patelsavan2007-byte/Synent-Internship-Tasks)                 | Explores customer segments, sales trends, classification and regression.                                                                      |

## Run locally

Use Node.js 24 or newer with npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [the portfolio](http://127.0.0.1:3000). One Node process serves both the React frontend and the Express API. Vite refreshes the page as you edit. The app bundles DM Sans and Space Grotesk and respects the reduced motion setting on your device.

## Contact inbox

**Say hello** opens a form. The server validates the name, email address and message, limits repeated submissions, and confirms receipt after SQLite saves the message. The separate email link opens the visitor’s mail app.

Run `npm run inbox` on the server to see messages, newest first. The form does not send email notifications. There is no public endpoint for reading messages. The database lives in `data/inbox.sqlite` by default and is excluded from Git. If you set `DATA_DIR`, use the same directory for the server and the inbox command.

## Build and run in production

```sh
npm test
npm run build
npm start
```

Express serves the compiled site from `dist/` and handles `POST /api/contact`. Deploy the repository on a Node host with a persistent disk. A static host such as GitHub Pages cannot run the contact API.

| Variable   | Default     | Purpose                                                                       |
| ---------- | ----------- | ----------------------------------------------------------------------------- |
| `HOST`     | `127.0.0.1` | Listening address. Set to `0.0.0.0` if required by the hosting provider.      |
| `PORT`     | `3000`      | HTTP port for the frontend and API.                                           |
| `DATA_DIR` | `data`      | Private writable directory for SQLite. Keep it outside `client/` and `dist/`. |

## Editing the portfolio

[App.jsx](client/src/App.jsx) ties together the navigation and page sections. Edit [Sections.jsx](client/src/Sections.jsx) for the bio and experience, [Work.jsx](client/src/Work.jsx) for project details and links, [Illustrations.jsx](client/src/Illustrations.jsx) for project artwork, and [styles.css](client/src/styles.css) for colors and motion. [Contact.jsx](client/src/Contact.jsx) submits to [the Express API](server/api.js).
