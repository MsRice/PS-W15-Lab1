require('dotenv').config()
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;
const { MongoClient } = require('mongodb');

const uri = process.env.MONGO_URI;


app.get('/', async (req, res) => {
    const client = new MongoClient(uri)

    try{
        await client.connect()
        await client.db().admin().ping()
        res.json({message: "Succsess!"});
    }
    catch(error){
        res.status(500).json({ message: "Failed to connect to the database." })
    }
    finally {
        await client.close()
    }
})

app.listen(PORT, () => {
 console.log(`The Love boat docking at port: http://localhost:${PORT}`)
});