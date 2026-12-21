# Task 02 – Build Express API

## 1. Project Overview

This project was developed as part of the MERN Stack Development Internship.

The objective was to build a RESTful API using Node.js, Express.js and MongoDB to manage service marketplace listings.

The API supports creating, viewing, updating and deleting listings, with input validation and API key-based access control.

## 2. Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- hoppscotch
- dotenv

## 3. Project Structure

```text
task 2 Express API/
│
├── middleware/
│   └── auth.js
│
├── models/
│   └── listingSchema.js
│
├── routes/
│   └── listingRoutes.js
│
├── server.js
├── .env
├── .gitignore
├── package.json
├── validation-results.csv
└── README.md
```

## 4. Database Fields

The Listing collection contains:

| Field | Description |
|---|---|
| listing_id | Unique listing identifier |
| provider | Service provider name |
| category | Listing category |
| price | Listing price |
| status | Current listing status |

## 5. API Endpoints

Base URL: `http://localhost:3000/api/listings`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/` | Get all listings | Public |
| GET | `/:listing_id` | Get listing by ID | Public |
| POST | `/` | Create a listing | API key required |
| PUT | `/:listing_id` | Update a listing | API key required |
| DELETE | `/:listing_id` | Delete a listing | API key required |

## 6. Input Validation

The API uses Mongoose schema validation.

- Listing ID must follow the `LISTING-0000` format.
- Provider is required.
- Category must be Electronics, Office, Home or Accessories.
- Price must be zero or greater.
- Status must be open, pending or closed.

Invalid inputs are rejected with an appropriate error response.

## 7. Access Control

API key authentication is implemented using Express middleware.

- GET requests are publicly accessible.
- POST, PUT and DELETE requests require a valid API key.
- The API key is stored in the `.env` file.
- Requests with missing or incorrect API keys receive `401 Unauthorized`.

The API key is passed through the `x-api-key` request header.

## 8. Validation and Testing

The API was tested using Postman.

| Test | Expected Result | Observed Result |
|---|---|---|
| Missing provider | 400 Bad Request | 400 Bad Request |
| Invalid category | 400 Bad Request | 400 Bad Request |
| Negative price | 400 Bad Request | 400 Bad Request |
| Missing API key | 401 Unauthorized | 401 Unauthorized |
| Valid API key | 201 Created | 201 Created |

All five tests passed.

Detailed results are recorded in `validation-results.csv`, with corresponding Postman screenshots.

## 9. Setup Instructions

1. Install Node.js.
2. Install project dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root.

```env
MONGO_URI=your_mongodb_connection_string
API_KEY=your_private_api_key
```

4. Start the server:

```bash
node server.js
```

5. Open Postman and test the API using the base URL.

## 10. Input Data and Assumptions

- Synthetic listing records were created for API testing.
- The supplied practice-data.csv was not imported into MongoDB.
- Synthetic records were used to test CRUD operations and validation rules.
- MongoDB Atlas was used as the database.
- API key authentication was selected as a simple access-control mechanism.

## 11. Limitations

- The project uses a single API key rather than individual user accounts.
- Role-based access control is not implemented.
- GET endpoints are publicly accessible.
- The API is intended for a local internship demonstration and is not production-ready.

## 12. Conclusion

The project successfully demonstrates a RESTful Express API connected to MongoDB.

CRUD operations, input validation and API key-based access control were implemented and tested using Postman.