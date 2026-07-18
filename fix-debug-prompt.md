Subject: Fix CORS error from the Frontend side

I am getting a CORS error when my frontend application tries to make a request to my Laravel local backend API.

Request Details:

Request URL: [http://127.0.0.1:8000/v1/api/user/login](http://127.0.0.1:8000/v1/api/user/login)

Referrer Policy: strict-origin-when-cross-origin

Goal:
I need a frontend-only solution to bypass or resolve this CORS issue during development. Please provide the configuration (like setting up a development proxy) based on the frontend framework/bundler I am using (e.g., Vite, Webpack/Create React App, or Next.js rewriting).