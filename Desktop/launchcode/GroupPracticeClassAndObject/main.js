// 1. Define the Vehicle Class:
// ○ The constructor should include properties: type, make, model, year,
// and mileage.
// ○ Use default values for mileage (e.g., 0).

//https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/constructor

/*
class Vehicle {
 constructor(Paramater(s) = Default Value);
  this.Parameter1= Parameter1;
  this.Parameter2 = Parameter2;
  this.Parameter3 = Parameter3;
  this.Parameter4 = Parameter4;
 }
*/

class Beverage {
    constructor (name, ounces, isCold) {
        this.name = name;
        this.ounces = ounces;   
        this.isCold = false;
        this.container = "bottle";
    }
}

// 2. Add Methods:
// ○ drive(distance): Increases the vehicle’s mileage by the given
// distance (in kilometers or miles).

/*
  Method(Parameter1) {
   this.Parameter2 += Parameter1;
 }
*/

describe(){
    return `${this.name} is a drink traditionally served ${this.isCold}`;
}

refrigerate() {
    this.isCold === true;
    console.log(
      `If any of ${this.name}} is left over after consuming, then please refrigerate.`
    );
    
} 

// ○ getDetails(): Returns a formatted string describing the vehicle’s
// details.

/*
 getDetails() {
    return `${this.year} ${this.make} ${this.model} (${this.type}) - Mileage: ${this.mileage} km`;
  }
*/

// 3. Create and Use Vehicle Objects:
// ○ Instantiate at least three vehicle objects with different properties (e.g.,
// a car, a truck, and a motorcycle).

const bevOption1 = new Beverage ("caramelFrappe", "12oz", "plastic", "isCold");
const bevOption2 = new Beverage ("vanilLatte", "20oz", "cardboard", "isCold");
const bevOption3 = new Beverage ("chaiTea", "16oz", "cardboard", "isCold");













/*
const Object = new Class(Parameter1, Parameter2, Parameter3, Parameter4);
*/

// ○ Use the drive method to simulate trips and update mileage.

/*
//Object.Parameter(Value)
*/

// ○ Use the getDetails method to print each vehicle’s updated
// information.

/*
console.log(//Object.MethodName());
*/