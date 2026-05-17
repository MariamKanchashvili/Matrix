// დავალება 1: 
// მოცემულია მასივები:
// const arr1 = [1, 2, 3, 4, 5];
// const arr2 = [3, 5, 7, 9];
//  nested for loop გამოყენებით იპოვე საერთო ელემენტები.

const arr1 = [1, 2, 3, 4, 5];
const arr2 = [3, 5, 7, 9];
let commonItems = []
for (let i = 0; i < arr1.length; i++) {

    for (let j = 0; j < arr2.length; j++) {
        if (arr1[i] === arr2[j]) {
            commonItems.push(arr1[i])
        }
    }

}
console.log('დავალება 1 : ორი მასივიდან საერთოებია:', commonItems)

// დავალება 2:
// რიცხვების პირამიდა
// დაწერე პროგრამა, რომელიც ასეთ შედეგს დაბეჭდავს (n = 5):
// 1
// 2 2
// 3 3 3
// 4 4 4 4
// 5 5 5 5 5


let n = 5;
console.log('დავალება 2')
for (let i = 1; i <= n; i++) {
    let str = '';


    // for (let k = 1; k <= n - i; k++) { // ამის დამატებით პირამიდის ფორმა ექნება კიდეც ,თუმცა ვინაიდან პირობა სხვა ფორმას მოითხოვდა ამას ვაკომენტარებ.
    //      str += ' '; 

    // }

    let str2 = '';
    for (let j = 1; j <= i; j++) {
        str2 += i + ' ';
    }

    console.log(str + str2);
}

// დავალება 3:
// Prime რიცხვების პოვნა
// 1-დან 100-მდე იპოვე ყველა prime (მარტივი) რიცხვი nested loop გამოყენებით.

// 2-დან 100-მდე გადავუყვებით რიცხვებს
let empty = []
for (let num = 2; num <= 100; num++) {

    // თავიდან ვვარაუდობთ,
    // რომ რიცხვი მარტივია
    let isPrime = true;


    // ვამოწმებთ რიცხვი
    // იყოფა თუ არა სხვა რიცხვებზე
    for (let i = 2; i < num; i++) {

        // თუ ნაშთი 0-ია
        // ესეიგი იყოფა
        if (num % i === 0) {

            // მაშასადამე prime აღარ არის
            isPrime = false;

      
            break;
        }
    }


    if (isPrime) {
        empty.push(num)

    }
} console.log('დავალება 3 :', empty)

// //დავალება 4:
// ვარსკვლავების კვადრატი
// დაწერე პროგრამა, რომელიც nested for loop გამოყენებით დაბეჭდავს n x n ზომის კვადრატს.

// მაგალითი (n = 4):

// ****
// ****
// ****
// ****
console.log("დავალება 4 :")
let x = 4;


// გარეთა loop -> სტრიქონები
for (let i = 1; i <= x; i++) {

    let stars = '';

    for (let j = 1; j <= x; j++) {
        stars += '*'
    }

    console.log( i,stars);
}// თუ i არ გამოვიტანე არ იბეჭდება ხაზებზე ავტომატურად .

// // დავალება 5:
// const matrix = [
//   [1, 2, 3],
//    [4, 5, 6],
//    [7, 8, 9]
//  ];

// // nested for loop გამოყენებით გამოთვალე ყველა ელემენტის ჯამი და იპოვეთ მაქსიმალური რიცხვი

  const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
 ];

console.log("დავალება 5 :")

let sumArr=0  //აქ შევინახე სრული ჯამი მატრიცის 

let maxSum = 0  // აქ შევინახე ყველაზე დიდი ჯამი

// გადავუაროთ რიგებს
for(let i = 0; i < matrix.length; i++) {


    let sum = 0

    for(let j = 0; j < matrix[i].length; j++) {

        // ვუმატებთ ელემენტს ჯამში
        sum += matrix[i][j]
        sumArr+=matrix[i][j]

    }


    if(sum > maxSum) {

        maxSum = sum

    }

    console.log("i-ს ჯამი:", sum)
   

}

// საბოლოოდ ყველაზე დიდი ჯამი
console.log("მაქსიმალური i-ის ჯამი:", maxSum)
console.log("მატრიცის ჯამი:",sumArr)

//დავალება 6:
 const arr = ["a", "b", "c"];

// nested for loop გამოყენებით დაბეჭდე ყველა შესაძლო წყვილი


console.log("დავალება 6 - მასივის ყველა შესაძლო წყვილია:")
for( i=0;i<arr.length;i++){

    for(j=0;j<arr.length;j++){
        
 console.log(arr[i],arr[j])
    }


}

