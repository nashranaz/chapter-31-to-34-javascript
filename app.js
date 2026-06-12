//problem1

  document.write(new Date());

  //problem 2

  const months = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];
  
  const now = new Date();
  const currentMonth = months[now.getMonth()];
  
  alert("Current month: " + currentMonth);

  
  //problem 3

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  const now = new Date();
  const today = days[now.getDay()];
  
  alert("Today is " + today);

   
  //problem 4

  const now = new Date();
const day = now.getDay(); 

if (day === 0 || day === 6) {
  document.write("It's Fun day");
} else {
  document.write("It's a working day");
}

  //problem 5

  const now = new Date();
const date = now.getDate(); 

if (date < 16) {
  document.write("First fifteen days of the month");
} else {
  document.write("Last days of the month");
}


  //problem 6

  const now = new Date();
const milliseconds = now.getTime();
const minutes = milliseconds / (1000 * 60);

document.write("Current Date: " + now + "<br>");
document.write("Elapsed milliseconds since January 1, 1970: " + milliseconds + "<br>");
document.write("Elapsed minutes since January 1, 1970: " + minutes);



  //problem 7

  const now = new Date();
const hours = now.getHours(); 

if (hours < 12) {
  alert("Its AM");
} else {
  alert("Its PM");
}


  //problem 8

  const laterDate = new Date(2020, 11, 31, 0, 0, 0); 
document.write("Later date: " + laterDate);

  //problem 9

  const ramadanStart = new Date(2015, 5, 18);
const today = new Date();

const diffTime = today - ramadanStart;
const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

alert(diffDays + " days have passed since 1st Ramadan, 2015");


  //problem 10

  const referenceDate = new Date(2015, 11, 5, 22, 50, 16); 
const startOf2015 = new Date(2015, 0, 1, 0, 0, 0); 

const diffSeconds = Math.floor((referenceDate - startOf2015) / 1000);

document.write("On reference date " + referenceDate + ",<br>");
document.write(diffSeconds + " seconds had passed since beginning of 2015");

//problem 11

const now = new Date();
const currentDate = new Date(now); 

document.write("current date: " + now + "<br>");

now.setHours(now.getHours() - 1);
document.write("1 hour ago, it was " + now);

//problem 12

const now = new Date();
const currentDate = new Date(now);

now.setFullYear(now.getFullYear() - 100);

alert("current date: " + currentDate + "\n100 years back, it was " + now);

//problem 13

const age = prompt("Enter your age:");
const currentYear = new Date().getFullYear();
const birthYear = currentYear - age;

document.write("Your age is " + age + "<br>");
document.write("Your birth year is " + birthYear);

//problem 14


const customerName = prompt("Enter Customer Name:");
const units = parseFloat(prompt("Enter Number of Units:"));
const chargesPerUnit = parseFloat(prompt("Enter Charges per Unit:"));
const lateSurcharge = parseFloat(prompt("Enter Late Payment Surcharge:"));

const months = ["January", "February", "March", "April", "May", "June",
                "July", "August", "September", "October", "November", "December"];
const currentMonth = months[new Date().getMonth()];

const netAmount = units * chargesPerUnit;
const grossAmount = netAmount + lateSurcharge;

const netAmountFixed = netAmount.toFixed(2);
const lateSurchargeFixed = lateSurcharge.toFixed(2);
const grossAmountFixed = grossAmount.toFixed(2);

document.write(`
  <div class="bill">
    <h2>K-Electric Bill</h2>
    <p><strong>Customer Name:</strong> ${customerName}</p>
    <p><strong>Month:</strong> ${currentMonth}</p>
    <p><strong>Number of units:</strong> ${units}</p>
    <p><strong>Charges per unit:</strong> ${chargesPerUnit}</p>
    <br>
    <p><strong>Net Amount Payable (within Due Date):</strong> ${netAmountFixed}</p>
    <p><strong>Late payment surcharge:</strong> ${lateSurchargeFixed}</p>
    <p><strong>Gross Amount Payable (after Due Date):</strong> ${grossAmountFixed}</p>
  </div>
`);