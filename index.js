const express = require('express');
// const {users} = require('./data/users.json')

// importing the routers
const usersRouter = require('./routers/users.js');
const booksRouter = require('./routers/books.js');


const app = express();

const PORT = 8081;

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        message: "Home Page:-)"
    })
});

app.use('/users', usersRouter);
app.use('/books', booksRouter);


/**
 * Route: /users
 * Method: GET
 * Description: Get all the list of users in th system
 * Access: Public   
 * Parameters: None
 */
app.get('/users', (req, res) => {
    res.status(200).json({
        success: true,
        data: users
    })
})


/**
 * Route: /users/:id
 * Method: GET
 * Description: Get a user by their ID
 * Access: Public   
 * Parameters: ID
 */
app.get('/users/:id', (req, res) => {

    const {id} = req.params;
    const user = users.find((each) => each.id === id);

    if(!user) {
       return res.status(404).json({
            success: false,
            message: `User not found for ID: ${id}` 
        })
    }

    res.status(200).json({
        success: true,
        data: user
    })
})


/**
 * Route: /users
 * Method: POST
 * Description: Create/Register new user
 * Access: Public   
 * Parameters: None
 */
app.post('/users', (req, res) => {

    // req.body should have the following fields
    const {id, name, email, subscriptionType, subscriptionDate} = req.body;

    // Check if all the required fields are present
    if(!id || !name || !email || !subscriptionType || !subscriptionDate) {
        return res.status(400).json({
            success: false,
            message: "Please provide all the required fields"
        })
    }

    // Check if the user already exists
    const user = users.find((each) => each.id === id);
    if(user) {
        return res.status(400).json({
            success: false,
            message: `User already exists with ID: ${id}`
        })
    }

    // If all checks pass, create the new user 
    // and push it to the users array
    users.push({
        id,
        name,
        email,
        subscriptionType,
        subscriptionDate
    })

    res.status(201).json({
        success: true,
        message: "User created successfully"
    })
})

/**
 * Route: /users/:id
 * Method: PUT
 * Description: Updating a user by their ID
 * Access: Public   
 * Parameters: id
 */
app.put('/users/:id', (req, res) => {

    const {id} = req.params;
    const {data} = req.body;

    // Check if the user exists
    const user = users.find((each) => each.id === id);
    if(!user) {
        return res.status(404).json({
            success: false,
            message: `User not found for ID: ${id}`
        })
    }

    // Update the user's information
    // Object.assign(user, data);

    // with spread operator
    const updatedUser = users.map((each) => {
        if(each.id === id) {
            return {
                ...each,
                ...data
            }
        }
        return each;
    })    
    
    res.status(200).json({
        success: true,
        data: updatedUser,
        message: "User updated successfully"
    })
})

/**
 * Route: /users/:id
 * Method: DELETE
 * Description: Delete a user by its ID
 * Access: Public   
 * Parameters: None
 */
app.delete('/users/:id', (req, res) => {

    const {id} = req.params;    

    // Check if the user exists
    const user = users.find((each) => each.id === id);
    if(!user) {             
        return res.status(404).json({
            success: false,
            message: `User not found for ID: ${id}`
        })
    }

    // Remove the user from the array
    const updatedUsers = users.filter((each) => each.id !== id);

    res.status(200).json({
        success: true,
        data: updatedUsers,
        message: "User deleted successfully"
    })
})


// app.all('*', (req, res) => {
//     res.status(500).json({
//         message: "Not build Yet"
//     })
// });


app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});
