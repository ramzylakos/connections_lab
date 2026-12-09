# Sand Sandbox (multiplayer)

A shared falling-sand world. Everyone drops sand or concrete blocks into the same world, and the wind is shared. Each person picks their own tool.

The simulation runs on the Node server; browsers send what you did and draw what comes back (Socket.IO).

## Run locally

```bash
npm install
npm start
```

Open http://localhost:3000 in two or more tabs.

## Controls

- **SAND / CONCRETE**: pick your own tool (only affects you).
- **Sand**: click and drag.
- **Concrete**: click to drop a 2x2 block (faint outline shows where).
- **WIND**: toggles the shared wind for everyone. It also gusts on its own now and then.
- **Pan** the world: arrow keys (or A/D), mouse wheel, or right-mouse drag.

## Deploy on Railway

1. Push this folder to a GitHub repo.
2. In Railway: **New Project -> Deploy from GitHub repo** and pick it. Railway detects Node and runs `npm start`.
3. In the service: **Settings -> Networking -> Generate Domain**.
4. Optional: **Settings -> Healthcheck Path** = `/health`.

Notes:

- Run **one instance** (don't scale replicas). The world lives in that process's memory, so a redeploy or restart clears it.
- `PORT` is set by Railway automatically.

## Settings (environment variables, all optional)

| Variable     | Default | Meaning                                         |
|--------------|---------|-------------------------------------------------|
| `WORLD_COLS` | 1600    | World width in cells (100-4000)                 |
| `WORLD_ROWS` | 80      | World height in cells (20-400)                  |
| `AUTO_WIND`  | on      | Set to `false` to stop random gusts             |

Simulation tuning (wind timing, block fall speed, and so on) is at the top of `simulation.js`.

## Files

- `server.js`: Express + Socket.IO server, game loop, input validation and rate limits
- `simulation.js`: the sand, concrete and wind simulation (no networking)
- `public/index.html`, `public/sketch.js`: the p5 client
