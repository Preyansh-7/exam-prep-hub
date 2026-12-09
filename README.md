# Exam Prep Hub (Netlify)

A modern, mobile-first **Exam & Study Hub** pre-loaded with **Network Security (NS)** — all **30 IMP Questions** (with Full Answer + Quick Revision toggle + tap-to-zoom diagrams) and **46 Interactive MCQs**.

## Features
- **Dynamic Exams & Subjects (`/admin.html`):** Add/remove exams, subjects, IMP Q&As, diagrams, and MCQs live (stored in **Netlify Blobs**).
- **Bulk Importer:** Paste dozens of MCQs or IMP questions at once in `/admin.html`.
- **Smart Study Reader:** Full Answer vs. Quick Revision toggle, Unit filters, Mastered progress bar, Bookmarking, Question Jumper (`Q1`–`Q30`), Dark/Light theme, and `A- / A+` font sizing.
- **Interactive MCQ Practice:** Instant green/red feedback, explanations, live score, and **Missed Only** retry mode.

## Deploy to Netlify
1. Push `C:\Users\preya\Downloads\NS\exam-prep-hub` to a GitHub repo.
2. Import the repo in **Netlify** (auto-detects `netlify.toml`, `public/`, and `netlify/functions/`).
3. Optional: Set `ADMIN_KEY` in **Site Settings -> Environment variables** (defaults to `admin1234` if omitted).
4. Open `/admin.html` to manage exams, subjects, IMPs, and MCQs!
