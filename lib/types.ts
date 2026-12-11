//The student interface is one to one with our student model
//Even though c# Write GraduationYear ASPNET sends camel case so graduationyear works
export interface Student {
    id: number;
    name: string;
    major: string;
    graduationYear: number;
}

// no ID because our db will create one
export interface newStudent {
    name: string;
    major: string;
    graduationYear: number;
}