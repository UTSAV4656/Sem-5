//demonstrate default parameter while using a function

function Hello(str,name = "Guest") {
    console.log("Hello, " + name + "!");
}

Hello("hi","John");
Hello("hi");