// task 1

const filterEvenNumbers = (numbers: number[]): number[] => {
    return numbers.filter((number) => number % 2 == 0)
 }
 console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]))
 
 // task 2
 function reverseString(str: string): string {
     return str.split("").reverse().join("");
   }
 
   console.log(reverseString("typescript"));
 
 // TASK 3
 function checkType(input: string | number) {
     if(typeof input === "string" ) {
         console.log("String");
     }else {
         console.log("Number");
 
     }
 }
 
 checkType(42);
 checkType("Hello");
 
 // Task 4
 function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
     return obj[key];
   }
 
   const user = {
     id: 1,
     name: "John Doe",
     age: 21,
   };
 
   console.log(getProperty(user, "name"));
 
 // task 5
 
 interface Book {
     title: string;
     author: string;
     publishedYear: number;
   }
 
   function toggleReadStatus(book: Book): Book & { isRead: boolean } {
     return {
       ...book,
       isRead: true,
     };
   }
 
   const myBook = {
     title: "TypeScript Guide",
     author: "Jane Doe",
     publishedYear: 2024,
   };
 
   console.log(toggleReadStatus(myBook));
 
 // Task 6
 
 class Person {
     name: string;
     age: number;
   
     constructor(name: string, age: number) {
       this.name = name;
       this.age = age;
     }
   }
   
   class Student extends Person {
     grade: string;
   
     constructor(name: string, age: number, grade: string) {
       super(name, age);
       this.grade = grade;
     }
   
     getDetails(): string {
       return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
     }
   }
   
 
   const student = new Student("Alice", 20, "A");
   
   console.log(student.getDetails());
   
 
 // Task 7
 function getIntersection(arr1: number[], arr2: number[]): number[] {
     const set2 = new Set(arr2);
   
     return arr1.filter(num => set2.has(num));
   }
 
   console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));
 