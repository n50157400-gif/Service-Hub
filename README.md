# ServiceHub – Online Service Booking Website

## Project Overview
ServiceHub is a responsive online service booking website developed as part of the SWYNEX Web Development Internship.

## Technologies Used
- HTML
- CSS
- JavaScript
- JSON

## Features
- Responsive navigation bar
- Service cards
- Dynamic service data loading using JavaScript
- 24 service records loaded from JSON
- Mobile-friendly layout

## Testing
- Desktop view tested successfully.
- Mobile view tested successfully.
- JSON data loading tested successfully.
- 24 service records displayed successfully.

## Project Files
- index.html
- style.css
- script.js
- mock-input.json
- README.md

## Limitations
The project uses sample JSON data and does not connect to a real booking API or payment system.

## Conclusion
The project demonstrates a responsive service booking website using HTML, CSS, JavaScript and JSON.
## How to Run the Project

1. Open the project folder in Visual Studio Code.
2. Make sure all project files are available.
3. Install the Live Server extension.
4. Right-click index.html.
5. Select Open with Live Server.
6. The ServiceHub website will open in the browser.

## Input Data

The project uses mock-input.json as its sample data source.

The JSON file contains 24 sample service records.

## Validation Evidence

Three validation tests were performed:

- TC01: JSON Data Loading
- TC02: Mobile Responsive Testing
- TC03: Missing JSON File Testing

Screenshots are available in the Evidence of My Project folder.
Task 02 – Service Booking Form

Project Description

Implemented a service booking form in the existing ServiceHub website using HTML, CSS, and JavaScript.

Features Implemented

- Customer name and email input.
- 10-digit phone number validation.
- Service selection.
- Booking date validation.
- Customer address input.
- Booking confirmation message.

Validation Testing

- Valid booking details – Passed.
- Empty required fields – Passed.
- Invalid phone number – Passed.
- Past booking date – Passed.

Assumptions and Decisions

- This project is a simulated service booking website.
- Users can select from the available services.
- All required fields must be completed.
- Phone numbers must contain exactly 10 digits.
- Past booking dates are not accepted.
- A confirmation message is displayed after successful submission.

Limitations

- No real booking is sent to a company.
- No online payment system is included.
- Booking details are not stored in a database.
- This is a front-end demonstration project.

Tools Used

- HTML
- CSS
- JavaScript
- Visual Studio Code
## Task 03 – Mock API Integration

### Description
Integrated a local Mock API using JSON Server to load service details dynamically.

### API Endpoint
http://localhost:3000/services

### Implementation
- Created db.json using the existing mock service data.
- Installed JSON Server.
- Connected the website using JavaScript Fetch API.
- Successfully loaded 24 service details.

### Assumptions and Decisions
- Used local mock data because no external API URL was provided.
- Used JSON Server for API simulation.
- Kept the existing booking form functionality.

### Validation
- Verified the API endpoint in the browser.
- Confirmed that 24 service details were displayed on the website.

### Limitations
- The API runs locally.
- Real server deployment and database integration are not included.