// თოვლის ბაბუა 

// 1 გაყოფა  
const snowballs = 12;
const perSnowman = 3;

console.log(`1. თოვლის ბაბუა: ${snowballs / perSnowman}`);

// 2 +=
let carrots = 2;
carrots +=3
console.log(`2. სტაფილო: ${carrots}`);

//3 ++
let hats = 0;
hats++;
hats++;
console.log(`3. ქუდები: ${hats}`);

// 4 ნაშთი %
const kids = 9;
console.log(`4. წყვილის გარეშე რჩება: ${kids % 2}`);

// 5 შედარება
const temperature = -2;
console.log(`5. ყინავს: ${temperature < 0}`);

// 6 &&
const hasScarf = true;
const hasGloves = false;
console.log(`6. გარეთ გასასვლელად მზად ხარ: ${hasScarf && hasGloves}`);

// 7 number()
const scoreText = "10";
console.log(`7. ქულა: ${Number(scoreText) + 5}`);

// 8 ===
const typedNumber = "5";
console.log(`8. ტექსტი "5" უდრის რიცხვ 5-ს: ${typedNumber === 5}`);