let orders = [
  ["Coffee", "Tea", "Lemonade"],
  ["Doughnut", "Muffin", "Bagel"]
];
console.log("Number of drinks:", orders[0].length);
console.log("Number of pastries:", orders[1].length);
console.log("First drink:", orders[0][0]);
console.log("Third pastry:", orders[1][2]);

console.log("Second drink:", orders[0][1]);
console.log("Second pastry:", orders[1][1]);

console.log("Third drink:", orders[0][2]);
console.log("First pastry:", orders[1][0]); 

let row, item;

row = 0;
item = 0;
console.log("Selected item:", orders[row][item]);

row = 1;
item = 2;
console.log("Selected item:", orders[row][item]);

row = 0;
item = 1;
console.log("Selected item:", orders[row][item]);
for (let item = 0; item < orders[0].length; item++) {
  console.log(orders[0][item]);}
orders[0].push("Flat White");
console.log("Updated number of drinks:", orders[0].length);
let row1 = 0;
let item1 = 3;
console.log("Selected order:", orders[row1][item1]);
