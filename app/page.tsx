"use client"
import { addStudent, getStudent } from "@/dataservices/dataservices";
import { newStudent, Student } from "@/lib/types";
import Image from "next/image";
import {  SubmitEvent, useEffect, useState } from "react";

export default function Home() {

  //We have a variable and a setter function to alter that variable
  //<Student[]> tells TS what will go in eventually aka our list of students
 const [students, setStudents] = useState<Student[]>([]);

//Message for the user either loading, error, or nothing
 const [message, setMessage] = useState<string>("Loading students");

 const [name, setName] = useState<string>("");

 const [major, setMajor] = useState<string>("");

 const [yearGratuated, setYearGraduated] = useState<string>("");

const loadStudents = async (): Promise<void> => {
         try {
          //We're askingg our Services for our Student list
          //then we will save it to our state
          const data = await getStudent();
          setStudents(data);
          setMessage("");
         } catch (error) {
          setMessage("Couldn't load the students check the console.")
         }
}



 useEffect(() => {
   loadStudents();
 }, [])


const handleSubmit = async (event: SubmitEvent<HTMLFormElement>):Promise<void> => {
        event.preventDefault();

       const student: newStudent = {
        name: name,
        major: major,
        graduationYear: Number(yearGratuated)
       }


       try {

        //ask the dataservices to POST it. we get back a saved student, with its Id
        const savedStudent = await addStudent(student);
        console.log(savedStudent);
        //Get the list again, so the new student appears
        await loadStudents();
       } catch (error) {
        console.error("Couldn't get the student");
        setMessage("Couldn't save student.")
       }
}



  return (
   <main className="mx-auto w-full max-w-2xl p-8">


      <h1 className="text-2xl font-bold">Students</h1>







      {/* */}

      <form onSubmit={handleSubmit} className="mb-4 flex flex-wrap gap-2">
         <input 
            type="text"
            placeholder="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            className="rounded border border-gray-300 px-3 py-2"
         />
         <input 
            type="text"
            placeholder="major"
            value={major}
            onChange={(event) => setMajor(event.target.value)}
            required
            className="rounded border border-gray-300 px-3 py-2"
         />
         <input 
            type="text"
            placeholder="graduation year"
            value={yearGratuated}
            onChange={(event) => setYearGraduated(event.target.value)}
            required
            className="rounded border border-gray-300 px-3 py-2"
         />

         <button type="submit" className="rounded bg-blue-600 px-3 py-2 text-white">
          Save student
         </button>
      </form>





     {/*show ONLY when there is a message */}
      {message !== "" && <p>{message}</p>}

     <p>Students in Database: {students.length}</p>

    {/*One <li> for each student. The Id from the database makes a good key */}
    <ul>
      {
        students.map((student) => (
         <li key={student.id} className="flex justify-between border-t border-gray-200 p-y">
          <strong>{student.name}</strong>
          <span>{student.major}, class of {student.graduationYear}</span>
         </li> 
        ))
      }
    </ul>
   </main>
  
  );
}
