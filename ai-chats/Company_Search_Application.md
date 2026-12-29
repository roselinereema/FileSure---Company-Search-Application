# Company Search Application

## You

Project: FileSure – Smart Company Search Application

Act as a senior React developer and UI/UX designer. Build a complete, production-quality, responsive company search web application based on the requirements below.

I want you to CREATE THE COMPLETE PROJECT directly in my workspace, including all folders, files, components, CSS and working functionality.

Do not just explain the code or provide snippets. Generate the actual files and make the application runnable.

1. Project Objective

Build a smart company search application for FileSure (filesure.in).

The application should allow users to search through a dataset of 600 fictional Indian companies, even when they enter:

- Incorrect spellings.
- Partial company names.
- Previous company names.
- Company registration numbers.
- Similar company names.

The application should help users identify the correct company easily.

2. Dataset

I will provide a CSV file named companies.csv.

It contains 600 company records and these seven columns:

1. company_number
2. name
3. old_name
4. state
5. incorporated
6. status
7. paid_up_capital_inr

Place the CSV file inside the public folder.

IMPORTANT:

- Read the actual CSV file dynamically.
- Do not create dummy company records.
- Do not hardcode company information.
- Do not modify the original dataset.
- Handle CSV loading errors.
- Handle missing or invalid values gracefully.
- Verify that all 600 records load correctly.

Use PapaParse for CSV parsing.

3. Technology Stack

Use:

- React.js
- Vite
- JavaScript (not TypeScript)
- HTML5
- CSS3
- Fuse.js for fuzzy searching
- PapaParse for CSV parsing
- Lucide React for icons

Do not use a backend, database, authentication system or paid API. This application should work entirely on the frontend using the provided CSV dataset.

4. Core Functional Requirements

A. Smart Search

Create a prominent search bar that supports:

- Current company name.
- Partial company name.
- Incorrect spelling and typos.
- Previous company name.
- Company registration number.

Use Fuse.js for fuzzy searching.

Search across:

- name
- old_name
- company_number

Configure fuzzy search carefully and test it against the actual dataset.

The application should:

- Rank the most relevant matches first.
- Show a match score or relevance indicator only if it can be explained meaningfully.
- Highlight the matched company name or previous name.
- Avoid excessive irrelevant results.
- Allow users to clear their search easily.
- Handle uppercase and lowercase input.
- Ignore unnecessary leading and trailing spaces.

Company registration numbers should also support exact and partial matching.

B. Company Results

Display results in attractive, readable company cards.

Each card must show:

- Company name.
- Company registration number.
- Previous company name, when available.
- State.
- Incorporation date.
- Company status.
- Paid-up capital in INR.

Use status badges:

- Active: green.
- Amalgamated: neutral blue.
- Strike Off: red or muted.
- Under Liquidation: orange.

Show enough information to distinguish companies with similar names.

Do not assume companies with similar names are the same company. Use company_number as the unique identifier.

C. Filters

Implement two functional filters:

1. State filter.
2. Company status filter.

Requirements:

- Populate filter options dynamically from the CSV.
- Include an All States option.
- Include an All Statuses option.
- Allow search and filters to work together.
- Add a Clear Filters option.
- Update results immediately when a filter changes.

D. Search States and Error Handling

Implement attractive and helpful UI states for:

1. Initial page before searching.
2. Loading CSV data.
3. No matching results.
4. Invalid or extremely long input.
5. CSV loading failure.
6. No results after applying filters.

For no results, show:
"No companies found. Try checking your spelling or searching with a shorter company name."

Give helpful suggestions rather than showing a blank screen.

E. Additional Usability Features

Implement:

- Total company count.
- Number of matching results.
- Clear search button.
- Responsive layout.
- Smooth but subtle interactions.
- Accessible buttons and inputs.
- Keyboard-friendly search.
- Proper loading indicators.

Do not add unnecessary features that are outside the assignment.

5. UI/UX Design Requirements

Create a premium, modern, professional company-information portal.

Design inspiration:

- Professional financial information platforms.
- Modern SaaS dashboards.
- Clean business directory websites.

Design direction:

- White or very light background.
- Dark navy headings.
- Subtle grey borders.
- Purple or blue accent colour.
- Green for active status.
- Modern typography.
- Consistent spacing.
- Rounded cards.
- Soft shadows.
- Simple line icons.

Header

Create a clean header containing:

- FileSure logo or text branding.
- Company Search navigation label.
- A small professional description.

Hero Section

Display:

"Find the right company."

Subtitle:

"Search Indian company records using company names, previous names or registration numbers."

Include a large, prominent search bar.

Search and Filter Section

Place:

- Search bar.
- State dropdown.
- Status dropdown.
- Clear filters action.

Results Section

Display:

- Results count.
- Company cards.
- Relevant company information.
- Helpful empty states.

The interface must look polished and professional, not like a basic college assignment.

Do not overload the page with unnecessary animations or colours.

6. Responsive Design

The application must work properly on:

- Desktop.
- Laptop.
- Tablet.
- Mobile phones.

On smaller screens:

- Stack filters vertically.
- Make the search bar full width.
- Ensure company cards fit the screen.
- Avoid horizontal scrolling.
- Maintain readable text and buttons.

7. Recommended Project Structure

Create a clean and maintainable folder structure:

company-search/
│
├── public/
│   └── companies.csv
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── FilterPanel.jsx
│   │   ├── CompanyCard.jsx
│   │   ├── ResultsSection.jsx
│   │   ├── EmptyState.jsx
│   │   └── LoadingState.jsx
│   │
│   ├── hooks/
│   │   └── useCompanies.js
│   │
│   ├── utils/
│   │   ├── searchUtils.js
│   │   └── formatUtils.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── ai-chats/
│   └── README.md
│
├── index.html
├── package.json
├── README.md
└── .gitignore

You may adjust the structure if necessary, but keep the application modular and easy to understand.

8. Code Quality Requirements

- Use functional React components.
- Use React hooks appropriately.
- Avoid unnecessary code duplication.
- Separate search logic from UI components.
- Use meaningful variable and function names.
- Add comments for important logic.
- Handle errors properly.
- Do not leave placeholder functionality.
- Do not use fake or hardcoded search results.
- Ensure all buttons and filters work.
- Avoid unnecessary dependencies.

9. Testing Requirements

After implementation, test the following:

1. Search for an exact company name.
2. Search using a partial company name.
3. Search using an intentional spelling mistake.
4. Search using an old company name.
5. Search using a company registration number.
6. Search for companies with similar names.
7. Filter by state.
8. Filter by status.
9. Combine search and filters.
10. Clear search and filters.
11. Search for a nonexistent company.
12. Enter an extremely long search query.
13. Test the application on mobile dimensions.
14. Verify that all 600 CSV records load.

Fix any errors discovered during testing.

10. Run the Application

After creating the project:

1. Install all required dependencies.
2. Verify the CSV file is in the correct location.
3. Start the Vite development server.
4. Check the browser console for errors.
5. Verify the application works correctly.
6. Do not stop after generating the files.

The application must run using:

npm install
npm run dev

11. README and Deployment

Create a README.md containing:

- Project overview.
- Features.
- Technology stack.
- Folder structure.
- Installation instructions.
- How to run locally.
- Search implementation explanation.
- Deployment instructions for Vercel.

Make sure the project is ready for GitHub and Vercel deployment.

12. Final Instructions

Work directly in my current workspace.

First inspect the workspace and locate the provided CSV file. Copy it into public/companies.csv without changing its contents.

Then create the complete project.

Do not stop at planning or explanations. Implement the entire application, run it, test it and fix errors.

When finished, tell me:

1. What files you created.
2. What features are working.
3. What tests you performed.
4. Whether all 600 records loaded successfully.
5. How to start the application.
6. What I need to do next for GitHub and Vercel deployment.

IMPORTANT: I am a beginner with React, so keep the code understandable and explain the important technical decisions briefly. I will need to demonstrate and explain this project in a live technical interview.

## ChatGPT

I’ll inspect the workspace for the original CSV first, then build the app and test it against those records.

## ChatGPT

Please attach companies.csv here so I can copy it unchanged and verify all 600 records. The workspace and the earlier project ZIP both lack the CSV. I’ll continue building the app meanwhile.

## ChatGPT

The workspace was empty, and the earlier ZIP had only a placeholder in `public/`. I’ve requested the CSV and will keep building. I’ll use the missing file to test the error and retry flow without inventing company records.

## ChatGPT

The CSV loader and search logic are in place. Exact matches come first, followed by prefixes and partial matches. Registration numbers use literal matching so a typo can’t quietly point to a different company.

## ChatGPT

The interface now has live search, dynamic filters, company cards and a retry button. I’ll check the desktop and mobile layouts in Chromium and test how the app handles invalid input and failed downloads.

## ChatGPT

The production build passed. Chromium showed no console errors or horizontal scrolling at five widths from 320 to 1370 pixels. I spotted a clipped mobile placeholder and will shorten it. The real-data tests are written and will run when the CSV is present.

## ChatGPT

Four automated checks passed, including a search-ranking check using installed package names. The CSV-dependent suite is explicitly marked as skipped. I’ll package the project with setup instructions, deployment steps and a short interview walkthrough.

## ChatGPT

I've built the **FileSure – Smart Company Search Application** in your workspace using React, Vite and JavaScript.

### Download the complete project

[FileSure-company-search.zip](sandbox:/mnt/data/FileSure-company-search.zip)

**Important:** Your `companies.csv` file was missing from both the workspace and your previous project ZIP. Please upload it here so I can complete the dataset integration and verify all 600 records. I haven't generated any dummy company records.

## 1. Features implemented

- Premium responsive UI with custom skyline illustrations.
- Fuzzy search using Fuse.js.
- Current and previous company name search.
- Exact and partial registration number search.
- Matched text highlighting.
- Dynamic state and status filters.
- Company cards with all seven fields.
- Colour-coded status badges.
- Indian currency formatting.
- Loading, error and empty states.
- Keyboard accessibility and clear search functionality.

## 2. Project files

The ZIP includes the complete modular project, containing:

| Folder or file | Purpose |
|---|---|
| `public/` | Original CSV location and logo |
| `src/components/` | Seven reusable React components |
| `src/hooks/` | CSV loading and retry logic |
| `src/utils/` | Search, parsing and formatting logic |
| `src/App.jsx` | Main application |
| `src/App.css` | Responsive styling |
| `tests/` | Automated tests |
| `ai-chats/README.md` | AI assistance documentation |
| `README.md` | Installation, interview and deployment guide |
| `package.json` | Dependencies and commands |

## 3. Testing results

| Test | Result |
|---|---|
| Dependency installation | ✅ Passed |
| Production build | ✅ Passed |
| Vite development server | ✅ Started |
| Browser console errors | ✅ None observed |
| Desktop, tablet and mobile layouts | ✅ Passed |
| Extremely long input | ✅ Passed |
| Invalid input and clear search | ✅ Passed |
| CSV failure and retry | ✅ Passed |
| Fuzzy search algorithm | ✅ Passed on non-company test data |
| Actual company searches and filters | ⏳ Awaiting CSV |
| All 600 records loaded | ⏳ Awaiting CSV |

## 4. How to run the application

Extract the ZIP, open the `company-search` folder in VS Code and place your original dataset at `public/companies.csv`.

Open the terminal and run:

```bash
npm install
npm run dev
```

Open **http://127.0.0.1:5173/**.

To run the automated tests:

```bash
npm test
```

## 5. GitHub and Vercel deployment

1. Create an empty GitHub repository named `company-search`.
2. Upload the project using the Git commands included in the README.
3. Open [Vercel](https://vercel.com/).
4. Import your GitHub repository.
5. Select Vite as the framework.
6. Use `npm run build` as the build command and `dist` as the output directory.
7. Click **Deploy**.

## 6. Interview explanation

You can explain the project like this:

> I developed a frontend-based company search application using React and Vite. I used PapaParse to read company records dynamically from a CSV file and Fuse.js to handle spelling mistakes and fuzzy searches. I prioritised exact matches and implemented dynamic state and status filters. Each company is identified using its unique registration number to distinguish companies with similar names. The application works entirely in the browser without requiring a backend or database.

**Next step — upload your `companies.csv` file here.** I'll integrate it unchanged, test the actual company searches and filters, verify all 600 records, and provide the final tested ZIP.

## You

📎 [Attached file: companies.csv — CSV, 60 KB]

## ChatGPT

I’ve received `companies.csv`. I’ll copy it unchanged into the project, verify the records and run the search and browser tests against the actual data.

## ChatGPT

All 600 records loaded with unique registration numbers. I found a search issue during testing. A nonexistent name ending in “Private Limited” returned 506 results because Fuse gave too much weight to the shared suffix. I’ll tighten that rule and add a regression test.

## ChatGPT

✅ **Your FileSure application is complete, tested and ready for deployment.**

I've integrated your original `companies.csv` without modifying its contents.

## Download the final project

**[FileSure-Complete.zip](sandbox:/mnt/data/FileSure-Complete.zip)**

This ZIP includes the complete React project, original CSV, source code, automated tests and README.

## 1. Dataset verification

| Company status | Records |
|---|---:|
| Active | 339 |
| Amalgamated | 91 |
| Strike Off | 85 |
| Under Liquidation | 85 |
| **Total** | **600** |

All 600 records loaded successfully, with 600 unique registration numbers.

## 2. Testing results

| Test | Result |
|---|---|
| Exact company name | ✅ Passed |
| Partial company name | ✅ Passed |
| Incorrect spelling | ✅ Passed |
| Previous company name | ✅ Passed |
| Registration number | ✅ Passed |
| Similar company names | ✅ Passed |
| State and status filters | ✅ Passed |
| Combined search and filters | ✅ Passed |
| Clear search and filters | ✅ Passed |
| Nonexistent company | ✅ Passed |
| Extremely long input | ✅ Passed |
| Mobile responsiveness | ✅ Passed |
| Production build | ✅ Passed |
| Browser console | ✅ No errors |

**13 automated tests passed, with zero failures and zero skipped tests.**

I also corrected a fuzzy-search issue that was returning irrelevant companies because they shared the words “Private Limited.”

## 3. How to run the project

1. Download and extract the ZIP.
2. Open the `company-search` folder in VS Code.
3. Open the terminal using **Ctrl + `**.
4. Run:

```bash
npm install
npm run dev
```

5. Open the URL displayed in your terminal, usually http://127.0.0.1:5173/.

Your CSV is already included.

## 4. Search examples for your interview

Try these examples using your actual dataset.

| Search type | Enter this |
|---|---|
| Exact name | Chandika Textiles Private Limited |
| Partial name | Chandika |
| Spelling mistake | Chandka |
| Previous name | Everline Foods Pvt Ltd |
| Registration number | U63241UP2023PTC100000 |
| Partial registration number | 100000 |
| No results | Xyzzy Private Limited |

## 5. Next steps

- Upload the project to GitHub.
- Deploy it on Vercel using the Vite framework preset.
- Add your shared ChatGPT conversation link to `ai-chats/README.md` if required by FileSure.
- Prepare to explain the search algorithm and React components during your interview.

The complete GitHub and Vercel instructions are included in the README.

**Use this latest ZIP for your submission.** It contains your actual dataset and all the tested improvements.