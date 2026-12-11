import { newStudent, Student } from "@/lib/types";

const baseURL = "https://brandonlstudentapi-fadugka4b4c5b8ch.westus3-01.azurewebsites.net/api/students";


export const getStudent = async (): Promise<Student[]> => {
    const res = await fetch(baseURL);

    if (!res.ok) {
        throw new Error("Failed to get students");
    }


    const data: Student[] = await res.json();
    return data;
} 


export const addStudent = async (newStudent: newStudent): Promise<Student> => {
    //When sending a POST we need a second arguement.
    //An object with 3 things

    const res = await fetch(baseURL + "/add", {
        //1. method, what we want to do
        method: "POST",
        //2. headers: notes about the request
        headers: {
            "Content-Type": "application/json"
        },

        //3. body: the data we are sending
        // It has to be text so we JSON.stringify
        body: JSON.stringify(newStudent)
    });


    if(!res.ok){
        throw new Error("Student didn't get added");
    }

    const data: Student = await res.json();
    return data;    
}