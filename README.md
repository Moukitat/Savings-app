# Savings Group — Play-to-Earn (Student Project)

## Overview
This is a simple web application created for learning purposes.  
It allows 12 students to form a savings group with 3 fixed tiers:

- **Tier 1**: 10,000 Naira — 5% weekly interest  
- **Tier 2**: 20,000 Naira — 10% weekly interest  
- **Tier 3**: 30,000 Naira — 20% weekly interest  

The app lets students join, earn weekly interest, and withdraw.

---

## Features
### ✔ Student Registration
- Enter student name  
- Choose a tier  
- Amount is filled automatically  
- Tier amount is validated  

### ✔ Dashboard
- Shows total members  
- Shows total capital saved  
- Shows current total value (capital + earned interest)  
- Shows interest for each student  

### ✔ Weekly Simulation
- "Simulate 1 Week": adds interest to capital  
- "Simulate 4 Weeks": runs 4 simulations  

### ✔ Withdraw
When a student withdraws:
- They receive **capital + interest of that week**  
- They are removed from the group  
- A new student can join  

---

## How to Use
1. Open `index.html` in any browser.  
2. Register students using the form.  
3. See all data in the dashboard table.  
4. Click “Simulate Week” to grow savings.  
5. Click “Withdraw” to remove a student and free a slot.  

---

## Project Files
- `index.html` — Layout  
- `styles.css` — Styling  
- `app.js` — Logic  

---

## Ideas to Improve
- Add localStorage saving  
- Add CSV export  
- Add login system  
- Convert to React + TypeScript  

---

This project is intentionally simple for a 3rd-year student level.
