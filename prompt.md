I have a React + TypeScript + Axios + i18next project (possibly also React Query/TanStack Query — verify from the actual files before making changes).

The problem:
My axios instance sets the "Accept-Language" header only once, at instance creation time (module load time), using i18n.language at that moment. When the user changes the language later from the UI, the header stays stuck on the old value, and APIs aren't re-called with the new language unless the user manually refreshes the page.

What I need:

1. Modify the axios instance so the "Accept-Language" header is computed dynamically on every request (not at creation time), via a request interceptor that reads i18n.language at the time of each actual call, not at file load time.

2. Add a mechanism so that all API-fetched data automatically refetches when the language changes:
   - If the project uses React Query / TanStack Query: listen for i18n's "languageChanged" event (i18n.on('languageChanged', ...)) and call queryClient.invalidateQueries() (or refetchQueries, whichever fits better) inside the main provider file or App.tsx.
   - If the project uses SWR or another library, or plain state management (Zustand/Redux), inspect the pattern actually used in the project and apply the same idea (invalidate/refetch) in the appropriate way for it.
   - If there's no data-fetching library and every API call is done manually inside useEffect, identify those too and suggest the best fix (e.g. adding i18n.language as a dependency in the useEffect of data-fetching pages).

3. Make sure this change doesn't cause an infinite loop or excessive duplicate calls.

4. Don't remove any other existing logic in the axios instance (Authorization header, the 401 interceptor, etc.) — only add/modify the language-related part.

Before starting, inspect the project, determine whether it actually uses React Query or not, and give me a brief plan before implementing.