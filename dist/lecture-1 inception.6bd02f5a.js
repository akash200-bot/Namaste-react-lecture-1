// const line = React.createElement("h1", { //here the core work of reactElement is creating a element through react 
//     id:'heading'
// }, "hello world from react");
// console.log(line); //this will give us an object which is react element
const heading = React.createElement('div', {
    id: 'parent'
}, [
    React.createElement('div', {
        id: 'child-1'
    }, [
        React.createElement('h1', {
            id: 'heading1'
        }, "hello world from react1"),
        React.createElement('h2', {
            id: 'heading2'
        }, "hello world from react2")
    ]),
    React.createElement('div', {
        id: 'child-2'
    }, [
        React.createElement('h1', {
            id: 'heading1'
        }, "hello world from react1"),
        React.createElement('h2', {
            id: 'heading2'
        }, "hello world from react2")
    ])
]);
console.log(heading);
const root = ReactDOM.createRoot(document.getElementById("root")); //with the healp of ReactDom we just create a vertual dom and taking root refrence from main index.html file where the react elemt will show us
root.render(heading); //rendering is method which eill put our react element indside main index file just like appent method

//# sourceMappingURL=lecture-1 inception.6bd02f5a.js.map
