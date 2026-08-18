# Assets

Static images referenced from `src/config/site.js`. Vite serves everything
in `public/` from the site root, so a file at `public/assets/avatar/me.jpg`
is reachable at `/assets/avatar/me.jpg`.

```
public/assets/
  avatar/       your profile photo goes here
  projects/     project screenshots go here
```

Nothing here is required — omit `avatar` and any project's `image` field
and the template generates a color-block placeholder instead (see the
README's "Images" section for the full fallback order, including automatic
GitHub repo preview cards).

## Avatar

```js
// src/config/site.js
avatar: "/assets/avatar/me.jpg",   // local path...
avatar: "https://example.com/me.jpg", // ...or a full URL, both work
```

## Project images

```js
// src/config/site.js
projects: [
  {
    title: "Ledgerline",
    image: "/assets/projects/ledgerline.png", // or a full URL
    // ...
  },
],
```

Recommended: roughly 800×500px, JPG or PNG, keep it under ~300KB so the
project index stays snappy.
