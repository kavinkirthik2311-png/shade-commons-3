# SHADE COMMONS — India (3.0 Product Build)

A walking-first shade discovery platform built on Node.js, Leaflet and OpenStreetMap.

## Run locally
Requirements: Node.js 20 or later.
1. Extract the ZIP.
2. Open the `shade-commons-india` folder in a terminal.
3. Run `npm start`.
4. Open http://localhost:3000

The server creates a local `data/store.json` file on first run for demo accounts and shop requests.

## Features in this build
- India-wide OpenStreetMap base map, existing shade discovery, search, GPS and walking-route workflow.
- Refined responsive dark-green interface and redesigned sign-in/create-account modal.
- Email/password registration and login; passwords are hashed with Node.js scrypt.
- Voice welcome after successful sign-in/sign-up (browser speech synthesis).
- Voice-command panel using browser speech recognition where supported. This is command-based voice interaction, not a connected generative AI model.
- Local shop partnership requests; submissions remain pending until reviewed.
- Approved shop markers on the map.
- Admin partner review page at `/admin.html`.
- Installable PWA shell and service worker (HTTPS required outside localhost).

## Admin setup
Set an environment variable named `ADMIN_KEY` in the hosting provider. Open `/admin.html`, enter that key, and review pending shop requests. Never publish the key or put it in frontend source code.

## Important data and safety limitations
- OpenStreetMap is a community geographic database, not a live shade sensor. A mapped tree or shelter is a candidate, not proof of usable shade at a particular time.
- OSM access tags and boundaries can be missing or outdated. This build's existing tag-based filtering cannot guarantee that every restricted campus or compound is excluded. Treat unknown access as unverified; do not claim comprehensive military/school geofencing.
- Shop listings are only public after admin approval. A shop marker does not mean visitors may rest there unless the owner explicitly confirms that and the business honours it.
- Voice commands use browser speech recognition and local command matching. A true conversational AI assistant requires an AI provider, server-side API key, rate limits and privacy controls.
- Demo accounts and shop requests are stored in a local JSON file. For production, use a managed persistent database (e.g. PostgreSQL) and secure session storage. A free ephemeral filesystem may lose data on redeploy.
- Map tiles, geocoding, OSM discovery and routing depend on third-party services and internet availability. Do not promise 100% uptime or coverage.

## Deploy on Render
Create a **Web Service** from the GitHub repository:
- Build command: `npm install`
- Start command: `npm start`
- Environment variable: `ADMIN_KEY` = a long random secret
- Use a persistent disk for the `data` directory if keeping JSON storage temporarily. A managed database is recommended before real public launch.
- Use HTTPS for geolocation, speech and PWA installation.

## App conversion
The included PWA can be installed from a supported browser. For a store-distributed Android app, package the tested HTTPS PWA using a trusted Android Trusted Web Activity workflow. Keep app signing keys private. iOS distribution requires a separate iOS build and Apple developer account.

## Version 3.2 — welcome-first interface

The first screen is now a dedicated landing page. Visitors see the welcome experience before the map. The map opens only after selecting **Explore the shade map**, or after successful sign-in/account creation. Opening the map as a guest does not trigger an account modal. Sign in and Create account are available from the welcome page navigation.

### Local run

```bash
npm start
```

Open `http://localhost:3000`. Test the welcome page first, then select Explore the shade map. Test Sign in and Create account separately. The app remains usable as a guest for map discovery.

Note: the welcome-page visual map is an illustrative design element; actual shade candidates are loaded from the live OpenStreetMap-based discovery backend after entering the interactive map. Candidate data is not field verification of shade or access.
