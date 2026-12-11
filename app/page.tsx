"use client"
import { getStudent } from "@/dataservices/dataservices";
import { Student } from "@/lib/types";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {

  //We have a variable and a setter function to alter that variable
  //<Student[]> tells TS what will go in eventually aka our list of students
 const [students, setStudents] = useState<Student[]>([]);

//Message for the user either loading, error, or nothing
 const [message, setMessage] = useState<string>("Loading students");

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






  return (
   <main className="mx-auto w-full max-w-2xl p-8">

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
