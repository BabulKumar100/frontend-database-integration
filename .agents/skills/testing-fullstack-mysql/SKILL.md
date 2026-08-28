---
name: testing-fullstack-mysql
description: How to stand up and end-to-end test the frontend-database-integration app (Vite frontend + Express backend + MySQL 8) on a fresh Linux VM, including known environment gotchas.
---

# Testing frontend-database-integration end-to-end

## Services and ports
- backend: `backend/` → `node server.js`, listens on `http://localhost:3000`, single endpoint `POST /api/add-user` with `{name, email}`.
- frontend: `frontend/` → `npm run dev`, serves `http://localhost:5173`.
- DB: MySQL 8, database `mydatabase`, table `users(id, name, email)`.

## Setup (verified)
```bash
sudo DEBIAN_FRONTEND=noninteractive apt-get install -y mysql-server
sudo service mysql start           # note: `systemctl` is not usable in this container-like VM
sudo mysql -e "ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY '<pw>'; FLUSH PRIVILEGES;"
mysql -uroot -p<pw> -e "CREATE DATABASE IF NOT EXISTS mydatabase; USE mydatabase; \
  CREATE TABLE IF NOT EXISTS users (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL, email VARCHAR(100) NOT NULL);"

# backend/.env is gitignored — create it:
printf 'PORT=3000\nDB_HOST=localhost\nDB_USER=root\nDB_PASSWORD=<pw>\nDB_NAME=mydatabase\n' > backend/.env
(cd backend && npm install && node server.js &)
(cd frontend && npm install && npm run dev &)
```

## Environment gotchas
- **Vite 8 / rolldown native binding missing.** `npm run dev` may die with
  `Cannot find native binding ... @rolldown/binding-linux-x64-gnu`. A plain reinstall does not
  always fix it. Workaround that worked: install the optional dep explicitly at the exact
  rolldown version (`node -p "require('./node_modules/rolldown/package.json').version"`), e.g.
  `npm install --no-save @rolldown/binding-linux-x64-gnu@<version>`. Similar native-binding
  failures may appear for esbuild/swc — the same explicit-install trick usually applies.
- Node 20.18 triggers a Vite "requires 20.19+" warning but the dev server still starts.
- The DISPLAY for computer-use is `:0`, not `:1`.

## Showing MySQL output in a recording
Open a GUI terminal beside Chrome so `SELECT * FROM users;` is captured on video:
```bash
DISPLAY=:0 x-terminal-emulator &          # Konsole; ctrl+shift+plus enlarges the font
DISPLAY=:0 wmctrl -l -G                   # coordinates are REAL pixels (e.g. 1600x1200), not the 1024x768 tool space
DISPLAY=:0 wmctrl -i -r <chrome_id> -e 0,0,0,980,1150
DISPLAY=:0 wmctrl -i -r <term_id>   -e 0,985,0,615,1150
```
Inside the `mysql>` prompt, run shell commands with `\! curl ...` — but do **not** append
`; echo`, the trailing text is fed back to MySQL and produces an ERROR 1064.

## UI facts to test against
- The page actually served at `:5173` is `frontend/index.html` (plain HTML form + `src/script.js`),
  **not** React `App.jsx`: index.html has no `<div id="root">` and never imports `/src/main.jsx`.
  If you are asked to test "the React app", verify which one renders before writing assertions.
- Selectors: `#name`, `#email`, button text "Submit Data", status text in `#responseMessage`.
- Success message text: `Data successfully added!` (green). Backend validation error text:
  `Name aur Email dono zaroori hain!`. Network failure text: `Server se connect nahi ho paya!`.
- Both inputs are `required`, so an empty field is blocked by the native browser bubble
  ("Please fill out this field.") and no request is sent — to exercise server-side validation
  you must call the API directly.

## Devin Secrets Needed
None. MySQL root password is chosen locally during setup.
