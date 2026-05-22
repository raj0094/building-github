const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { MongoClient, ReturnDocument } = require("mongodb");
const dotenv = require("dotenv");
var ObjectId = require("mongodb").ObjectId;

dotenv.config();

const url = process.env.MONGODB_URL;
let client;

async function connectClient() {
    if (!client) {
        client = new MongoClient(url);
        await client.connect();
    }
}

async function signup(req, res) {
    const { username, email, password } = req.body;

    try {
        await connectClient();

        const db = client.db("Githubclone");
        const usersCollection = db.collection("users");

        const user = await usersCollection.findOne({ username });

        if (user) {
            return res
                .status(400)
                .json({ messege: "user alreasy exist " });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = {
            username,
            password: hashedPassword,
            email,
            repository: [],
            followedUsers: [],
            starRepo: [],
        };

        const result = await usersCollection.insertOne(newUser);

        const token = jwt.sign(
            { id: result.insertedId },
            process.env.JWT_SECRET_KEY,
            { expiresIn: "24h" }
        );

        res.json({ token ,userId: result.insertedId});
    } catch (err) {
        console.log("Error during signup", err.message);
        res.status(500).send("Server Error");
    }
}

async function login(req, res) {
    const { email, password } = req.body;

    try {
        await connectClient();

        const db = client.db("Githubclone");
        const usersCollection = db.collection("users");

        const user = await usersCollection.findOne({
            email,
        });

        if (!user) {
            return res
                .status(500)
                .json({
                    messege: "Invalid Credential!! ",
                });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res
                .status(500)
                .json({
                    messege: "Invalid Credential!! ",
                });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET_KEY,
            { expiresIn: "24h" }
        );

        res.json({
            token,
            userId: user._id,
        });
    } catch (err) {
        console.log("Error during Login", err.message);
        res.status(500).send("server Error!!");
    }
}

async function getAllusers(req, res) {
    try {
        await connectClient();

        const db = client.db("Githubclone");
        const usersCollection =
            db.collection("users");

        const users = await usersCollection
            .find({})
            .toArray();

        res.json(users);
    } catch (err) {
        console.log("Error during Login", err.message);
        res.status(500).send("server Error!!");
    }
}

async function getUserProfile(req, res) {
    const currentId = req.params.id;

    try {
        await connectClient();

        const db = client.db("Githubclone");
        const usersCollection =
            db.collection("users");

        const user =
            await usersCollection.findOne({
                _id: new ObjectId(currentId),
            });

        if (!user) {
            return res
                .status(404)
                .json({
                    messege:
                        "user not found !! ",
                });
        }

        res.send(user);
    } catch (err) {
        console.log("Error during Login", err.message);
        res.status(500).send("server Error!!");
    }
}

async function updateUserProfile(req, res) {
    const currentId = req.params.id;
    const { email, password } = req.body;

    try {
        await connectClient();

        const db = client.db("Githubclone");
        const usersCollection =
            db.collection("users");

        let updateField = { email };

        if (password) {
            const salt =
                await bcrypt.genSalt(10);

            const hashedPassword =
                await bcrypt.hash(
                    password,
                    salt
                );

            updateField.password =
                hashedPassword;
        }

        const result =
            await usersCollection.findOneAndUpdate(
                {
                    _id: new ObjectId(
                        currentId
                    ),
                },
                { $set: updateField },
                {
                    returnDocument:
                        "after",
                }
            );

        if (!result.value) {
            return res
                .status(404)
                .json({
                    message:
                        "user not found !",
                });
        }

        res.send(result.value);
    } catch (err) {
        console.log("Error during Login", err.message);
        res.status(500).send("server Error!!");
    }
}

async function deleteUserProfile(req, res) {
    const currentId = req.params.id;

    try {
        await connectClient();

        const db = client.db("Githubclone");
        const usersCollection =
            db.collection("users");

        const result =
            await usersCollection.deleteOne({
                _id: new ObjectId(
                    currentId
                ),
            });

        if (result.deletedCount == 0) {
            return res
                .status(404)
                .json({
                    message:
                        "user not found !",
                });
        }

        res.json({
            message:
                "User profile Deleted !!",
        });
    } catch (err) {
        console.log("Error during Login", err.message);
        res.status(500).send("server Error!!");
    }
}

module.exports = {
    getAllusers,
    signup,
    login,
    getUserProfile,
    updateUserProfile,
    deleteUserProfile,
};