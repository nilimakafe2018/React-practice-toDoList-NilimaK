// define a simple function that generates a greeting:

function hello(name){
    if (name === undefined){
        name="World";
    }
return "Hello, " + name + "!";
}

//Export the function
module.exports = hello;