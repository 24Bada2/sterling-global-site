# Sterling Global — web front end

Static pages for the Sterling Global platform: marketing site, client area and
the operations console.

- `/` landing page
- `/app.html` client area (create account, open a tier, deposit, trade)
- `/admin.html` operations console (deposit review)

## This is the front end only

GitHub Pages serves files, it cannot run Node. Account creation, sign-in,
deposits and orders all live in the API, which is a separate deployment
(`github.com/24Bada2/sterling-global`, `server/`). Until an API URL is set in
`config.js`, these pages load but every action reports that the API is
unreachable.

Set the API address in `config.js`:

```js
window.SG_API_BASE = 'https://api.yourdomain.com';
```

The API must then allow this origin with CORS credentials enabled, and its
session cookie must be `SameSite=None; Secure` for cross-site sign-in to work.
