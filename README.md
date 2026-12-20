# 🌍 World Explorer

**One Planet. Thousands of Stories.**

World Explorer is a full-stack web application that allows users to discover countries around the world through their flags, capitals, populations, and geographical regions.

The project uses the REST Countries API v5, Laravel, React, Inertia.js, and PostgreSQL to create an interactive country exploration experience.

---

## 1. Project Overview

World Explorer aims to make learning about countries more engaging by presenting country information as a journey of discovery.

Instead of simply displaying a directory of countries, the application organizes exploration around three narrative chapters:

1. **One World, Many Nations** – An introduction to the diversity of countries around the world.
2. **Discover the Continents** – Explore countries grouped by geographical region.
3. **Every Country Has a Story** – Discover individual country information, including its flag, capital, population, and region.

The application currently focuses on country exploration, with personal favorites and notes as potential future enhancements.

## 2. API Selection and Justification

**Selected API:** REST Countries API (Version 5)

**API Endpoint:** `https://api.restcountries.com/countries/v5`

The REST Countries API was selected because it provides information about countries, including:

- Country names
- National flags
- Capital cities
- Population
- Geographical regions

### Narrative Potential

The API supports the project's storytelling concept because every country represents a different part of the world with its own identity, geography, and population.

By organizing country information into geographical regions and presenting it through visual country cards, World Explorer transforms raw country data into an interactive learning experience.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| Laravel 13 | Backend development |
| React 19 | Frontend user interface |
| Inertia.js | Connects Laravel and React |
| PostgreSQL 18 | Database management |
| REST Countries API v5 | External country information |
| PHP | Backend programming |
| JavaScript | Frontend programming |
| Tailwind CSS 4 | Interface styling |
| Vite | Frontend development and asset bundling |
| Git and GitHub | Version control and collaboration |

## 4. Backend API Integration

The application retrieves country information through Laravel's HTTP Client.

The API integration is handled by:

`app/Services/CountryService.php`

The service performs the following operations:

1. Sends an HTTP request to the REST Countries API.
2. Authenticates using an API key stored in the environment configuration.
3. Retrieves country information.
4. Extracts the required response fields.
5. Returns country data and pagination metadata.

The controller is located at:

`app/Http/Controllers/CountryController.php`

It processes pagination requests, measures service execution time, and passes the retrieved information to the React page through Inertia.js.

The application retrieves the following API fields:

- `names.common`
- `codes.alpha_2`
- `flag.url_png`
- `flag.emoji`
- `flag.description`
- `capitals`
- `population`
- `region`

## 5. Caching and API Failure Fallback

World Explorer uses Laravel's Cache system to reduce unnecessary requests to the external API.

### Normal Cache

- **Duration:** 1 hour (3,600 seconds)
- **Purpose:** Reuse previously retrieved country data and reduce repeated API requests.

### Fallback Cache

- **Duration:** 24 hours (86,400 seconds)
- **Purpose:** Preserve the latest successfully retrieved country data in case the external API becomes unavailable.

If an API request fails, the application attempts to retrieve the previously saved fallback data.

If no fallback data exists, the service returns empty country and metadata arrays instead of allowing the API failure to crash the application.

### Why These Durations?

Country information generally does not change frequently. A one-hour cache provides a balance between data freshness and reduced API requests.

The 24-hour fallback allows the application to continue displaying previously retrieved information during temporary API interruptions.

## 6. Pagination

World Explorer implements server-side pagination through Laravel and the REST Countries API.

| Setting | Value |
|---|---|
| Countries per page | 25 |
| Current page | Determined by URL query parameter |
| Data offset | Calculated by Laravel |
| Total country count | Retrieved from API metadata |

Example routes:

- `/countries` – First page
- `/countries?page=2` – Second page
- `/countries?page=3` – Third page

The application uses the API's pagination metadata to determine the total number of countries and the last available page.

The React frontend provides Previous and Next navigation through Inertia.js.

## 7. Frontend Features

The frontend is built with React, Inertia.js, and Tailwind CSS.

### Main Features

- Narrative-style landing section.
- Country cards displaying flags and country information.
- Countries grouped by geographical region.
- Server-side pagination.
- Responsive page layout.
- Loading and empty-state messages.
- Flag emoji fallback when a flag image cannot load.
- Development sample data for frontend testing.

### Main Frontend Components

| Component or File | Responsibility |
|---|---|
| `AppLayout.jsx` | Shared application header, navigation, and footer |
| `CountryCard.jsx` | Displays individual country information |
| `Pagination.jsx` | Provides Previous and Next navigation |
| `Countries/Index.jsx` | Main country exploration page |
| `regions.js` | Groups countries by geographical region |
| `sampleCountries.js` | Provides sample data for development |

### Development Sample Data

The application includes 13 sample countries for frontend development.

Sample data is displayed only when all of the following conditions are met:

- The application is running in development mode.
- The backend returns no countries.
- The current page is the first page.

This allows the frontend to remain usable during development even when the API is unavailable.

**Important:** Sample countries are not live API results. To display real country data, configure a valid REST Countries API key in the local `.env` file.

## 8. Performance Optimization

Performance was evaluated by measuring the execution time of the country retrieval service in Laravel.

The measurements were collected using PHP's `microtime(true)` function and recorded in the Laravel application log.

### Performance Results

| Measurement | Without Cache | With Cache |
|---|---:|---:|
| Backend service execution time | 1,129.66 ms | 66.96 ms |
| External API request | Required | Not required on cache hit |

### Performance Improvement

The reduction in backend service execution time was approximately **94.07%**.

Calculation:

\[
\frac{1129.66-66.96}{1129.66}\times100
=94.07\%
\]

These measurements represent backend service execution time, not total browser page-load time.

## 9. Installation and Setup

### Prerequisites

Install the following software:

- PHP (compatible with Laravel 13)
- Composer
- Node.js and npm
- PostgreSQL
- Git
- Visual Studio Code (recommended)

### Step 1: Clone the repository

```bash
git clone https://github.com/Haruto444/World-Explorer.git
cd World-Explorer
```

### Step 2: Install dependencies

```bash
composer install
npm install
```

### Step 3: Configure environment variables

Copy the environment example:

**Windows Command Prompt:**

```cmd
copy .env.example .env
```

Generate the application key:

```bash
php artisan key:generate
```

Configure the database and API key in `.env`:

```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=world_explorer
DB_USERNAME=postgres
DB_PASSWORD=YOUR_DATABASE_PASSWORD

SESSION_DRIVER=file

REST_COUNTRIES_API_KEY=YOUR_API_KEY
```

**Important:**

- Obtain your own valid REST Countries API key.
- Never share your private API key publicly.
- Never commit your actual `.env` file to GitHub.
- The `.env` file is excluded through `.gitignore`.

### Step 4: Create the PostgreSQL database

Create a database named:

`world_explorer`

Make sure the database credentials in `.env` match your local PostgreSQL configuration.

### Step 5: Run migrations

```bash
php artisan migrate
```

### Step 6: Clear configuration and cache

After configuring your environment variables, run:

```bash
php artisan config:clear
php artisan cache:clear
```

### Step 7: Start the Laravel server

```bash
php artisan serve
```

### Step 8: Start the Vite development server

Open another terminal:

```bash
npm run dev
```

### Step 9: Open the application

Visit:

`http://127.0.0.1:8000`

## 10. Testing and Evaluation

The following test cases cover the implemented API integration, frontend functionality, and backend performance.

| Test Case | Expected Result | Status |
|---|---|---|
| Retrieve country data | Country information is displayed | Passed |
| API authentication | API accepts the configured key | Passed |
| Country pagination | Different pages display different countries | Passed |
| Dynamic country count | Total is retrieved from API metadata | Passed |
| Normal caching | Previously retrieved responses are reused | Passed |
| API failure fallback | Previously cached data remains available | Passed |
| Frontend navigation | Explore navigation works | Passed |
| Country card display | Country information and flags appear correctly | Passed |
| Previous and Next pagination | Users can navigate between pages | Passed |
| Production build | Vite successfully compiles the frontend | Passed |
| Backend performance | Cached retrieval is faster | Passed |

## 11. Challenges Encountered

During development, the team encountered several technical challenges:

- Migrating from the deprecated REST Countries v3.1 endpoint to v5.
- Configuring API key authentication.
- Resolving PHP SSL certificate verification issues.
- Configuring PHP PostgreSQL extensions.
- Connecting Laravel with React through Inertia.js.
- Implementing server-side pagination.
- Handling API failures through fallback caching.
- Measuring backend execution time and comparing cached and uncached requests.
- Coordinating backend and frontend changes through separate Git branches.
- Synchronizing and merging team contributions into the main branch.

These challenges were addressed through configuration adjustments, debugging, testing, and Git collaboration.

## 12. Team Contributions

| Member | Assigned Responsibilities |
|---|---|
| Dirk | Backend Development and API Integration |
| Jemicah | Frontend Development and UI/UX |
| Rheyan | Authentication, Quality Assurance and Documentation |

## 13. Repository Information

**GitHub Repository:** https://github.com/Haruto444/World-Explorer

**Main Branch:** `main`

**Project Title:** World Explorer – One Planet. Thousands of Stories.

---

*Developed as an IT 110 final project.*