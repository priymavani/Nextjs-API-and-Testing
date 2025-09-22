
# Next.js API and Testing Project

## Overview

This project is a Next.js API server for querying company data, with Playwright-based automated tests. The API provides endpoints for filtering, counting, and listing companies by various criteria.

## API Endpoints

### 1. `/api/companies/count`
- **Method:** GET
- **Purpose:** Returns the total number of companies. Supports filtering by `name`, `location`, and `skill`.
- **Example:** `/api/companies/count?name=Microsoft`

### 2. `/api/companies/top-paid`
- **Method:** GET
- **Purpose:** Returns companies sorted by highest base salary. Supports `limit` query param (default: 5, max: 50).
- **Example:** `/api/companies/top-paid?limit=10`

### 3. `/api/companies/by-skill/[skill]`
- **Method:** GET
- **Purpose:** Lists companies requiring a specific skill (case-insensitive).
- **Example:** `/api/companies/by-skill/DSA`

### 4. `/api/companies/by-location/[location]`
- **Method:** GET
- **Purpose:** Lists companies located in a specific city (case-insensitive).
- **Example:** `/api/companies/by-location/Hyderabad`

### 5. `/api/companies/headcount-range`
- **Method:** GET
- **Purpose:** Lists companies with headcount in a given range. Query params: `min`, `max`.
- **Example:** `/api/companies/headcount-range?min=1000&max=5000`

### 6. `/api/companies/benefit/[benefit]`
- **Method:** GET
- **Purpose:** Lists companies offering a specific benefit (case-insensitive, partial match).
- **Example:** `/api/companies/benefit/Insurance`

## Automated Test Cases

Tests are written in Playwright (`src/tests/api.spec.js`) and cover:

- **Count API:** Checks total count, filtering by name, and non-existing companies.
- **Top Paid API:** Checks default and custom limits, and salary sorting.
- **By Skill API:** Checks skill filtering, case insensitivity, and empty results.
- **By Location API:** Checks location filtering, case insensitivity, and empty results.
- **Headcount Range API:** Checks min/max filtering, invalid input handling.
- **Benefit API:** Checks benefit filtering, case insensitivity, partial matches, and empty results.

Run tests with:
```bash
npm test
```

## Setup

Install dependencies:
```bash
npm install
```

Start development server:
```bash
npm run dev
```
