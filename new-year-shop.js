// ნინო ნაძვის სათამაშოებს ყიდულობს და კალათის ჯამს ვითვლით.

// 1. სათამაშოების ფასი. 
 const ornamentPrice = 7;
const ornamentCount = 6;
console.log(`1. სათამაშოები: ${ornamentPrice * ornamentCount} ლ.`)

// 2 გირლიანდა
let total = ornamentPrice * ornamentCount;
total += 15;
console.log(`2. გირლიანდით: ${total} ლ`);

// 3 მიწოდება
total += 5;
console.log(`3. მიწოდებით: ${total} ლ`);

// 4 გაყოფა მეგობრებზე
console.log(`4. 4 მეგობარზე: ${total / 4} ლ`);

// 5 ნამცხვრები ყუთებში
const cookies = 47;
const perBox = 6;
const leftover = cookies % perBox;
console.log(`5. სავსე ყუთი: ${(cookies - leftover) / perBox}, დარჩა: ${leftover}`);

// ნაწილი 2: ++ და შედარება

// 6
let visitors = 0;
visitors++;
visitors++;
visitors++;
console.log(`6. სტუმრები: ${visitors}`);

// 7
const tableNumber = 17;
console.log(`7. მაგიდა კენტია: ${tableNumber % 2 === 1}`);

// 8
const budget = 60;
console.log(`8. ბიუჯეტში ვართ: ${total <= budget}`);

// 9
const promoCode = "NY2027";
const typedCode = "ny2027";
console.log(`9. კოდი სწორია: ${typedCode === promoCode}`);

// 10
const giftCount = 3;
const giftCountFromForm = "3";
console.log(`10. == : ${giftCount == giftCountFromForm}, === : ${giftCount === giftCountFromForm}`);

// ნაწილი 3: ლოგიკა

// 11
console.log(`11. ტექსტად: ${"10" > "9"}, რიცხვად: ${10 > 9}`);

// 12
const isMember = true;
console.log(`12. უფასო მიწოდება: ${total >= 50 && isMember}`);

// 13
const isWeekend = false;
const isHoliday = true;
console.log(`13. საჩუქრის შეფუთვა: ${isWeekend || isHoliday}`);

// 14
const isSoldOut = false;
console.log(`14. მარაგშია: ${!isSoldOut}`);

// 15
const kidAge = 12;
console.log(`15. საბავშვო კონკურსი (10–18): ${kidAge >= 10 && kidAge <= 18}`);

// ნაწილი 4: კონვერტაცია

// 16
const qtyFromForm = "3";
console.log(`16. ფორმის შეკვეთა: ${Number(qtyFromForm) * ornamentPrice} ₾`);

// 17
const sizeText = "25cm";
console.log(`17. Number: ${Number(sizeText)}, parseInt: ${parseInt(sizeText)}`);

// 18
const inputText = "ხუთი";
console.log(`18. ეს რიცხვია: ${!Number.isNaN(Number(inputText))}`);

// 19
const orderId = String(2027) + "-NY";
console.log(`19. შეკვეთა: ${orderId}, ტიპი: ${typeof orderId}`);

// ნაწილი 5: რიგი

// 20. ჩემი პროგნოზი: true
// ნაბიჯები: 10 * 2 = 20; 5 + 20 = 25; "4" * 2 = 8 (ტექსტი რიცხვად იქცევა);
// 25 > 20 არის true; 8 === 8 არის true; true && true არის true.
console.log(`20. ${5 + 10 * 2 > 20 && "4" * 2 === 8}`);