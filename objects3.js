const course = {
    coursename:"js in hindi",
    price : "999",
    courseinstructor : "hitesh"
}
console.log(course.courseinstructor)

const {courseinstructor}=course
// now we can write courseinstructor in place of course.courseinstructor
console.log(courseinstructor)//hitesh

const{courseinstructor:instructor}=course
// now we can write instructor in place of course.courseinstructor
console.log(instructor)

