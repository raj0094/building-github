const mongoose = require('mongoose');
const Repository = require('../models/repoModel');
const User = require('../models/userModel');
const Issue = require('../models/issueModel');

async function createRepository(req, res) {
    const {
        owner,
        name,
        issues,
        content,
        description,
        visibility,
    } = req.body;

    try {
        if (!name) {
            return res.status(400).send("Repository name is required");
        }

        if (!mongoose.Types.ObjectId.isValid(owner)) {
            return res.status(400).send("Invalid user ID");
        }

        const newRepository = new Repository({
            name,
            description,
            visibility,
            owner: [owner],
            content,
            issues,
        });

        const result = await newRepository.save();

        // add repository reference to user's repositories array
        try {
            await User.findByIdAndUpdate(owner, { $push: { repositories: result._id } });
        } catch (uErr) {
            console.log('Warning: failed to update user repositories:', uErr.message);
        }

        res.status(201).json({
            message: "Repository created!!",
            repositoryId: result._id,
        });
    } catch (err) {
        console.log("Error during repo creation:", err.message);
        res.status(500).send("Server error");
    }
}

async function getAllRepositories(req, res) {
    try {
        const repositories = await Repository.find({})
            .populate("owner")
            .populate("issues"); // populate to fetch other data

        res.json(repositories);
    } catch (err) {
        console.log("Error in fetching repo:", err.message);
        res.status(500).send("Server error");
    }
}

async function fetchRepositorybyId(req, res) {
    const repoID = req.params.id;

    try {
        const userRepository = await Repository.find({
            _id: repoID,
        })
            .populate("owner")
            .populate("issues");

        res.json(userRepository);
    } catch (err) {
        console.log("Error in fetching repo:", err.message);
        res.status(500).send("Server error");
    }
}

async function fetchRepositorybyname(req, res) {
    const { repoName } = req.params;

    try {
        const userRepository = await Repository.find({ repoName })
            .populate("owner")
            .populate("issues");

        res.json(userRepository);
    } catch (err) {
        console.log("Error in fetching repo:", err.message);
        res.status(500).send("Server error");
    }
}

async function fetchRepositoryForcurrentUser(req, res) {
    const userId = req.params.userId;

    try {
        const { ObjectId } = require('mongodb');
        const userObjectId = new ObjectId(userId);
        
        const repositories = await Repository.find({
            owner: { $in: [userObjectId] }
        });

        if (!repositories || repositories.length == 0) {
            return res.status(200).json({
                message: "No repositories found",
                repositories: []
            });
        }

        res.json({
            message: 'Repository found',
            repositories,
        });
    } catch (err) {
        console.log(
            "Error during  fetching user repo:",
            err.message
        );
        res.status(500).send("Server error");
    }
}

async function updateRepository(req, res) {
    const { id } = req.params;
    const { content, description } = req.body;

    try {
        const repositories = await Repository.findById(id);

        if (!repositories) {
            return res.status(404).send("repo not found ");
        }

        repositories.content.push(content);
        repositories.description = description; // overwrite

        const updtedRepo = await repositories.save();

        res.json({
            message: "Repository Updated !!",
            repositories: updateRepository,
        });
    } catch (err) {
        console.log(
            "Error during  Updating  repo:",
            err.message
        );
        res.status(500).send("Server error");
    }
}

async function deleteRepository(req, res) {
    const { id } = req.params;

    try {
        const repository = await Repository.findByIdAndDelete(id);

        if (!repository) {
            return res.status(404).json({
                err: "Repository not found !!",
            });
        }

        // remove repository references from any users
        try {
            await User.updateMany({}, { $pull: { repositories: repository._id, starRepos: repository._id } });
        } catch (uErr) {
            console.log('Warning: failed to cleanup repository refs on users:', uErr.message);
        }

        res.json({
            message: "Repository Deleted !!",
        });
    } catch (err) {

    }
}

async function toggleStar(req, res) {
    const { id } = req.params; // repo id
    const { userId } = req.body;

    try {
        if (!mongoose.Types.ObjectId.isValid(id) || !mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({ message: 'Invalid id(s)' });
        }

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const repoObjectId = mongoose.Types.ObjectId(id);
        const hasStar = user.starRepos && user.starRepos.find(r => String(r) === String(repoObjectId));

        if (hasStar) {
            // remove
            user.starRepos = user.starRepos.filter(r => String(r) !== String(repoObjectId));
            await user.save();
            return res.json({ message: 'Repository unstarred', starRepos: user.starRepos });
        } else {
            // add
            user.starRepos = user.starRepos || [];
            user.starRepos.push(repoObjectId);
            await user.save();
            return res.json({ message: 'Repository starred', starRepos: user.starRepos });
        }
    } catch (err) {
        console.log('Error toggling star:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
}

async function toggleVisibilityById(req, res) {
    const { id } = req.params;

    try {
        const repositories = await Repository.findById(id);

        if (!repositories) {
            return res.status(404).send("repo not found ");
        }

        const updtedRepo = await repositories.save();

        repositories.visibility =
            !repositories.visibility;

        res.json({
            message: "Repository toggle updated !!",
            repositories: updateRepository,
        });
    } catch (err) {
        console.log(
            "Error during  toggling repo:",
            err.message
        );
        res.status(500).send("Server error");
    }
}

module.exports = {
    createRepository,
    getAllRepositories,
    fetchRepositorybyId,
    fetchRepositorybyname,
    fetchRepositoryForcurrentUser,
    updateRepository,
    deleteRepository,
    toggleVisibilityById,
    toggleStar,
};