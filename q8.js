//Why const objects can change, and Object.freeze()
//explanation:

// 1. const prevents assigning a new value to the variable.
// 2. If the value is an object, its properties can still be changed.
// 3. Object.freeze() prevents adding, removing, or changing top-level properties.
// 4. Object.freeze() is shallow, so a nested object can still change unless it is frozen too.
// 5. To freeze a nested object, we should freeze that object separately.

const user=Object.freeze({
    name:"Asha",
    address:{
        street:"Anna nagar",
        city:"chennai"
        
    }

});

user.name="Meena";
user.address.city="Madurai";
console.log(user);

const user2=Object.freeze({
    name:"Asha",
    address:{
        street:"Anna nagar",
        city:"chennai"
        
    }

});
Object.freeze(user.address);
user.address.city="chennai";
console.log(user);