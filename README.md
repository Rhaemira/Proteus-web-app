# Proteus 8 Professional — ISIS Schematic Capture (macOS & Browser Edition)

An interactive **Proteus 8.13 ISIS Schematic Capture & Digital Logic Simulator** built with React, TypeScript, Vite, and HTML5 Canvas—designed to run natively on **macOS** and in any modern web browser without Windows virtualization.

---

## Screenshots

### Main Schematic Workbench & Live Counter Simulation
![Main Schematic Workbench](docs/screenshots/01-main-workbench.png)

### ISIS Pick Devices Dialog (`Schematic Model *.MDF` & `PCB Preview`)
![ISIS Pick Devices Dialog](docs/screenshots/02-pick-devices.png)

### RTL Transistor Gates (`2N2222`) & TTL (`7400`/`7404`) vs CMOS (`4011`) Virtual Meters
![RTL NPN Gates and TTL vs CMOS Meters](docs/screenshots/03-rtl-ttl-cmos-meters.png)

### 8-Bit Cascaded Magnitude Comparator (`2× 7485`) & 2-Bit Equality Comparator (`7486` + `7432`)
![8-Bit 7485 and 2-Bit 7486/7432 Comparators](docs/screenshots/04-comparators-7485.png)

### Sequential Flip-Flop & Oscilloscope Capture
![74LS74 Flip-Flop and Oscilloscope](docs/screenshots/05-oscilloscope-timing.png)

---

## Key Features

- **Authentic Proteus 8 ISIS Interface**:
  - Classic `#dfe2e8` toolbar chrome, `#ece8d5` millimeter grid sheet with A–D / 1–4 border zones and title block, live Overview Window minimap, Object Selector (`P` / `L`), and simulation transport bar (`F12`).
  - Zoom to Cursor (mouse wheel / trackpad), Pan (`Middle-click` or Pan tool), Zoom to Area, Zoom to Entire Sheet, Pin Logic Squares, and Wire Logic Color animation (`#dc2626` HIGH / `#2563eb` LOW / `#16a34a` Float).
- **85+ Components & ICs**:
  - **Logic Gates**: `AND`, `AND_3`, `OR`, `OR_3`, `NOT`, `BUFFER`, `NAND`, `NAND_3`, `NOR`, `XOR`, `XNOR`
  - **74xx / 74LS / CMOS 4000 ICs**: `7400`, `7404`, `7408`, `7432`, `7485`, `7486`, `74138`, `74147`, `74153`, `74155`, `4011`, `4077`, `74LS00`..`74LS266`, DIP-14 packages (`74LS00N`..`74LS86N`)
  - **Flip-Flops, Counters & Decoders**: `JKFF`, `74LS74`, `74LS76`, `DTYPE`, `SRLATCH`, `74LS90`, `74LS93`, `74LS161`, `74LS47`, `74LS48`, `74LS138`, `74LS147`, `74LS85`
  - **Transistors & Passives**: `2N2222`, `NPN` (RTL NOT/NOR switching), `RES` (`330Ω`, `4.7k`, `10k`, custom values)
  - **Interactive I/O & Displays**: `LOGICSTATE`, `LOGICPROBE`, `LOGICPROBE (BIG)`, `VOLTAGE PROBE`, `LED-RED/GREEN/YELLOW/BLUE`, `7SEG-COM-ANODE`, `7SEG-COM-CAT-GRN`, `7SEG-BCD`, `SWITCH`, `BUTTON`
  - **Virtual Instruments & Terminals**: `OSCILLOSCOPE`, `LOGIC ANALYSER`, `COUNTER TIMER`, `PATTERN GENERATOR`, `DC VOLTMETER`, `DC AMMETER`, `VIRTUAL TERMINAL`, `I2C DEBUGGER`, `DCLOCK`, `DC`, `DPULSE`, `DPATTERN`, `POWER`, `GROUND`, sheet ports.
- **Built-In Lab Samples (`Samples` Menu)**:
  - `74147` 10-to-4 Priority Encoder with `10k` pull-ups & switches
  - Full Adder (`XOR`, `AND`, `OR_3`) with `10k` pull-ups & switches
  - `74138` Full Adder & `74155` Dual 2×4 wired as 3×8 Decoder
  - `74153` Dual 4×1 Multiplexer Full Adder
  - Cascaded 8-bit `2× 7485` + 2-bit `7486`/`7432` Comparators
  - `2N2222` NPN RTL NOT/NOR + `7404` LED `VOH` + `7400` TTL vs `4011` CMOS meters
  - Mod-10 Binary Counters (`7408` + `JKFF` + `74LS47` & `74LS90` + `74LS48`)
  - 7-Gate Verification Workbench & `74LS74` Oscilloscope Lab

---

## Quick Start on macOS

> **Brand new to Terminal or web development?** Follow the detailed beginner guide in **[`docs/MACOS_AND_GITHUB_GUIDE.md`](docs/MACOS_AND_GITHUB_GUIDE.md)**.

### 1. Prerequisites
Install **Node.js (LTS)** from [nodejs.org](https://nodejs.org) (this automatically installs `npm`).

### 2. Install & Run
Open **Terminal** in the project folder and run:

```bash
npm install
npm run dev
```

Then open **`http://localhost:3000`** in Chrome, Safari, or Edge.

### 3. Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the local development server on port `3000` |
| `npm test` | Runs the logic simulation & geometry unit test suite |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npm run build` | Creates a production build in `dist/` |

---

## Essential Shortcuts

| Key | Action |
| --- | --- |
| `P` | Open **Pick Devices** catalog |
| `F12` / `Space` | Run / Pause simulation |
| `Esc` | Cancel current wire / return to Selection Mode |
| `+` / `-` | Rotate selected or active device 90° |
| `Scroll Wheel` | Zoom in / out around cursor |
| `Middle-Drag` / `Pan` | Pan across schematic sheet |
| `Del` / `Backspace` | Delete selected components or wires |
