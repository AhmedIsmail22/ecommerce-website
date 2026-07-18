I am building a React frontend (SPA) and facing an issue where users are redirected to login on page refresh because outgoing API requests are missing authentication, even though the 'accessToken' is saved in localStorage.

Please create a production-ready Axios instance setup (e.g., `apiClient.js`) that includes:

1. Base Configuration:
   - Configured with a baseUrl (using environment variables `process.env.REACT_APP_API_BASE_URL`).
   - Standard headers set up for JSON content types.

2. Request Interceptor:
   - Automatically checks `localStorage` for `accessToken` before every outgoing request.
   - Inject the token into the `Authorization` header as a `Bearer ` token if it exists.

3. Response Interceptor (Error Handling):
   - Listen for global responses. If any request returns a `401 Unauthorized` status (indicating an expired or invalid token):
     - Clear the `accessToken` from `localStorage`.
     - Hard redirect the window to `/login` using `window.location.href` since this configuration lives outside the standard React Router components.
   - Cleanly reject all other errors so they can be handled locally in the services.

Provide clean, modular JavaScript code that I can easily export and import into my React components or API service layers.