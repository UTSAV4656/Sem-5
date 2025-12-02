//demonstrate diff between lat and var
function testVarLet() {

    if (true) {
        var x = 10;
        console.log("Inside if with var:", x);
    }
    console.log("Outside if with var:", x); 


    if (true) {
        let y = 20;
        console.log("Inside if with let:", y);
    }
    // console.log("Outside if with let:", y); // ERROR
}

testVarLet();
