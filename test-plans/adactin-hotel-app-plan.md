# Adactin Hotel Application - Basic Operations Test Plan

## Application Overview
**URL:** https://adactinhotelapp.com/  
**Test Credentials:**
- Username: anitha25m
- Password: anitha25m

**Application Type:** Hotel Booking System  
**Test Scope:** Basic operations including login, hotel search, booking, and logout  
**Date Created:** April 20, 2026

---

## Table of Contents
1. [Login Functionality Tests](#login-functionality-tests)
2. [Hotel Search Tests](#hotel-search-tests)
3. [Booking Flow Tests](#booking-flow-tests)
4. [User Account Tests](#user-account-tests)
5. [Security Tests](#security-tests)
6. [Test Execution Summary](#test-execution-summary)

---

## Login Functionality Tests

### Test Scenario 1: Login with Valid Credentials
**Priority:** CRITICAL  
**Test ID:** TC_LOGIN_001  
**Module:** Authentication

**Objective:** Verify that a valid user can successfully log into the application

**Assumptions:**
- User account exists in the system
- Application is accessible and loaded
- Browser cookies and cache are cleared

**Pre-conditions:**
- Navigate to https://adactinhotelapp.com/
- User is on the login page

**Steps:**
1. Observe the login page layout with Username and Password input fields
2. Enter username: "anitha25m" in the Username field
3. Enter password: "anitha25m" in the Password field
4. Click the "Login" button
5. Wait for page to load (maximum 5 seconds)

**Expected Outcome:**
- Login is successful
- User is redirected to the hotel search/dashboard page
- Welcome message or user greeting is displayed
- URL changes to reflect logged-in state
- No error messages appear

**Success Criteria:**
- Dashboard/search page loads successfully
- User can see search hotel form with all fields
- Session cookie is set
- User name/greeting is visible

**Failure Conditions:**
- Error message appears
- User remains on login page
- Application crashes or throws exceptions

---

### Test Scenario 2: Login with Invalid Credentials
**Priority:** HIGH  
**Test ID:** TC_LOGIN_002

**Objective:** Verify system prevents access with incorrect credentials

**Pre-conditions:**
- Navigate to https://adactinhotelapp.com/
- User is on the login page

**Steps:**
1. Enter username: "invalid_user"
2. Enter password: "wrong_password"
3. Click the "Login" button
4. Observe error message

**Expected Outcome:**
- Login fails
- Error message is displayed clearly
- User remains on the login page
- No sensitive information leaked

---

### Test Scenario 3: Empty Username Field
**Priority:** HIGH  
**Test ID:** TC_LOGIN_003

**Steps:**
1. Leave Username field empty
2. Enter password: "anitha25m"
3. Click the "Login" button

**Expected Outcome:**
- Form submission prevented
- Validation error appears for Username field
- User can retry login

---

### Test Scenario 4: Empty Password Field
**Priority:** HIGH  
**Test ID:** TC_LOGIN_004

**Steps:**
1. Enter username: "anitha25m"
2. Leave Password field empty
3. Click the "Login" button

**Expected Outcome:**
- Form submission prevented
- Validation error appears for Password field

---

### Test Scenario 5: Both Fields Empty
**Priority:** HIGH  
**Test ID:** TC_LOGIN_005

**Steps:**
1. Leave both Username and Password fields empty
2. Click the "Login" button

**Expected Outcome:**
- Form submission prevented
- Validation errors appear for both fields

---

## Hotel Search Tests

### Test Scenario 6: Search Hotels with Valid Parameters
**Priority:** CRITICAL  
**Test ID:** TC_SEARCH_001

**Objective:** Verify user can search for hotels with valid parameters

**Pre-conditions:**
- User is logged in
- User is on the search/dashboard page

**Steps:**
1. Select Location: "New York" (or available location)
2. Select Check-in Date: 5 days from today
3. Select Check-out Date: 10 days from today
4. Select Number of Rooms: 1
5. Select Number of Adults: 1
6. Select Number of Children: 0
7. Click the "Search" button
8. Wait for results to load

**Expected Outcome:**
- Search completes successfully
- Hotel results page displays
- Multiple hotels matching criteria are shown
- Each hotel shows: Name, Location, Rooms, Price per night, Select button

**Success Criteria:**
- Results load within 5 seconds
- Hotels match selected location
- Hotel information is complete
- Select button visible for each hotel

---

### Test Scenario 7: Search Hotels - Invalid Date Range
**Priority:** HIGH  
**Test ID:** TC_SEARCH_002

**Objective:** Verify system validates check-out date is after check-in date

**Steps:**
1. Select Location: "New York"
2. Select Check-in Date: 10 days from today
3. Select Check-out Date: 5 days from today (BEFORE check-in)
4. Click the "Search" button

**Expected Outcome:**
- Search is prevented
- Error message displayed
- User remains on search form

**Success Criteria:**
- Clear validation error appears
- Form not submitted
- User can modify dates and retry

---

### Test Scenario 8: Search with Different Sort Options
**Priority:** MEDIUM  
**Test ID:** TC_SEARCH_003

**Objective:** Verify hotel results can be sorted by different criteria

**Steps:**
1. Perform a valid hotel search
2. Select different sort options (Price, Name, Rating, etc.)
3. Observe results reorder

**Expected Outcome:**
- Results reorder based on selected sort
- Sorting is consistent and accurate
- Search parameters remain intact

---

### Test Scenario 9: Search with Multiple Rooms
**Priority:** MEDIUM  
**Test ID:** TC_SEARCH_004

**Steps:**
1. Select Location: "New York"
2. Select Check-in Date: 5 days from today
3. Select Check-out Date: 10 days from today
4. Select Number of Rooms: 3
5. Select Number of Adults: 4
6. Click "Search"

**Expected Outcome:**
- Search completes successfully
- Results show hotels with availability for 3 rooms

---

## Booking Flow Tests

### Test Scenario 10: Select Hotel from Search Results
**Priority:** CRITICAL  
**Test ID:** TC_BOOKING_001

**Objective:** Verify user can select a hotel and proceed to booking

**Pre-conditions:**
- User has completed a hotel search
- Search results are displayed

**Steps:**
1. Click the "Select" button for desired hotel
2. Wait for booking details page to load

**Expected Outcome:**
- Hotel is selected
- Booking details page displays
- Shows: Hotel name, address, dates, room details, price
- "Book Now" button is visible

---

### Test Scenario 11: Verify Booking Details
**Priority:** CRITICAL  
**Test ID:** TC_BOOKING_002

**Objective:** Verify booking details are displayed correctly

**Pre-conditions:**
- User is on booking confirmation page

**Steps:**
1. Review displayed booking details
2. Verify: Hotel name, address, location, check-in/check-out dates, rooms, adults, children, price
3. Verify total price calculation is correct

**Expected Outcome:**
- All details match search parameters
- Total price calculation is mathematically correct
- No validation errors

---

### Test Scenario 12: Complete Hotel Booking
**Priority:** CRITICAL  
**Test ID:** TC_BOOKING_003

**Objective:** Verify user can complete hotel booking successfully

**Pre-conditions:**
- User is on booking confirmation page
- All details are verified

**Steps:**
1. Fill in required personal information if needed (First Name, Last Name, etc.)
2. Click the "Book Now" button
3. Wait for confirmation page

**Expected Outcome:**
- Booking processed successfully
- Confirmation page displays
- Order ID/Booking Reference is generated and visible
- Shows: Hotel name, address, dates, total price, status (Confirmed)

**Success Criteria:**
- Confirmation page loads successfully
- Order ID is displayed
- All booking details match selection
- No error messages

---

### Test Scenario 13: Modify/Cancel Booking
**Priority:** HIGH  
**Test ID:** TC_BOOKING_004

**Objective:** Verify user can modify or cancel bookings

**Pre-conditions:**
- User has completed a booking

**Steps:**
1. Navigate to "My Bookings"
2. Locate booking using Order ID
3. Click "Modify" or "Cancel" option

**Expected Outcome:**
- Modification/cancellation processed
- Confirmation received
- Updated booking details displayed

---

## User Account Tests

### Test Scenario 14: View My Bookings
**Priority:** MEDIUM  
**Test ID:** TC_ACCOUNT_001

**Objective:** Verify user can view booking history

**Pre-conditions:**
- User is logged in
- User has completed at least one booking

**Steps:**
1. Navigate to "My Bookings"
2. Wait for page to load
3. Locate booking by Order ID or other filters

**Expected Outcome:**
- My Bookings page loads successfully
- Recent bookings appear in list
- Shows: Order ID, Hotel Name, Dates, Price, Status

---

### Test Scenario 15: Update User Profile
**Priority:** MEDIUM  
**Test ID:** TC_ACCOUNT_002

**Objective:** Verify user can update personal information

**Pre-conditions:**
- User is logged in
- User navigates to Account Settings

**Steps:**
1. Navigate to "My Profile" or "Account Settings"
2. Modify personal information fields
3. Click "Save" button

**Expected Outcome:**
- Profile updates successfully
- Confirmation message displayed
- Updated information is saved

---

## Security Tests

### Test Scenario 16: Logout Functionality
**Priority:** HIGH  
**Test ID:** TC_SECURITY_001

**Objective:** Verify user can successfully log out

**Pre-conditions:**
- User is logged in

**Steps:**
1. Locate the logout/sign-out button
2. Click logout button
3. Wait for redirect

**Expected Outcome:**
- User is logged out
- Redirected to login page
- Session terminated
- Cannot access protected pages without re-login

---

### Test Scenario 17: Session Timeout
**Priority:** MEDIUM  
**Test ID:** TC_SECURITY_002

**Objective:** Verify automatic logout on session timeout

**Pre-conditions:**
- User is logged in

**Steps:**
1. Log in with credentials
2. Navigate to a page
3. Wait for session timeout (typically 15-30 minutes)
4. Click any button or link

**Expected Outcome:**
- User automatically logged out
- Redirected to login page
- Message may indicate session expired
- Session data cleared

---

### Test Scenario 18: Password Security
**Priority:** MEDIUM  
**Test ID:** TC_SECURITY_003

**Objective:** Verify password field is secure and masked

**Pre-conditions:**
- User is on login page

**Steps:**
1. Click Password field
2. Type password
3. Observe if characters are masked
4. Check for "Show Password" toggle

**Expected Outcome:**
- Password displayed as dots/asterisks
- Not visible in plain text
- Toggle reveals/hides password if available

---

## Test Execution Summary

### Priority Breakdown

| Priority | Count | Test Cases |
|----------|-------|-----------|
| **CRITICAL** | 4 | TC_LOGIN_001, TC_SEARCH_001, TC_BOOKING_001, TC_BOOKING_003 |
| **HIGH** | 9 | TC_LOGIN_002, TC_LOGIN_003, TC_LOGIN_004, TC_LOGIN_005, TC_SEARCH_002, TC_BOOKING_004, TC_SECURITY_001 |
| **MEDIUM** | 5 | TC_SEARCH_003, TC_SEARCH_004, TC_ACCOUNT_001, TC_ACCOUNT_002, TC_SECURITY_002, TC_SECURITY_003 |
| **TOTAL** | **18** | All scenarios |

---

### Recommended Execution Order

**Day 1 - Critical Path (Happy Path):**
1. TC_LOGIN_001
2. TC_SEARCH_001
3. TC_BOOKING_001
4. TC_BOOKING_003

**Day 2 - Validation & Error Handling:**
1. TC_LOGIN_002 through TC_LOGIN_005
2. TC_SEARCH_002

**Day 3 - Advanced Features:**
1. TC_SEARCH_003, TC_SEARCH_004
2. TC_BOOKING_002, TC_BOOKING_004
3. TC_ACCOUNT_001, TC_ACCOUNT_002

**Day 4 - Security:**
1. TC_SECURITY_001, TC_SECURITY_002, TC_SECURITY_003

---

### Test Data

| Field | Value |
|-------|-------|
| Valid Username | anitha25m |
| Valid Password | anitha25m |
| Invalid Username | invalid_user |
| Invalid Password | wrong_password |
| Location | New York |
| Check-in Offset | +5 days |
| Check-out Offset | +10 days |
| Rooms | 1-3 |
| Adults | 1-4 |
| Children | 0-2 |

---

### Performance Benchmarks
- Page load: < 5 seconds
- Search results: < 5 seconds
- Booking: < 5 seconds
- Validation: < 1 second
- Logout: < 3 seconds