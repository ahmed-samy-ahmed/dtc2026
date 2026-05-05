
//    setInterval    -     setTimeOut

// setTimeout( function(){
//     // alert("Welcome")
//     // document.getElementById("f").style.display = "none"
//     document.getElementById("f").style.color = "red"
//     window.location.href = "crud.html"   // علشان يتنقل لصفحة أخرى بعد فترة محددة
// } , 5000 )



// setInterval ( function(){
    // alert("Welcome SetInterval")
// } , 6000 )



//  اظهار التوقيت وبيتغير كل ثانية
setInterval ( function(){
    var myDate = new Date()
    var hours = myDate.getHours()
    var minutes = myDate.getMinutes()
    var seconds = myDate.getSeconds()
    document.getElementById("f").textContent = hours + ":" + minutes + ":" + seconds
}
 , 5000
)

// var x = [ 10 , 20 , "ahmed" , "mansoura"]
// alert(x.length)



var username = "ahmed samy"
// alert(username.length)         // عدد حروف النص
// alert(username.toUpperCase())   // تحويل النص لحروف كابيتال
// alert(username.toLowerCase())       // تحويل النص لحروف صغيرة
// alert(username.includes("rty"))         // التأكد من وجود نص داخل المتغير         
// alert(username.indexOf("my"))            // البحث عن رقم اندكس لحروف محددة
// alert(username.slice(2 , 3 ))               // استقطاع جزء من النص
// alert(username.replace("ahmed" , "mohamed"))     // تبدل النص بدل نص آخر
// alert(username.trim())    //  تقص المسافات فى أول النص وآخره



// constructr function

// function confirm( username , pass){
//     this.username = username
//     this.pass = pass
    
//     this.show = function(){
//         alert("username is: " +this.username + " His Password: " + this.pass)
//     }
//     this.viewPass = function(){
//         alert(this.pass)
//     }
// }

// var confirm1 = new confirm("ahmed" , "123456")
// // confirm1.show()
// // confirm1.viewPass()

// var conf = new confirm("mohamed" , "987654")
// // conf.show()
// // conf.viewPass()


// // constructor function
// function employees( empName , address , age , salary){
//     // ----------- constuctors ---------------------------------------------
//     this.empName = empName
//     this.address = address
//     this.age = age
//     this.salary = salary

//     // --------------------- methods------------------------
//     this.sal = function(){
//         alert("Employee Name: " + this.empName + " Salary Is: " + this.salary)
//     }

//     this.add = function(){
//         alert("Address: " + this.address)
//     }
// }

// //  باخد اوبجكت من الفانكشن
// var employee1 = new employees("ahmed" , "Mansoura" , 20 , 6000)
// alert(employee1.sal())

// var employee2 = new employees("Mohamed" , "Cairo" , 25 , 9000)
// employee2.sal()
// employee2.add()



class employees{
    #tax = .1               // encapsulation   التغليف
    constructor(empName , address , age , salary){
        this.empName = empName
        this.address = address
        this.age = age
        this.salary = salary
    }
    //  ----------------- Methods ---------------------
    sal(){
        alert("Employee Name: " + this.empName + " Salary Is: " + this.salary)
    }

    empAdd(){
        alert("Address: " + this.address)
    }
    netSal(){
        var net = this.salary - (this.#tax*this.salary)
        alert(net)
    }
}

//   ------------------- Encapsulation  التغليف ------------------------

var emp2 = new employees("Omar" , "Cairo" , 40 , 15000)
emp2.netSal()




// emp1.sal()
// emp1.empAdd()

//  OOP ====>  encapsulation  التغليف  /  abstraction  التجريد   /  inheritance التوريث  / polymorphism  تعدد الأشكال

// inheritance  التوريث

class engineer extends employees{
    constructor( empName , address , age , salary, proj){
        super(empName , address , age , salary )
        this.proj = proj
    }

    EngProj(){
        alert("Engineer NAme: " + this.empName + " Project: " + this.proj)
    }
    empAdd(){
        alert("Address: " + this.address)
    }
}

var eng1 = new engineer("omar" , "Alex" , 30 , 13000 , "New Cairo")
eng1.empAdd()

// eng1.EngProj()
// eng1.sal()

class construction extends engineer{
    constructor(empName , address , age , salary, proj , num){
        super(empName , address , age , salary, proj)
        this.num = num
    }
}

var const1 = new construction("ali" , "Tanta" , 20 , 17000 , "New Mansoura" , 60)
// alert(const1.num)   //  بيانات داخل الكلاس
// const1.EngProj()    // دالة داخل الأب
// const1.sal()        // دالة داخال الجد


