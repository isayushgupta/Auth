#Packages Installed 
1. express - to create server for the application
2. cors - to connect backend with frontend
3. dotenv - a package to store env variables in backend of a project
4. jsonwebtoken - with this we create token for authentication
5. mongoose - help use to connect to mongo db database
6. bcryptjs - using this we can encrypt the password and save in db
7. nodemailer - will help us to send the email
8. cookie-parser - will help us to send the cookies in the API response
9. nodemon - no watch the changes in file and keep the server running

## Entry Point : Server.js
## Set type = "module" in package.json

app.get() - used to handle request and response
app.use() - 
app.listen() - starts a server at a given port number

Mongo DB cluseter0: Username: cluster0@admin
Pswd: cluster0@123

connection uri : mongodb+srv://cluster0:<db_password>@cluster0.a8peipi.mongodb.net/
process.env.variablename = this command is used to call environment variables

// After connection our express app with mongodb we need to store data in db for which we create models

// to create the new user we need to create a controller function and using that controller fxn we creat the api end point

Note : Js is a single threaded language. It uses event loop and task queue to handle aysynchronous operations. Also when a fxn is declared async then it means that this fxn will return a promise. 

request = [header, data, method:get/post]
get : request to get data from server 
post : request to upload some data on the server