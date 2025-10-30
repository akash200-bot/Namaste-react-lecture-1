/*package.json file is configured for node.js project using CommonJS modules and includes Jest for testing.*/

/*we use parcel for this app and parcel is a bundler*/

// ^ its called caret 
// ~ its called tilde

/*package-lock.json file save the current version of the all packages and lock it, but package.json can upadate the version  of packages which is the diffrencese between both*/

/*npm will take care of version of package and its dependencies which are inside the package.json file in the future if we want to update any package we can use npm update command.*/

/*its important to keep package.json and packege-lock.json in the file dont delete it like node madules that we can install later but both are important as we know they have store our important packege and its dipendencies*/

/*node modules contains all code of packages and its dependencies*/

/*gitignore file cantain all file which we dont need in github or prodection*/


/*npx is a deffrent comand just like npm but npm is use for downloading packages and npx is use for excuting*/ 

/*npx create-react-app app-name == it will create a folder with name app-name and inside that folder it will create a react app structure with all the necessary files and folders*/

/*npx is used to run the create-react-app package without installing it globally on your system. It will download the package temporarily and run it to create a new React application.*/

/*Dont use CDN link to not appropriate way to for app*/


/*In a `package.json` file, `dependencies` and `devDependencies` are two different sections that specify the packages your project needs, but they serve different purposes:*/

1. /*`dependencies`:*/
   - These are the packages that your project needs to run in a production environment.
   - They are essential for the application to function correctly.
   - When you deploy your application, these packages will be installed.
   - Example: If you're building a web application using React, React would be listed under `dependencies` because it's required for the app to work. 

2. /*`devDependencies`:*/
   - These are the packages that are only needed during the development phase of your project.
    - They are not necessary for the application to run in production.
    - These packages are typically used for tasks like testing, building, and linting your code.
    - Example: Tools like Babel (for transpiling code), Webpack (for bundling), or testing libraries like Jest would be listed under `devDependencies` because they are only needed while developing the application and not in the final production build.*/

    /*parcel*/
    -dev build
    -local server
    -HMR hot module replacement
    -compressing
    -code splitting
    -caching faster builds