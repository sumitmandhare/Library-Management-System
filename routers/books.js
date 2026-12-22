const express = require('express');
const {books} = require('../data/books.json');
const {users} = require('../data/users.json');

const router = express.Router();

/**
 * Route: /books
 * Method: GET
 * Description: Get all the list of books in the system
 * Access: Public
 * Parameters: None
 */
router.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        data: books
    })
})

/**
 * Route: /books/:id
 * Method: GET
 * Description: Get a book by its ID
 * Access: Public
 * Parameters: None
 */
router.get('/:id', (req, res) => {

    const {id} = req.params;
    const book = books.find((each) => each.id === id);

    if(!book) {
       return res.status(404).json({
            success: false,
            message: `Book not found for ID: ${id}`
        })
    }

    res.status(200).json({
        success: true,
        data: book
    })
})

/**
 * Route: /books
 * Method: POST
 * Description: Create/Register new book
 * Access: Public   
 * Parameters: None
 */
router.post('/', (req, res) => {

    // req.body should have the following fields
    const {id, title, author, genre, year, available} = req.body;           

    // Check if all the required fields are present
    if(!id || !title || !author || !genre || !year || !available) {
        return res.status(400).json({   
            success: false,
            message: "All fields are required: id, title, author, genre, year, available"
        })
    }

    // check if the book with the same ID already exists
    const existingBook = books.find((each) => each.id === id);
    if(existingBook) {
        return res.status(400).json({
            success: false,
            message: `Book with ID: ${id} already exists`
        })
    }

     // Create the new book
     books.push({
        id,
        title,
        author,
        genre,
        year,
        available
    }); 

    res.status(201).json({
        success: true,
        message: "Book created successfully",
        data :  {
            id,
            title,  
            author,
            genre,
            year,
            available
        }
    })
})

/**
 * Route: /books/:id
 * Method: PUT
 * Description: Updating a book by its ID
 * Access: Public   
 * Parameters: None
 */
router.put('/:id', (req, res) => {

    const {id} = req.params;
    const {data} = req.body;  
    
   

    // Check if the book exists
    const book = books.find((each) => each.id === id);
    if(!book) {
        return res.status(404).json({
            success: false,
            message: `Book not found for ID: ${id}`
        })
    }

    // Update the book
    const updatedData = books.map((each) => {
        if(each.id === id) {
            return {
                ...each,
                ...data
            };
        }
        return each;
    });


    res.status(200).json({
        success: true,
        message: "Book updated successfully",
        data: updatedData
    })
})

/**
 * Route: /books/:id
 * Method: DELETE
 * Description: Delete a book by its ID
 * Access: Public   
 * Parameters: None
 */
router.delete('/:id', (req, res) => {

    const {id} = req.params;    

    // Check if the book exists
    const book = books.find((each) => each.id === id);
    if(!book) {
        return res.status(404).json({
            success: false,
            message: `Book not found for ID: ${id}`
        })
    }

    // Delete the book from the list
    const updatedBooks = books.filter((each) => each.id !== id);

    res.status(200).json({
        success: true,
        message: "Book deleted successfully",
        data: updatedBooks
    })
})


/**
 * Route: /books/issued/for-users
 * Method: GET
 * Description: Get issued book by its ID
 * Access: Public
 * Parameters: None
 */
router.get('/issued/for-users', (req, res) => {

   const userWithIssuedBooks = users.filter((each) => {
        if(each.issuedBooks) {
            return each;
    }
});

const issuedBooks = [];
userWithIssuedBooks.forEach((each) => {
    const book = books.find((book) => book.id === each.issuedBooks);

    book.issuedBooks = each.issuedBooks;
    book.returnDate = each.returnDate;

    issuedBooks.push(book)

})

if(!issuedBooks == 0) {
    return res.status(404).json({
        success: false,
        message: "No Books issued Yet"
    })
}

res.status(200).json({
    success: true,
    message: "Issued books retrieved successfully",
    data: issuedBooks
});
})

/**
 * Route: /subscription-details/:id
 * Method: GET
 * Description: Get subscription details for a user
 * Access: Public
 * Parameters: None
 */
router.get('/subscription-details/:id', (req, res) => {

    const {id} = req.params;

    // find the user with the given ID
    const user = users.find((each) => each.id === id);

    if(!user) {
        return res.status(404).json({
            success: false,
            message: `User not found for ID: ${id}`
        })
    }
})

    // Extract subscription details from the user object
    const getDateInDays = (data = "") => {
        let date;
        if(data) {
            date = new Date();
        }
        else {
            date = new Date();
        }
        let days = Math.floor(date / (1000 * 60 * 60 * 24));
        return days;
    }  

    const subscriptionType = (date) => {
        if(user.subscriptionType === "Basic") {
        date = date +90;
    }
    else if(user.subscriptionType === "Standard") {
        date = date +180;
    }
    else if(user.subscriptionType === "Premium") {
        date = date +365;
    }
    return date;
}

// Subscription Expiration calculation
// January 1, 1970 UTC // milliseconds 

let returnDate = getDateInDays(user.returnDate);
let currentDate = getDateInDays();
let subscriptionDate = getDateInDays(user.subscriptionDate);
let subscriptionExpiration = subscriptionType(subscriptionDate);

const data = {
    ...user,
    subscriptionExpired: subscriptionExpiration < currentDate,
    subscriptionDaysLeft: subscriptionExpiration - currentDate,
    subscriptionExpiredDate: returnDate - currentDate,
    returnDate: returnDate <  currentDate ?  "Book is Overdue" : returnDate,
    fine: returnDate < CurrentDate ? subscriptionExpiration <= currentDate ? 200 : 100 : 0,
}

res.status(200).json({
    success: true,
    data: data,
});


module.exports = router;
