// ======= Student Management System ========
const prompt = require("prompt-sync")();
let StudentList = []
let x = 0;
while (x != 6) {
    x = Number(prompt(`
    Enter Choice : 
    1. Add Student
    2. View All Students
    3. Search Student
    4. Delete
    5. Update
    6. Exit
`))
    switch (x) {
        case 1:
            const name1 = String(prompt("Eneter Name : "))
            const age1 = Number(prompt("enter age : "))
            const course1 = String(prompt("Enter course : "))

            const newStudent = {
                name: name1,
                age: age1,
                course: course1
            }
            StudentList.push(newStudent)
            console.log("Student added Successfully");
            break;
        case 2:
            console.log("Students : ", StudentList);
            break;
        case 3:
            let searchName = String(prompt("Enter Student name : "));
            let found = false;
            for (let i = 0; i < StudentList.length; i++) {
                if (StudentList[i].name === searchName) {
                    console.log(StudentList[i]);
                    found = true;
                    break;
                }
            }
            if (found == false) {
                console.log("Student Not Found");

            }

            break;
        case 4:
            let delName = String(prompt("Enter name u want to delete : "))
            let found1 = false;
            for (let i = 0; i < StudentList.length; i++) {
                if (StudentList[i].name === delName) {
                   StudentList.splice(i, 1); 
                    found1 = true;
                    console.log("Student Successfully deleted")
                    break;
                }
            }
            if (found1 == false) {
                console.log("Student Not Found");

            }
            break;
        case 5:
            let UpdateName = String(prompt("Enter name u want to delete : "))
            let found3 = false;
            for (let i = 0; i < StudentList.length; i++) {
                if (StudentList[i].name === UpdateName) {
                    let choice2 = Number(prompt("wat do you want to Update (1. Name , 2. age , 3.Course : "));
                    if(choice2 === 1){
                        newName = String(prompt("Enter new name : "))
                        StudentList[i].name = newName;
                    }else if(choice2 === 2){
                        newAge = Number(prompt("Enter new age :"));
                        StudentList[i].age = newAge;
                    }else if(choice2 === 3){
                        newCourse = String(prompt("Enter new course : "));
                        StudentList[i].course = newCourse;
                    }else{
                        console.log("invalid choice");
                        
                    }
                    found3 = true;
                    console.log("Student Successfully Updated : ", StudentList[i])
                    break;
                }
            }
            if (found3 == false) {
                console.log("Student Not Found");

            }
            break;
        case 6:
            console.log("Exiting...");
            break;
    }
}

