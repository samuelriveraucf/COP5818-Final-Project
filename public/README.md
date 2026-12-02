# Personal Budget Tracker

## Overview

The Personal Budget Tracker is a simple FinTech web application that allows users to record expenses and calculate total spending.

## Features

- Add expenses
- View saved expenses
- Calculate total spending
- Persistent SQLite storage
- Input validation

## Technologies

- HTML
- JavaScript
- Node.js
- Express
- SQLite

## Installation

1. Install Node.js

2. Install dependencies:

npm install

3. Start the application:

node server.js

## URLs

Main Application:

http://localhost:3000/test

View Expenses:

http://localhost:3000/expenses

View Summary:

http://localhost:3000/summary

## Financial Calculation

The application stores money as integer cents.

Example:

Coffee = $5.00

Lunch = $10.00

Total = $15.00

## Database

SQLite database file:

budget.db

## Known Limitations

- No edit feature
- No delete feature
- Single-user application