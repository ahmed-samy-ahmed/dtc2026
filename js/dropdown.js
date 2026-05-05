// alert("Welcome JS")        //  رسالة فى نافذة
// document.writeln("Welcome Document")    //  رسالة فى مجتوى الصفحة
// prompt("what is your name?")      //  رسالة بها سؤال ومكان للاجابة
// confirm("Are you sure to delete data?")   //ok , cancel رسالة تأكيد واجابتها 
// console.log("Welcome Console ")   // رسالة فى نافذة الكونسول 



//  Variables   المتغيرات       مخزن مؤقت للبيانات وممكن تتغير قيمته فى اى وقت أثناء تشغيل البرنامج
// Constants        الثوابت مخزن للبينات بس لا يمكن تغيير قيمته اثناء تشغيل البرناج

//   let  /  var  





let user = "ahmed"
user = "mohamed"
user = "ali"
user = "Amr"
let employeeAge = 20 

var height = 3 
var height = 5

var student = "mohamed"
var arabic = 60
var math = 70
var science = 65
var total = arabic+math+science

// alert( "Student Name: " + student + " Total is: " + total)


const pi = 3.14
// pi = 20.5            error 

// alert(pi)


var radius = 8
const p = 3.14
var area = p*radius*radius 
document.write("<h1> مساحة الدائرة = "  + area  +  "</h1>")


//  array   المصفوفة

                //     0   , 1 , 2  ,  3          index
var studentData = ["ahmed" ,60 , 70 , 65 ]
var sum = studentData[1] + studentData[2] + studentData[3]
// alert("Student Name: " + studentData[0] + " Total: " + sum )


var empAge
empAge = 22

const b_date = "1/5/2000"

console.log(empAge)




// console.log(stuData)


// document.write("<h1>Student Name:" +  stuData[0] +"</h1>" + "<h1> Address: " + stuData[1] + "</h1>" +
//     "<h1> Age:" + stuData[2] +  "</h1>"
// )


var stuData = ["mohamed" , "mansoura" , 15 , "0100000000" , "16565465464"]

//  اضافة عنصر جديد على المصفوفة    push  ,  unshift

console.log(stuData)
// stuData.push("male" ,"aaaa" , "dddd")                //  اضافة عنصر فى آخر المصفوفة
// stuData.unshift("male")             //  اضافة عنصر فى أول المصفوفة

// حذف عناصر من المصفوفة      shift  ,  pop
// stuData.shift()             //  حذف عنصر من أول المصفوفة
// stuData.pop()               //  حذف عنصر من آخر المصفوفة

// delete stuData[2]              //  حذف عنصر محدد من المصفوفة حسب رقم الاندكس

//      استقطاع جزء من الصفوفة    slice
     // رقم اندكس النهاية , رقم اندكس البداية 
console.log(stuData.slice(1,3))

//      استقطاع جزء من المصفوفة وبتأثر على المصفوفة الرئيسية    splice 
     // عدد العناصر التى يتم استقطاعها , رقم اندكس البداية 
console.log(stuData.splice(1,3))

var x = [55,77,,66,44,22,33,44]

// document.write(x.reverse(x.sort()))    //  ترتيب لعناصر المصفوفة sort  --  عكس ترتيب عناصر المصفوفة reverse

document.write(stuData.concat(x))  // دمج لعناصر أكثر من مصفوفة  concat

// document.write(x.join("--------"))

var employees = { address:"Cairo" , age:40 , empName:"amr" ,NID:"545646486778"}
console.log(employees.empName)

var courses = [ ["Full Stack" , 3000] , ["ICDL" , 900]  , ["Graphics" , 2000] ]

document.write("<br>")
document.write(courses[2][0])


//   Branching   التفرع            if   /  switch

// if (الشرط)  {
     // الكود اللى هيتنفذ فى حالة تحقق الشرط
// }
// else{
     // الكود اللى هيتنفذ فى حالة عدم تحقق الشرط  
// }

// let deg = 50
// if(deg>=50){
//      alert("ناجح")
// }
// else{
//      alert("راسب")
// }

// let sal = 4000
// if(sal<8000){
//      alert("يستحق الزيادة")
// }
// else{
//      alert("لا يستحق الزيادة")
// }

// let username = "mohamed"
// let pass = "123456"

// if(username == "mohamed" || pass == "123456"){
//      // alert("Welcome")
//      // window.location.href="index.html"         //  انتقل لصفحة أخرى
// }
// else{
//      alert("Error")
// }

// // >=90  exc  ,   >=80   V.G   ,  >=70   Good   ,  >=50  Pass   ,  <50  failed

// var degree = 77
// if(degree>=90){
//      alert("Excellent")
// }
// else if(degree>=80){
//      alert("Very Good")
// }
// else if(degree>=70){
//      alert("Good")
// }
// else if(degree>=50){
//      alert("Pass")
// }
// else{
//      alert("failed")
// }



// var password = prompt("Enter Your Password")
// if(password == "1234"){
//      alert("Welcome")
// }
// else{
//      alert("Error")
// }

// var d = prompt("Enter Your Degree")
// d = Number(d)
// if(d>=50){
//      alert("نااااااااجح")
// }
// else{
//      alert("راااااااااسب")
// }




// var day = "sun"
// switch(day){
//      case "sat":
//      case "saturday":
//           alert("اليوم الأول")
//           break
//      case "sun":
//      case "sunday":
//           alert("اليوم الثانى")
//           break
//      case "mon":
//           alert("اليوم الثالث")
//           break
//      case "tue":
//           alert("اليوم الرابع")
//           break
//      case "wed":
//           alert("اليوم الخامس")
//           break
//      case "thu":
//           alert("اليوم السادس")
//           break
//      case "fri":
//           alert("اليوم السابع")
//           break
//      default:
//           alert("Invalid Day")
// }


// var dd = "sat"
// if(dd=="sat"){
//      alert("اليوم الأول")
// }
// else if(dd=="sun"){
//      alert("اليوم الثانى")
// }
// else{
//      alert("invalid Day")
// }




// var deg = 150

// if(deg>100 || deg<0){
//      alert("أدخل رقم مقبول")
// }
// else if(deg>90){
//      alert("ممتاز")
// }
// else if(deg>=80){
//      alert("جيد جدا")
// }
// else if(deg>=60){
//      alert("جيد")
// }
// else if(deg>=50){
//      alert("مقبول")
// }
// else if(deg<50){
//      alert("راسب")
// }
// else{
//      alert("أدخل قيمة صحيحة")
// }



// looping   for  /  while   /   do while  / foreach

// for( start value ; end value ; step ){
     // repeated code 
// } 

for( i=1 ; i<=14 ; i+=4 ){
     document.write("<h1>" + i + "-Welcome </h1>")
}

// i++  /   i=i+1    /   i+=1        بيزودوا 1
//          i=i+2   /    i+=2           بيزود 2


for(j=10 ; j>=1 ; j-=1 ){
     document.write("<br>" + j)
}

document.write("<br>")


// رسم فانوس 
document.write("<div style='text-align:center'>")

for(a=1 ; a<=10 ; a++){
     for(b=1 ; b<=a ; b++){
          document.write("*")
     }
     document.write("<br>")
}
for(x=10 ; x>=1 ; x--){
     for(y=1 ; y<=x ; y++){
          document.write("*")
     }
     document.write("<br>")
}
for(z=1 ; z<=4 ; z++){

     for(k=1 ; k<=z ; k++){
          document.write("*")
     }
     document.write("<br>")
}
document.write("</div>")



// مجموع الارقام من 1 الى 10 
var sum = 0
for(n=1 ; n<=10 ; n++){
     sum = sum + n             // 1 , 3 , 6 .........  55  
}
document.write(sum)


var employees = ['mohamed' , 'ahmed' , 'omar' , 'khaled' , 'karim' , 'ali' , 'mahmoud' ]

for( emp = 0 ; emp<employees.length ; emp++  ){
     document.write(employees[emp])
}


//    function    الدوال   كود بيتخزن باسم معين لحين استدعائهم

// function fun-name(paramaters[optional]){
     // code
// } 


// function msg(){
//      alert("Welcome Function")
// }

// msg()


// function totalFun(){
//      let num1 = 50
//      let num2 = 70
//      let tot = num1 + num2
//      alert(tot)
// }

// totalFun()

function totalFun(){
     let num1 = 50
     let num2 = 70
     let tot = num1 + num2
     return tot
     // alert("Hiiiiiiiiiiiiiiii")          return غير مسموح به بعد 
}

// alert(totalFun())

document.write("<h1>" + totalFun() + "</h1>")

console.log(totalFun())




function msgFun(){
     alert("Welcome  To Function")
}






// msgFun("Ahmed")

// msgFun("Omar")

// msgFun("Amr")


function totalNums( n1 , n2 , uName ){
     let s = n1+n2
     alert(" نتيجة " + uName + s)
}

// totalNums(9 , 4 , "mohamed" )

// totalNums(5,4)

// totalNums(15 , 6)


//  anonymous function           دالة بدون اسم

var anonFun = function(usernameFun){
     alert("Welcome " + usernameFun)
}

// anonFun("ahmed")


// arrow function   

var arr = (userArrow)=>{
     alert("Welcome " + userArrow +" Arrow function" )
}

// arr("mohamed")



var data = ["aaaa" , "bbbbb" , "cccccc" , "dddddd" , "eeeeeeeee" , "fffffffff"]
// for(d=0 ; d<data.length ; d++){
//      console.log(data[d])
// }


data.forEach((empData)=>{
     document.write("<h1>" + empData +"</h1>")
})



//  DOM  (Document Object Model)

// id  , class ,  tag 


// by Tag Name
// alert(document.getElementsByTagName("h1")[0].innerHTML)

// By Class Name
// alert(document.getElementsByClassName("dtc")[1].textContent)

// By ID
// alert(document.getElementById("first").textContent)


// alert(document.querySelectorAll("h1")[10].textContent)


// علشان اوصل للقيمة اللى جوه التاج
// innetText      بتعرض المحتوى النصى داخل التاج فقط
// textContent      بتعرض المحتوى النصى داخل التاج وحتى لو فيه مسافات
// innerHTML        بتعرض اى تاج موجودة داخل التاج الرئيسية


function view(){
     document.getElementById("msg").textContent = ""
     alert("JavaScript")
}



function login(){
     var username = document.getElementById("user").value 
     var pass = document.getElementById("pass").value

     if(username == "ahmed" && pass=="1234" ){
          window.location.href = "home.html"
     }
     else{
          document.getElementById("errMsg").textContent = "invalid username or password"
     }
}

document.links[1].title = "ahmed Course"


function chngImg(){
     document.images[0].src = "images/content1.jpg"
     document.images[0].title = "new image"
     // document.body
     // document.forms[1]

     var itm = document.getElementById("head")
     // itm.style.color = "red"
     // itm.style.backgroundColor = "yellow"
     // itm.style.fontSize = "150px"
     // itm.style.width = "50%"

     itm.style.cssText = "background-color:yellow ; color:red ; font-size:150px ; width:50%"

}







function chngGreen(){
     document.body.style.backgroundColor = "green"
}

function chngRed(){
     document.body.style.backgroundColor = "red"
}

function chngBlue(){
     document.body.style.backgroundColor = "blue"
}

function chngPink(){
     document.body.style.backgroundColor = "pink"
}


function chngTheme(col , txt){
     document.body.style.backgroundColor = col
     document.body.style.color= txt
}









function addAtt(){
     // document.getElementById("attr").setAttribute("title" , "mansoura University")        اضافة خاصية للتاج
     // document.getElementById("attr").setAttribute("class" , "mansoura")

     // document.getElementById("attr").className = "dtc"             تبديل للكلاس بالاسم الجديد ( بتشيل كل اللى موجود وتضيف الجديدة )


     // document.getElementById("attr").classList.add("dtc")         اضافة كلاس للقائمة     add class 

     // document.getElementById("attr").classList.remove("aaa")      حذف كلاس من القائمة      remove class

     // document.getElementById("attr").classList.toggle("dtc")      تبديل للكلاس      toggle class


}


