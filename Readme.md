## Table of contents

- [Overview](#overview)
  - [Scenario](#scenario)
- [Built with](#built-with)
- [Reflection](#reflection)
- [Author](#author)


## Overview

Lab 1 - Connecting a Database

### Scenario

You are a backend developer at a startup that is building a new social media platform. Your first major task is to establish the core infrastructure for the application. This involves setting up a production-ready database on MongoDB Atlas and creating a simple Node.js/Express application that can successfully connect to it. This initial setup is critical for all future development on the platform.

## Built with

- Node.js
- Express
- MongoDB Atlas
- MongoDB Node.js Driver
- dotenv


## Reflection
1. Why is it important to whitelist IP addresses in a real-world production environment? What are the risks of allowing connections from anywhere (0.0.0.0/0)?
    --To allow connections from mupltiple IP adderress.

2. What is the purpose of the dotenv package? What other methods could you use to manage environment variables in a production environment (e.g., in a cloud hosting service)?
    -- To allow for the .emv file to senitive information ie. API keys, password

3. If your application failed to connect, what are the first few steps you would take to debug the issue?
    -- filtering through the error object by specific status codes.

## Author

Patrice(Rice 🍚) Maxwell 
Backend & Full-Stack Software Engineer
([thegrainofrice.com](https://www.thegrainofrice.com/))
([Linkedin](https://www.linkedin.com/in/patrice-maxwell))
🌾 Grain of Rice — Building scalable systems one grain at a time