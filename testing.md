# World Explorer – Testing Documentation

## 1. Introduction

This document presents the test cases conducted for the World Explorer web application. The purpose is to verify that the application's main features work as expected, including country data retrieval, country display, pagination, navigation, API caching, and fallback handling.

## 2. Test Environment

| Component | Technology |
|---|---|
| Backend | Laravel 13 |
| Frontend | React 19 |
| Integration | Inertia.js |
| Database | PostgreSQL 18 |
| Styling | Tailwind CSS |
| External API | REST Countries API v5 |
| Development Environment | Localhost |

## 3. Test Cases

### A. Country Data and Display

| Test ID | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC-01 | Open the World Explorer homepage. | The application redirects to the countries page. | The homepage successfully redirects to the countries page. | Passed |
| TC-02 | Load the countries page. | Country information is retrieved and displayed. | Country information is successfully displayed. | Passed |
| TC-03 | View a country card. | The card displays available country information, including its name, flag, population, capital, and region. | Country cards display the available information. | Passed |
| TC-04 | View countries grouped by region. | Countries are organized according to their respective regions. | Countries are successfully grouped by region. | Passed |

### B. Pagination and Navigation

| Test ID | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC-05 | Navigate to the next page. | The application displays the next set of countries. | The next page loads successfully. | Passed |
| TC-06 | Navigate to the previous page. | The application returns to the previous set of countries. | The previous page loads successfully. | Passed |
| TC-07 | Navigate using the application header. | The navigation link opens the appropriate page. | The Explore navigation works successfully. | Passed |

### C. API Integration and Error Handling

| Test ID | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC-08 | Retrieve country data through the REST Countries API. | Laravel successfully requests and processes API data. | The API successfully returns country data. | Passed |
| TC-09 | Load a previously cached API response. | Cached data is returned without requiring another full API request. | Cached data loads successfully. | Passed |
| TC-10 | Simulate an API failure. | The application uses previously saved fallback data when available. | Country data remains available using the fallback cache. | Passed |
| TC-11 | Load the application when API data is unavailable and no fallback exists. | The application handles the unavailable data without exposing a raw server error. | Not yet tested. | Pending |

### D. Performance Testing

| Test ID | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC-12 | Measure backend service execution without cache. | The application retrieves data from the external API. | 1,129.66 ms recorded. | Passed |
| TC-13 | Measure backend service execution with cache. | The application retrieves previously cached data more quickly. | 66.96 ms recorded. | Passed |

****Performance Result:****

- Before optimization: 1,129.66 ms
- After optimization: 66.96 ms
- Performance improvement: Approximately 94.07%

Note: These measurements represent backend service execution time, not total browser page-load time.

## 4. Features Pending Testing

The following requirements still need implementation or verification before their test cases can be marked as passed.

| Test ID | Test Scenario | Expected Result | Status |
|---|---|---|---|
| TC-14 | Register a new user. | A new user account is successfully created. | Pending |
| TC-15 | Log in using valid credentials. | The user is authenticated and redirected appropriately. | Pending |
| TC-16 | Log in using invalid credentials. | The application displays an appropriate validation error. | Pending |
| TC-17 | Log out of an authenticated account. | The user's session is terminated. | Pending |
| TC-18 | Access a protected page without authentication. | The application redirects the visitor to login. | Pending |
| TC-19 | Create a user-specific record. | The record is saved successfully. | Pending |
| TC-20 | Edit a user-specific record. | The record is updated successfully. | Pending |
| TC-21 | Delete a user-specific record. | The record is deleted successfully. | Pending |

## 5. Conclusion

The initial testing confirms that the main country exploration features work as expected. Country data retrieval, regional grouping, pagination, caching, and fallback handling have been tested successfully.

Performance testing also demonstrates a significant reduction in backend service execution time after caching was implemented.

Authentication, authorization, and user-specific CRUD operations remain pending implementation and testing. These features will undergo further testing once their development is completed.
