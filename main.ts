/**
 * @author Daren
 * @version 1.0.0
 * @date 2025-12-12
 * @fileoverview This program keeps track of car stats, gas fill-ups, and oil changes
 */

// Processing 

function oilChange(mileage: number, oilChangeKM: number): boolean {
  if ((mileage - oilChangeKM) >= 5000) {
    console.log("An oil change was done.");
    return true;
  } else {
    return false;
  }
}

function carStats(odometer: number, oilChangeKM: number, carColor: string, carModel: string, gasCost: number[]): string {
  let info: string = "";
  info = info + "Car Model: " + carModel + " ";
  info = info + "Car Color: " + carColor + " ";
  info = info + "Odometer: " + odometer + " km ";
  info = info + "Last Oil Change: " + oilChangeKM + " km ";

  let count: number = 0;
  let i: number = 0;
  while (i < 10) {
    if (gasCost[i] > 0) {
      count = count + 1;
    }
    i = i + 1;
  }
  info = info + "Number of Fill-Ups: " + count + " ";
  return info;
}

function wrapCar(): string {
  let colour: string = prompt("Enter a new colour for your car:") || "Unknown";
  return colour;
}

function drive(odometer: number): number {
  let randomKM: number = Math.floor(Math.random() * 901) + 100; // 100-1000 km
  return randomKM;
}

function fillUp(gasCost: number[]): void {
  let costString: string = prompt("Enter cost to fill up:") || "0";
  let cost: number = parseFloat(costString);

  let i: number = 0;
  while (i < 10) {
    if (gasCost[i] == 0) {
      gasCost[i] = cost;
      i = 10; // end loop
    } else {
      i = i + 1;
    }
  }
}

function displayCostToFillUp(gasCost: number[]): number {
  let total: number = 0;
  let count: number = 0;
  let i: number = 0;

  console.log("Costs for all fill-ups:");
  while (i < 10) {
    if (gasCost[i] > 0) {
      console.log("$" + gasCost[i]);
      total = total + gasCost[i];
      count = count + 1;
    }
    i = i + 1;
  }

  let average: number = 0;
  if (count > 0) {
    average = total / count;
  }

  console.log("Average cost: $" + average);
  return average;
}

let odometer: number = 65000;
let oilChangeKM: number = 65000;
let carColor: string = "Blue";
let carModel: string = "Honda";
let gasCost: number[] = new Array(10);

let x: number = 0;
while (x < 10) {
  gasCost[x] = 0;
  x = x + 1;
}
gasCost[0] = 74.00;

console.log("Initial Car Stats:");
console.log(carStats(odometer, oilChangeKM, carColor, carModel, gasCost));

let droveKM: number = drive(odometer);
odometer = odometer + droveKM;
console.log("You drove " + droveKM + " km");
console.log("New odometer: " + odometer);

let needsOil: boolean = oilChange(odometer, oilChangeKM);
if (needsOil) {
  oilChangeKM = odometer;
} else {
  console.log("Your car does not need an oil change.");
}

fillUp(gasCost);
displayCostToFillUp(gasCost);

carColor = wrapCar();

// Output 

console.log("Updated Car Stats:");
console.log(carStats(odometer, oilChangeKM, carColor, carModel, gasCost));

console.log("Done.");
