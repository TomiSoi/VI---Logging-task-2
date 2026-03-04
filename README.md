# Task 2 – Tally Counter REST API

## Description
This project implements a simple REST API using Node.js and Express. The API contains a counter that is stored in memory and can be increased, read, or reset through HTTP endpoints. The application also uses the Winston logging library.

## Technologies
Node.js
Express
Winston
Mocha (tests)

## Project structure
.gitignore <br>
package.json <br>
README.md <br>
rest.http <br>
src/logger.js & main.js & counter.js & routes.js & test.js

## Installation
Install dependencies: <br>
npm install express winston
npm install --save-dev mocha

## Running the program <br>
node src/main.js

The server runs on:
http://localhost:3000

## API endpoints
GET /counter-read → returns the current counter value
GET /counter-increase → increases the counter by one
GET /counter-reset → resets the counter to zero

### Example response
{ "count": 1 }

### Logging
The application logs server start, endpoint calls, and counter operations. Logs are written to the console and to log files.

### Log files
logs/error.log → error level logs
logs/combined.log → all logs

### Running tests
npm test