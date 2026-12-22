SAYAN-BUG-WEB repaired safe lab build

WHAT WAS PRESERVED
- Original public login/dashboard pages, images, audio, and branding assets.
- Original page files remain in public/.

WHAT CHANGED
- Replaced the original backend with a minimal isolated Express lab server.
- Removed the Baileys GitHub SSH dependency.
- Disabled legacy /sy, /sy2, /sy3 and /sygc message-action endpoints.
- Pairing/connect endpoints return an explicit not-implemented response.
- Added /lab with bounded input validation, health and event monitoring.
- No live WhatsApp messages are sent.

RUN LOCALLY / PERSISTENT NODE HOST
1. Install Node.js 20 or later.
2. Run: npm install
3. Run: npm start
4. Open http://localhost:3000/lab

VERCEL
This backend is a long-running Express server and is not a WhatsApp-session host on Vercel.
For a Vercel-only static frontend, set the output directory to public, but API features
will require a separately hosted persistent backend and a reviewed API integration.

PHONE-ONLY GITHUB STEPS
1. Extract this ZIP on your phone.
2. In GitHub, open your SAYAN repository and upload the extracted project contents.
3. Ensure package.json, server.js, README-MOBILE.txt and public/ are at repository root.
4. Commit to the branch connected to your Node hosting provider.
5. Set the start command to: npm start
6. Do not upload real session credentials or .env files.

SECURITY NOTE
The original crash/freeze/invisibility/group-disruption routines were not copied into this build.
The lab tests input handling locally and does not target WhatsApp or other users.
