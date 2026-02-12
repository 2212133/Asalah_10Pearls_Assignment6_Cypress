# Cypress Automation – SauceDemo Project

## Project Overview
This project automates UI testing for the [SauceDemo](https://www.saucedemo.com) website using Cypress.  
It demonstrates login scenarios, product navigation, cart functionality, and POM structure with reusable commands.

## Features Implemented

- Login failure scenario (invalid credentials)
- Login success scenario (standard_user)
- Multiple user testing:
  - `locked_out_user` (cannot login)
  - `problem_user` (shows broken product image)
  - `performance_glitch_user` (slower load)
- Homepage validation and product visibility
- Product navigation and details verification
- Add to cart and remove functionality
- Custom commands (`cy.login()`)
- Page Object Model (POM) for maintainability

## Tools & Technologies

- Cypress
- JavaScript
- Node.js
- Visual Studio Code

## How to Run

1. Install dependencies:

```bash
npm install


## Author
**Syeda Asalah Shah**
