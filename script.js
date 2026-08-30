/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];
const names = ["Suraj", "John", "Alice", "David", "Priya"];
const professions = ["Developer", "Designer", "Teacher", "Doctor", "Manager"];

let id =4;
function PrintDeveloperbyMap() {
  //Write your code here , just console.log
  const nArr = arr.map((ele) => ele.profession === 'developer'? printObj(ele):null);
  
}

function PrintDeveloperbyForEach() {
  //Write your code here , just console.log
  arr.forEach((ele)=>{
    if(ele.profession === 'developer')
        printObj(ele);
  })
}

function addData() {
  //Write your code here, just console.log
  arr.push(
   sendNewObj()
  )
  console.log("Employee List : ");
  arr.forEach(ele => printObj(ele));

}

function removeAdmin() {
  //Write your code here, just console.log
  arr= arr.filter(ele=> !(ele.profession === 'admin'));
  arr.forEach(ele => printObj(ele));
}

function concatenateArray() {
  //Write your code here, just console.log
  const obj1= sendNewObj();
  const obj2 = sendNewObj();
  const obj3 = sendNewObj();
  arr= arr.concat(obj1,obj2,obj3);
  arr.forEach(ele => printObj(ele));
}

function sendNewObj(){
  return ({
    id: id++,
      name: randomItem(names),
      age: Math.floor(Math.random() * 43) + 18,
      profession: randomItem(professions)
  })
}
function printObj(obj){
  console.log(
    Object.entries(obj).map(([key,value])=>`${key}: ${value}`).join(", ")
  );
}
function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
