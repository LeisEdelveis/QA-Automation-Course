let lengthOfTriangle = 4;
let widthOfTriangle =3;
let areaOfTriangle = lengthOfTriangle * widthOfTriangle;
console.log(areaOfTriangle);


let pWeight = 52;
let pHeight = 164;
let pBodyMassIndex = pWeight / (pHeight * pHeight);
console.log('Body mass index of this person is '+ pBodyMassIndex);


let C = 25;
let F = (9/5) * C + 32;
console.log('The temperatute in Faringates is ' + F);

let mySquirrelAge = 5;
let isMature = mySquirrelAge > 2;
console.log('Is my squirrel mature?' + isMature);

let myDogName = 'Amadeus';
let myDogSurname = 'Magnificent';
let fullNameOfMyDog = myDogName + ' ' + myDogSurname;
console.log('My dogs full name is  ' + fullNameOfMyDog);


let isBigBoy = '18' === 18;
console.log(isBigBoy);
// they are different types;

let system = true !== 'true';
console.log(system);

let isEqual = 'QA20206' === 'QA20204';
console.log(isEqual);

let price1 = 20;
let price2 = 20;
let compare = price1 === price2;
let compare2 = price1 !== price2;
console.log('First comparason is ' + compare);
console.log('Second comparason is ' + compare2);

let userInput = '18';
let actualAge = 18;

let isEqualLoose = userInput == actualAge;
let isEqualStrict = userInput === actualAge;
console.log(isEqualStrict  + ' and ' + isEqualLoose);

let number = '25';
let convertNumber = Number(number);
console.log(convertNumber);

let string = 24;
let convertToAnActualString = String(string);
console.log('this is almost a string ' + string);
console.log('this is actually a string ' + convertToAnActualString);