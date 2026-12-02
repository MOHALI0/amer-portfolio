# Amer Saleh Al Sedran — Architecture Portfolio

Dual architectural portfolio system for **Amer Saleh Al Sedran** (Fourth-Year Architecture Student, Najran University — College of Engineering):

1. **Interactive Portfolio Website** — Built with Next.js 15, React 19, TypeScript, and Tailwind CSS.
2. **Print-Ready Architectural Monograph PDF** — 9-page A4 Landscape (`297mm × 210mm`) portfolio exported to [`Amer_Saleh_Al_Sedran_Portfolio.pdf`](./Amer_Saleh_Al_Sedran_Portfolio.pdf).

---

## Visual System

- **Primary Background:** `#F5F5F5` (Gallery Alabaster)
- **Secondary Surface:** `#F2EAD3` (Warm Cream / Parchment)
- **Hairline Borders & Accents:** `#DFD7BF` (Muted Sand / Travertine)
- **Primary Typography & Dark Blocks:** `#3F2305` (Deep Espresso / Dark Timber)
- **Typography:** *Cormorant Garamond* (editorial display) + *Plus Jakarta Sans* (body & tabular specifications)

---

## Featured Academic Works

### 01 — AI in Najran (Future School Campus)
- **Studio:** Architectural Design 02 (`Design No: 2`) · Supervisor: Dr. Omar Humaidan
- **Location:** Al Rawdah District, East Najran, Saudi Arabia (Northwest / Qibla alignment)
- **Includes:** 12 exterior/campus 3D renders plus extracted CAD Ground Floor Plan (`1:200`), Site Plan (`1:400`), Longitudinal Section A–A (`1:200`), Cross Section B–B (`1:200`), North & West Elevations (`1:200`), and Urban Context analysis.

### 02 — OMNI (Najran Conference Center)
- **Studio:** Architectural Design 03 (`Design 3`, May 2026) · Supervisor: Dr. Shukri Elbellahy
- **Location:** Najran, Saudi Arabia (`17.5504351° N, 44.2783161° E`)
- **Includes:** 8 4K exterior renders plus Ground Floor Plan (`1:200`), Master Site Plan (`1:400`), 4-Step Massing Development diagrams, Structural Axonometric, Sections A–A & B–B (`1:200`), North & East Elevations (`1:200`), Site Context, and Solar Path study.

---

## Local Development & PDF Generation

```bash
# Install dependencies
npm install

# Run interactive portfolio locally at http://localhost:3000
npm run dev

# Build for production
npm run build

# Regenerate Amer_Saleh_Al_Sedran_Portfolio.pdf (requires Google Chrome / Edge)
npm run generate:pdf
```

> **Note:** `first_project_school/البوستر.pdf` (`295.4 MB`) is excluded via `.gitignore` to comply with GitHub's 100 MB file size limit. All architectural plates extracted from it are committed in `public/images/school/`.
