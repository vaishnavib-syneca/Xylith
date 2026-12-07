Vite  is a development tool for building web frontends. In your project it does three jobs.

Runs the dev server. npm run dev starts it at http://localhost:5173. When you save a file, the browser updates in under a second without a full reload.
Builds the final site. npm run build bundles your React code into a few small files in a dist/ folder, ready to put on a web server.
Forwards requests to the backend. In vite.config.js, it passes any request starting with /api on to your FastAPI server on port 8000, so the browser doesn't hit CORS errors.

Browsers can't run React's JSX files directly, so something has to convert and bundle them. Vite does that. Without it, you'd have to set up that machinery yourself.