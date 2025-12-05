"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const express = require("express");
const { userService } = require("./services/user.service");
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get('/users', async (req, res) => {
    const data = await userService.getAll();
    res.json(data);
});
app.post('/users', async (req, res) => {
    const user = req.body;
    const data = await userService.create(user);
    res.json(data);
});
app.get('/users/:id', async (req, res) => {
    const { id } = req.params;
    const data = await userService.getById(id);
    res.json(data);
});
const dbConnection = async () => {
    let dbCon = false;
    while (!dbCon) {
        try {
            console.log('dddd');
            await mongoose_1.default.connect("mongodb+srv://elizavetarogovaya3_db_user:02092005@cluster0.rnllmin.mongodb.net/?appName=Cluster0");
            dbCon = true;
            console.log('ddddd');
        }
        catch (e) {
            console.log('dkdjdjjdjjdd');
            await new Promise(resolve => setTimeout(resolve, 3000));
        }
    }
};
const start = async () => {
    try {
        await dbConnection();
        app.listen(2222, () => {
            console.log('');
        });
    }
    catch (e) {
        console.log(e);
    }
};
start();
