# Library-Management-System

    This is a library management API Backend for the management of users and the books

# Routes and the Endpoints

## /users
GET: Get all the list of users in the system
POST: Create/Register new user

## /users/{id}
GET: Get a user by their ID
PUT: Updating a user by their ID
DELETE: Deleting a user by their ID (check if the user still has an issued book) && (is there any fine.penatly to be collected)

## /users/subscription-details/{id}
GET: Get a user subscription details by their ID
   >> Date of subscription
   >> Valid till ?
   >> Fine if any ?


## /books
GET: Get all the list of books in the system
POST: Create/Register new book

## /books/{id}
GET: Get a book by their ID
PUT: Updating a book by their ID
DELETE: Deleting a book by their ID 

## /books/issued
GET: Get all the issued books

## /books/issued/withFine
GET: Get all issued book with their fine amount

### Subscription Types
   >> Basic (3 months)
   >> Standards (6 months)
   >> Premium (12 months)

>> If a user missed the renewal date, the user should be collected Rs 100
>> If a user missed his subscription, then user should be excepted to pay Rs 100
>> If a user misses both renewal & subscription, then collected amount should be Rs 200



## COMMANDS:
1. npm init
2. npm install express
3. npm i nodemon --save-dev

4. npm run dev --> to start the application

To restore node module and package-lock.json
--> npm i / npm install


<!-- To add on gitHub -->
5. git status
6. git add .
7. git status
8. git commit -m "Initial set up"
9. git push