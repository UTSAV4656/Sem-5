//write a program for demonstrate callback in js

function doSomething(callback) {
    console.log("Doing something...");

    callback();
}
function afterWork() {
    console.log("This runs after the main work is done!");
}

doSomething(afterWork);