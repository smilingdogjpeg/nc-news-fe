# NC News

A Reddit-style news site built with **React**: browse articles, read the discussion, vote, and join in with comments. It's the frontend for my [NC News API](https://github.com/smilingdogjpeg/nc-news), built to practise full-stack development fundamentals.

- **Live site:** https://northcoders-news-online.netlify.app/
- **Backend repository:** https://github.com/smilingdogjpeg/nc-news
- **Live API:** https://nc-news-api-aez1.onrender.com/api

> The API runs on a free hosting tier, so if the site has been idle, the first load can take around 30 seconds while the server wakes up.


## Features

- Browse all articles, newest first, with author, date, topic, votes and comment count
- Open an article to read it in full, along with its comments
- Upvote and downvote articles and comments
- Post a comment on an article
- Delete your own comments
- Browse the list of topics

You're signed in as the demo user **jessjelly**, so you can post and delete comments without creating an account.

## Tech stack

- **React 19** with **React Router 7**
- **Vite** for the dev server and production build
- **ESLint** for linting
- **Lighthouse** for performance and accessibility audits
- Hosted on **Netlify**, with continuous deployment from `main`

## Running it locally

**Requirements:** Node.js v20 or higher, and npm.

1. **Clone and install:**
   ```bash
   git clone https://github.com/smilingdogjpeg/nc-news-fe.git
   cd nc-news-fe
   npm install
   ```

2. **Choose which API to use.** The app reads the API address from `VITE_API_URL`:

   | File | Used by | Points at |
   | :-- | :-- | :-- |
   | `.env.development` | `npm run dev` | `http://localhost:9090/api`, a local copy of the [backend](https://github.com/smilingdogjpeg/nc-news) |
   | `.env.production` | `npm run build` | the live API on Render |

   To develop without running the backend yourself, create a `.env.development.local` file (gitignored) with the live address:
   ```
   VITE_API_URL=https://nc-news-api-aez1.onrender.com/api
   ```

3. **Start the dev server:**
   ```bash
   npm run dev          # http://localhost:5173
   ```

### Other scripts

| Command | What it does |
| :-- | :-- |
| `npm run build` | Builds the production site into `dist/` |
| `npm run preview` | Serves the production build locally, to check it before deploying |
| `npm run lint` | Runs ESLint |

## Project structure

```
src/
├── api.js          # all API calls, plus the API_URL from the env files
├── User.jsx        # the demo user
├── components/     # Header, NavBar, Voter, comment form and delete button
└── pages/          # ArticlesListPage, ArticlePage, TopicsPage
public/
└── _redirects      # lets Netlify hand every route to React Router
```

## Deployment

Netlify rebuilds and publishes the site whenever `main` changes. `public/_redirects` contains `/* /index.html 200`, so links like `/articles/3` load correctly when refreshed or shared.

## What I'd improve next

- Error and loading states on every page, so a failed request shows a message instead of a blank page
- Filtering articles by topic, and sorting controls on the article list
- Real user sign-in in place of the demo user
- Component tests with React Testing Library
- An accessibility pass based on Lighthouse results