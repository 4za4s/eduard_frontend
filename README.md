# Pascal's Installation Guide

1. Request access to the repository and organisation and be assigned to the respective team
2. Clone the project using "git clone git@github.com:FIT3162/eduard_frontend.git"
3. Install NodeJS from https://nodejs.org/en, I am currently using 18.16.1 but anything in node 18 should be ok, run "node -v" to verify that node is installed properly, restart if it is installed properly but "node -v" doesn't work
4. Install Yarn using "npm install yarn" optionally add "-g" flag if you want it installed globally, run "yarn -v" to confirm that it has been properly installed. If you are unable to run scripts in windows, you would have to change the config of windows to allow it using powershell admin.
5. Install the required packages using "yarn" or "yarn install"
6. Run "yarn start" to start the miniapp, you should be able to access it on localhost:3000, if there are complaints about unsafe access, follow this guide here https://stackoverflow.com/questions/50534200/

# Recommanded Git Packages
- prettier
- git graph
- git blame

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

### `yarn eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
