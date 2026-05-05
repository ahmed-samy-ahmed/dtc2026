
// var courses = [ ["full Stack" , 3000 , "1/1/2026"] ,
//                 ["Flutter" , 3000 , "1/5/2026"] ,
//                 ["ICDL" , 950 , "14/5/2026"] ]
// function view(){
//     var row = document.createElement("tr")
//     var cellName = document.createElement("td")
//     var cellPrice = document.createElement("td")
//     var cellDate = document.createElement("td")
//     for( i=0 ; i< courses.length ; i++){
//         // document.getElementById("tblData").innerHTML += "<tr> <td> " + courses[i][0] +"</td> <td> " + courses[i][1] +" </td> <td> " + courses[i][2] +" </td>   </tr>"
//         cellName.textContent = courses[i][0]
//         cellPrice.textContent = courses[i][1]
//         cellDate.textContent = courses[i][2]
//         row.appendChild(cellName)
//         row.appendChild(cellPrice)
//         row.appendChild(cellDate)

//         document.getElementById("tblData").appendChild(row)

//     }
// }
// view()

// function addCourse(){
    
    // if( courseName =="" || price ==""  || CDate==""){
        //     alert("من فضلك أدخل بيانات")
        // }
        // else{
            //     let testPrice = /[0-9]/.test(price)
            
            //     if(courseName.length > 10 && testPrice){
                //         let newCourse = [courseName ,price , CDate ]
                //         courses.push(newCourse)
                //         document.getElementById("tblData").innerHTML =""
                //         view()
                //     }
                //     else{
                    //         alert("أدخل اسم الكورس أكبر من 10 حروف")
                    //     }       
                    // }
                    
                    
    // let courseName = document.getElementById("courseName").value 
    // let price = document.getElementById("price").value
    // let CDate = document.getElementById("date").value
    // courses.push([courseName , price , CDate])

    // var row = document.createElement("tr")
    // var cellName = document.createElement("td")
    // var cellPrice = document.createElement("td")
    // var cellDate = document.createElement("td")

    // for( i=0 ; i< courses.length ; i++){
    //     // document.getElementById("tblData").innerHTML += "<tr> <td> " + courses[i][0] +"</td> <td> " + courses[i][1] +" </td> <td> " + courses[i][2] +" </td>   </tr>"
    //     cellName.textContent = courses[i][0]
    //     cellPrice.textContent = courses[i][1]
    //     cellDate.textContent = courses[i][2]
    //     row.appendChild(cellName)
    //     row.appendChild(cellPrice)
    //     row.appendChild(cellDate)

    //     document.getElementById("tblData").appendChild(row)
    // }

    // document.getElementById("courseName").value =""
    // document.getElementById("price").value =""
    // document.getElementById("date").value =""

// }


//  انشاء مصفوفة لحفظ البيانات
var courses 
if (localStorage.getItem("coursesData") != null){
    courses = JSON.parse(localStorage.getItem("coursesData") )
}
else{
    courses=[]
}

//viewCourses علشان كل ما اشغل البراوزر ينفذ الدالة 
window.onload = function(){
    viewCourses()
}

// اضافة كورس جديد
function addCourse(){

    // بستقبل البيانات من اليوزر 
    let courseName = document.getElementById("courseName").value
    let price = document.getElementById("price").value

    // اضافة البيانات الى المصفوفة الرئيسية
    courses.push({cName: courseName , cPrice:price })
    
    // وتحويلها الى نص localStorage انشئ ملف على 
    localStorage.setItem("coursesData" , JSON.stringify(courses))

    // استدعاء الدالة اللى بتعرض البيانات
    viewCourses()

}

// دالة عرض البيانات
function viewCourses(){

    // استدعاء لمنطقة عرض البيانات على الصفحة ( الجدول ) وبفضي البيانات بتاعته
    let tbl = document.getElementById("tblData")
    tbl.innerHTML =""

    // بعمل تكرار على كل عناصر المصفوفة علشان اضيفها فى الخانات الخاصة بها
    courses.forEach( (item , index) =>{
        // انشاء صف
        let row = document.createElement("tr")

        // انشاء خلية واضافة اسم الكورس لها
        let couName = document.createElement("td")
        couName.textContent = item.cName

        // انشاء خلية واضافة سعر الكورس لها
        let couPrice = document.createElement("td")
        couPrice.textContent = item.cPrice

        // اضافة الخلايا الى الصف واضافة الصف الى الجدول
        row.appendChild(couName)
        row.appendChild(couPrice)
        tbl.appendChild(row)

    });
}


