# Pascal's Installation Guide

1. Request access to the repository and organisation and be assigned to the respective team
2. Clone the project using "git clone git@github.com:FIT3162/eduard_frontend.git"
3. Install NodeJS from https://nodejs.org/en, I am currently using 18.16.1 but anything in node 18 should be ok, run "node -v" to verify that node is installed properly, restart if it is installed properly but "node -v" doesn't work
4. Install Yarn using "npm install -g yarn", run "yarn -v" to confirm that it has been properly installed. If you are unable to run scripts in windows because of some ps1 issue. Solve this by running "Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy Unrestricted" in powershell admin.
5. Install the required packages using "yarn" or "yarn install"
6. Run "yarn start" to start the miniapp, you should be able to access it on localhost:3000, if there are complaints about unsafe access, follow this guide here https://stackoverflow.com/questions/50534200/

# Recommanded Git Packages

-   prettier
-   git graph
-   git blame

# Everything below here is generator README

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `yarn start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `yarn test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `yarn build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

## Mock server (should no longer be needed)

-   install the server using

```
npm install -g json-server
```

-   to run server

```
json-server --watch ./src/mock/data.json --routes ./src/mock/routes.json --port 8000
```
