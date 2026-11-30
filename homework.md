# ES-3 | Creating our Express Server

- create a repository
- Intialize the repository
- node_modules, package.json, package-lock.json
- Install Express
- Create a server
- Listen to port 7777
- Write request handler for /test, /hello
- Install nodemon and update scripts inside package.json
- What are dependencies?
- What is the use of "-g" while npm install
  => -g means install globally in your machine means it can be used for any other app in your system
- Differences between caret and tilde (^ vs ~) : Ex = 5.3.0 (5 - Major, 3 - Minor, 0 - Patch)
  => ^ Auto upadte for any minor and patch changes happended
  => ~ Auto Update only patch changes happended

# ES-4 | Routing & Request Handlers

- Initialize git
- .gitignore
- Create a remote repo on github
- Push all code to remote origin
- Play with routes and route extension ex. /hello. /, /hello/2, /xyz
- Order of the routes matter a lot
- Install postman app and make a workspace/collection > test API call
- Write logic to handle GET, POST, PUT, PATCH, DELETE API calls and test them on Postman
- Explore routing and use of ?, \*, (), + in the routes
- Use of regex in routes /a/, /.\*fly$/
- Reading the query params in the routes
- Reading the dynamic routes

# ES-5 | Middlewares & Error Handlers

- Multiple route handlers - play with code
- next()
- next function and errors along with res.send()
- app.use("/route", rH, [rH2, rH3, rH4], rH5);
- What is middleware? why do we need it?
- How express basically handles the requests behind the scenes
- Difference app.use and app.all
- Write a dummy auth middleware for admin
- Write a dummy auth middleware for all user routes, except /user/login
- Error handling useing app.use("/", (err, req, res, next) => {})

# ES-6 | Database, Schema & Models | Mongoose

- Create a free cluster on MongoDB official website (Mongo Atlas)
- Install mongoose library
- Conect your application to the Database "Connection-url/"devTinder
- Call the connectDB function and connect to database before starting application on 7777
- Create a userSchema and user Model
- Create POST /signup API to add data to database
- Push some documents using API calls from postman
- Error handling using try, catch

# ES-7 | Diving into the APIs

- JS Object vs JSON (difference)
- Add the express.json middleware to your app
- Make your signup API dynamic to recieve data fron end users
- User.findOne with duplicate email ids, which object is returned
- API - GET user by email
- API - Feed API - GET/feed - get all the users from the database
- API - Get user by ID
- Create a delete user API
- Difference between PATCH and PUT
- API - Update a user
- Explore the Mongoose Documentation for Model methods
- What are options in a Model.findOneAndUpdate method , explore more about it
- API - Update the user with email ID

# ES-8 | Data Sanitization and Schema Validation

- Explore schematype option from the documentation
- Add required, unique, lowercase, min, minLength, trim
- Add default
- Create a custom validate function for gender
- Improve the DB schema - PUT all appropiate validations on each field in Schema
- Add timestamps to the userSchema
- Add API level validation on PATCH request and signup POST API
- DATA Sanitization - ADD API validation fot each field
- Install validator
- Explore validator library function and use the validator functions for password, email, photoUrl
- NEVER TRUST req.body

# ES-9 | Encryping Passwords

- Validate data in Signup API
- Install bcrypt package
- Create PasswordHash using bcrypt.hash and save the user is encrypted password
- Create Login API
- Compare passwords and throw errors if email or password is invalid

# ES-10 | Authentication JWT & Cookies

- install cookie-parser
- just send a dummy cookie to user
- create GET /profile APi and check if you get the cookie back
- install jsonwebtoken
- IN login API, after email and password validation, create e JWT token and send it to user in cookies
- read the cookies inside your profile API and find the logged in user
- userAuth Middleware
- Add the userAuth middle ware in profile API and a new sendConnectionRequest API
- Set the expiry of JWT token and cookies to 7 days
- Create userSchema method to getJWT()
- Create UserSchema method to comparepassword(passwordInputByUser)

# ES-11 | Divining into the APIs & Express Router

- Explore tinder APIs
- Create a list all API you can think of in Dev Tinder
- Group multiple routes under repective routers
- Read documentation for express.Router
- Create routes folder for managing auth,profile, request routers
- create authRouter, profileRouter, requestRouter
- Import these routers in app.js
- Create POST /logout API
- Create PATCH /profile/edit
- Create PATCH /profile/password API => forgot password API
- Make you validate all data in every POST, PATCH APIs

# ES-12 | Logical DB Query & Compound Indexes

- Create Connnection Request Schema
- Send Connection Request API
- Proper validation of Data
- Think about ALL corner cases
- $or query $and query in mongoose - https://www.mongodb.com/docs/manual/reference/operator/query-logical/
- schema.pre("save") function
- Read more about indexes in MongoDB
- Why do we need index in DB?
- Answer: Indexes improve query performance by reducing the number of documents MongoDB needs to scan. However, indexes require additional - - storage and can slow down write operations because MongoDB must maintain the indexes whenever data changes.
- Remember: Indexes make read operations faster, but they can make write operations slower.
- What is the advantages and disadvantage of creating?

  Advantages of creating indexes

  Faster query execution: MongoDB can find documents without scanning the entire collection.

  Improved search performance: Queries using indexed fields execute faster.

  Efficient sorting: Indexes can help MongoDB sort documents without performing an in-memory sort.

  Enforce uniqueness: Unique indexes prevent duplicate values.

  userSchema.index({ email: 1 }, { unique: true });

  Better application performance: Faster database queries can improve API response times.

  Disadvantages of creating indexes

  Additional storage: Indexes consume extra disk space.

  Slower insert operations: MongoDB must update relevant indexes whenever a new document is inserted.

  Slower update operations: If an indexed field changes, MongoDB must update its index.

  Slower delete operations: MongoDB must remove the corresponding index entries.

  Memory consumption: Frequently used indexes can consume RAM.

  Index maintenance: Too many unnecessary indexes can increase database overhead.

- Read this article about compound indexes - https://www.mongodb.com/docs/manual/core/indexes/index-types/index-compound/
- ALWAYS THINK ABOUT CORNER CASES

# ES-12 | ref, Populate & Thought Process Of APIs

- Write code with proper validations for POST /request/review/:status/:requestId
- Thought process - POST vs GET
- Read about ref and populate https://mongoosejs.com/docs/populate.html
- Create GET /user/requests/received with all the checks
- Create GET GET /user/connections

# ES-13 | Building Feed API & Pagination

- Logic for GET /feed API
- Explore the $nin , $and, $ne and other query operatorators
- Pagination

NOTES:

/feed?page=1&limit=10 => 1-10 => .skip(0) & .limit(10)

/feed?page=2&limit=10 => 11-20 => .skip(10) & .limit(10)

/feed?page=3&limit=10 => 21-30 => .skip(20) & .limit(10)

/feed?page=4&limit=10 => 21-30 => .skip(20) & .limit(10)

skip = (page - 1) \* limit
