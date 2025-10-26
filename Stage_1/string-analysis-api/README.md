# String Analysis REST API

A RESTful API service that analyzes strings and computes properties including length, palindrome detection, unique characters, word count, SHA-256 hash, and character frequency mapping.

🔗 **GitHub Repository:** `https://github.com/yourusername/string-analysis-api`

## Features

- Analyze and store string properties
- SHA-256 hashing for unique identification
- Palindrome detection (case-insensitive)
- Character frequency analysis
- Advanced filtering with query parameters
- Natural language query support
- Full CRUD operations with proper HTTP status codes

## Prerequisites

- Node.js v14.0.0 or higher
- npm v6.0.0 or higher

## Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/string-analysis-api.git
cd string-analysis-api
```

2. **Install dependencies**
```bash
npm install
```

Dependencies installed:
- `express` (^4.18.2) - Web framework
- `nodemon` (^3.0.1) - Development auto-reload (dev)
- `jest` (^29.5.0) - Testing framework (dev)
- `supertest` (^6.3.3) - HTTP testing (dev)


## Running Locally

**Development mode** (with auto-reload):
```bash
npm run dev
```

Server starts at: `http://localhost:3000`

## Environment Variables

Optional. Create a `.env` file:
```env
PORT=3000
NODE_ENV=development
```

The application uses defaults if no `.env` file is provided.

## API Endpoints

### 1. POST /strings
Analyze and store a string.

**Request:**
```bash
curl -X POST http://localhost:3000/strings \
  -H "Content-Type: application/json" \
  -d '{"value": "racecar"}'
```

--

### 2. GET /strings/:string_value
Retrieve a specific string by its value.

**Request:**
```bash
curl http://localhost:3000/strings/racecar
```

### 3. GET /strings
Get all strings with optional filtering.

**Query Parameters:**
- `is_palindrome` (boolean) - Filter by palindrome status
- `min_length` (integer) - Minimum string length
- `max_length` (integer) - Maximum string length
- `word_count` (integer) - Exact word count
- `contains_character` (string) - Single character filter

**Examples:**
```bash
# Get all strings
curl http://localhost:3000/strings

# Filter palindromes
curl "http://localhost:3000/strings?is_palindrome=true"

# Multiple filters
curl "http://localhost:3000/strings?is_palindrome=true&word_count=1&min_length=5"
```


### 4. GET /strings/filter-by-natural-language
Query using natural language.

**Query Parameter:**
- `query` (string, required) - Natural language query

**Supported queries:**
- "palindromic strings"
- "single word palindromic strings"
- "strings longer than 10 characters"
- "strings containing the letter z"


### 5. DELETE /strings/:string_value
Delete a string by its value.

**Request:**
```bash
curl -X DELETE http://localhost:3000/strings/racecar
```


## Technical Notes

- **Storage:** In-memory Map (data is lost on restart)
- **Hash Function:** SHA-256 for unique string identification
- **Palindrome Logic:** Case-insensitive, ignores whitespace
- **Word Count:** Splits by whitespace, filters empty strings
- **URL Encoding:** Spaces in URLs must be encoded as `%20`

## Common Issues

**Issue:** `EADDRINUSE: address already in use`  
**Solution:** Port 3000 is occupied. Use a different port: `PORT=4000 npm start`

**Issue:** Tests failing  
**Solution:** Ensure no server is running on port 3000 during tests

**Issue:** "String already exists" error  
**Solution:** Each string can only be added once. Use DELETE first to re-add


## Author

Oduanyo Akomolede - [GitHub](https://github.com/yourusername) - your.email@example.com
