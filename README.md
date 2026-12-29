# BhashaKit — Case Study No. 148
## Multilingual E-Commerce Localization Platform (8 Indian Languages) + Complete SEPM Package

BhashaKit is an academic Software Engineering & Project Management (B.Tech CSE Semester III) case study backed by a working, interactive React + TypeScript web application.

### Official Case Study Baseline
- **Language Expansion**: English & Hindi (2 baseline) → + Marathi, Tamil, Telugu, Bengali, Kannada, Gujarati (**8 total**)
- **Interface Strings**: 14,000 strings × 6 languages = 84,000 strings @ 1,500 strings/translator-day = **56.00 translator-days**; 30% review = **16.80 reviewer-days**
- **Product Descriptions**: 20,000 top products × 6 languages = 120,000 descriptions (MT + human review @ 150/reviewer-day) = **800.00 reviewer-days**
- **Checkout Objective**: Regional checkout completion must remain within **5%** of the Hindi baseline
- **Release Cadence**: **2-week** application release cycle (10 working days)

### Repository Structure
- `frontend/` — React + TypeScript + Vite + Tailwind CSS + Recharts + Mermaid web application (10 modules)
- `documentation/` — `Complete_Report.docx`, `Complete_Report.pdf`, `SRS.docx`, `UML_Package.docx`, `Project_Plan.docx`, `Estimation_Sheet.docx`, `Test_Plan.docx`, `Risk_Register.docx`
- `diagrams/` — Mermaid (`.mmd`), PlantUML (`.puml`), and PNG renders for all 5 UML diagrams (`use_case`, `class`, `sequence`, `activity`, `state`)
- `estimation/` — `Estimation.xlsx` (live Excel formulas)
- `presentation/` — `BhashaKit_Presentation.pptx` (13-slide viva deck)
- `screenshots/` — Architecture & schedule visual renders (`gantt_cpm_chart.png`, `effort_breakdown_chart.png`)

### Running the Web Application
```bash
cd frontend
npm install
npm run dev
```
