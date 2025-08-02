import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'TaskBasicOfTs';

  constructor(){
//User Login Check
//Show dashboard if user is logged in; else redirect to login page.
//Note: username = user password = 123
console.log("====================================================")

let username:string="user"
let password:number=123
if(username=="user" && password==123){
  console.log("user is logged..!")
}else{
  console.log("redirect to login page..!")
}

//Payment Method
//Process payment based on selected method.
//(just log Payment processed via <payment method name>)
//Note: Payment Methods: Credit Card, Debit Card, UPI, Cash,
console.log("====================================================")

let method:string="Credit Card"
if(method=="Credit Card"){
  console.log("Dear Customer You Have Been Selected Credit Card Payment Method..!");
  console.log("Thank You..!");
}else if(method=="Debit Card"){
  console.log("Dear Customer You Have Been Selected Debit Card Payment Method..!");
  console.log("Thank You..!");
}else if(method=="UPI"){
  console.log("Dear Customer You Have Been Selected UPI Payment Method..!");
  console.log("Thank You..!");
}else if(method=="Cash"){
  console.log("Dear Customer You Have Been Selected Cash Payment Method..!");
  console.log("Thank You..!");
}else{
  console.log("Select Valid Method")
}

//Print Numbers 1 to 10 using for
console.log("====================================================")

for(let num = 1;num<=10;num++){
  console.log(num);
}

//Use a for loop to print numbers even number between 1 to 20 in the console.
console.log("====================================================")

for(let num = 1;num<=20;num++){
  if(num%2==0){
    console.log(num);
  }
}

//Print Student Names Using While Loop
//Define an array of student names and print each name using a while loop
console.log("====================================================")

let name:string[]=["Ram","Krishna","Hari","Radha","Rukhmini"]
let i:number=0
while(i<name.length){
  console.log(name[i])
  i++
}

//Filter Students by Age
//Define an array of student objects (with id, name, age). Using a for loop, print details of students whose age is greater than 20.
console.log("====================================================")
let student=[
  {
    id:101,
    name:"Ram",
    age:23
  },
  {
    id:102,
    name:"Sita",
    age:21
  },
  {
    id:103,
    name:"Radha",
    age:20
  },
  {
    id:104,
    name:"Krishna",
    age:25
  }
]

for(let i=0;i<student.length;i++){
  if(student[i].age>20){
    console.log(student[i])
  }
}


//Login Attempt Simulation
//Using a do...while loop, simulate login attempts until a maximum of 3 tries are completed.
  }
}
