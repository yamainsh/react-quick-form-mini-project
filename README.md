# Movie Survey — React Quick Form Mini Project

A movie preference survey web application built with **Vite + React** and **Tailwind CSS**.

## Features

- Name and Email input fields with required & email format validation
- Favorite movie selection rendered dynamically from a `MOVIES` constant array via radio inputs
- Optional comment textarea
- Form validation with Thai error messages:
  - Name missing: `โปรดใส่ชื่อของคุณ`
  - Email missing: `โปรดใส่อีเมลของคุณ`
  - Invalid email format: `รูปแบบอีเมลไม่ถูกต้อง`
  - No movie selected: `กรุณาเลือกหนังที่คุณชอบ`
- Reset button to clear all inputs and validation states
- Summary view displaying submitted information with a button to start a new survey

## Project Structure

```text
src/
├── components/
│   ├── Header.jsx          # Gradient card header
│   ├── MovieOptions.jsx    # Renders selectable movie radio options
│   ├── ResultSummary.jsx   # Post-submission summary view
│   ├── SurveyForm.jsx      # Survey form layout and action buttons
│   ├── TextArea.jsx        # Reusable textarea input component
│   └── TextInput.jsx       # Reusable text input component with validation state
├── constants/
│   └── movies.js           # Movie list & initial form state constants
├── utils/
│   └── validation.js       # Pure email and form validation helpers
├── App.jsx                 # Application state & view orchestration
├── index.css               # Tailwind CSS entry point
└── main.jsx                # React root mount
```

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
