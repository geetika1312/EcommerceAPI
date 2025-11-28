const express = require("express");
const fs = require('fs')
const data = require("./MOCK_DATA.json"); // full JSON object

const app = express();
const PORT = 8000;


//Middleware - Plugin
app.use(express.urlencoded({extended: false}));

//Routes
// Get all users
app.get("/api/users", (req,res) => {
    return res.json(data.users);  // return only the user array
});


app
    .route("/api/users/:id")
    .get((req, res) => {
        const id = req.params.id; // id is string in your JSON
        const user = data.users.find(u => u.id === id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.json(user);
    })
    .patch((req,res) => {
        //Edit user with id
        return res.json({ status: "Pending"});
    })
    .delete((req, res) => {
        //Delete user with id
        return res.json({ status: "Pending"});
    });

// CREATE new user
app.post("/api/users", (req, res) => {
    const body = req.body;

    const newUser = {
        ...body,
        id: String(data.users.length + 1)
    };

    data.users.push(newUser);

    fs.writeFile("./MOCK_DATA.json", JSON.stringify(data, null, 2), (err) => {
        if (err) return res.status(500).json({ message: "Error saving user" });
        return res.json({ status: "User added", user: newUser });
    });
});

app.listen(PORT, () => console.log(`Server started at PORT: ${PORT}`))