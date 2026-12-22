import { useEffect, useState } from "react"
import { supabase } from "../services/supabase"





function Students() {

    
const [students, setStudents] = useState([]);
const [showAddForm, setShowAddForm] = useState(false);
const [saving, setSaving] = useState(false);
const [editingStudentId, setEditingStudentId] = useState(null);
const [deletingStudentId, setDeletingStudentId] = useState(null);


{/*original state */}
const [newStudent, setNewStudent] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    course: "",
    transmission: "",
    student_status: "Enquiry",
    payment_status: "Unpaid",
    course_fee_kes: 0,
    amount_paid_kes: 0,
    balance_kes: 0,
    preferred_lesson_day: "",
    preferred_lesson_time: "",
    branch_code: "",
    notes: "",
    course_id: ""
});


{/*runs fetchStudents once*/}
useEffect(() => {
    fetchStudents();

} , []);




 const [loading, setLoading] = useState(true);


async function fetchStudents() {   //retrieve records from supabase and store in React state
    try{
    const { data, error} = await supabase
        .from("students")
        .select("*");

     console.log("Students data:", data);
     console.log("Fetch error:", error);



    if (error) {
        console.error("Error fetching students:", error);
    } else {
        setStudents(data);
        }
    } finally {

        setLoading(false);
    }
}




function handleInputChange(e) {
    const { name, value } = e.target;

    setNewStudent((prev) => ({
        ...prev,
        [name]: value
    }));
}



async function handleAddStudent() {

    if (!newStudent.first_name || !newStudent.last_name || !newStudent.course) {
        alert("Please fill in all fields.");
        return;
    }

    setSaving(true);

    try {
        const studentData = {
            ...newStudent,
            transmission: newStudent.course.includes("Manual")
                ? "Manual"
                : newStudent.course.includes("Automatic")
                    ? "Automatic"
                    : null
        };

       let error;

       if (editingStudentId) {
        const result = await supabase
            .from("students")
            .update(studentData)
            .eq("student_id", editingStudentId);


        error = result.error
       } else {
            const result = await supabase
                .from("students")
                .insert([studentData]);

            error = result.error;
       }

        if (error) {
            console.error("Error adding student:", error);
            alert("Failed to add student: " + error.message);
        } else {
            alert(editingStudentId
                ? "Student updated successfully!"
                : "Student added successfully"
            )

            setEditingStudentId(null);

            setNewStudent({
                first_name: "",
                last_name: "",
                email: "",
                phone_number: "",
                course: "",
                transmission: "",
                student_status: "Enquiry",
                payment_status: "Unpaid",
                course_fee_kes: 0,
                amount_paid_kes: 0,
                balance_kes: 0,
                preferred_lesson_day: "",
                preferred_lesson_time: "",
                branch_code: "",
                notes: "",
                course_id: ""
            });

            setShowAddForm(false);
            await fetchStudents();
        }

    } finally {
        setSaving(false);
    }
}



    function handleCourseChange(e) {
        const courseId = e.target.value;
        const courseName = e.target.options[e.target.selectedIndex].text;

        setNewStudent((prev) => ({
            ...prev,
            course: courseName,
            course_id: courseId
        }));
    }


    const [searchTerm, setSearchTerm] = useState("");       //stores what the user types
    const [selectedCourse, setSelectedCourse] = useState("All");   //stores the selected course filter




    // Total students
    const totalStudents = students.length;
   

    // Active students
    const activeStudents = students.filter(
        (student) => student.student_status === "Active"
    ).length;


    // New enrolments this month
    const currentDate = new Date();

    const currentMonth = `${currentDate.getFullYear()}-${String(
        currentDate.getMonth() + 1
    ).padStart(2, "0")}`;

    const newEnrolments = students.filter(
        (student) => student.registration_date?.startsWith(currentMonth)
    ).length;



    {/*filtering logic*/}
    const filteredStudents = students.filter((student) => {     //filter checks every student
    const search = searchTerm.toLowerCase();


        const matchesSearch =     // checks whether the search term appears in any of the five fields
            student.student_id?.toLowerCase().includes(search) ||
            student.first_name?.toLowerCase().includes(search) ||
            student.last_name?.toLowerCase().includes(search) ||
            student.phone_number?.toLowerCase().includes(search) ||
            student.email?.toLowerCase().includes(search);


        const matchesCourse =      //checks whether the student belongs to the selected course
            selectedCourse === "All" ||
            student.course === selectedCourse;

        return matchesSearch && matchesCourse;
    });



   


    {/*Edit an existing student's info by loading their current details into the form*/}
    function handleEditStudent(student) {
        setEditingStudentId(student.student_id);
        setNewStudent({
            ...student
        });
        setShowAddForm(true);
    }



   
    return(
        <div className="min-h-screen bg-gray-100 p-8">

            {/*Page heading*/}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                    Students
                </h1>
                <p className="mt-2 text-gray-500">
                    Manage student records and enrolments.
                </p>
            </div>


            {/*Summary cards*/}
            
            {loading ? (
                <p>Loading student statistics...</p>
            ):(
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h2 className="text-3xl font-bold mt-2">{totalStudents}</h2>
                        <p className="text-gray-500">Total Students</p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h2 className="text-3xl font-bold mt-2">{activeStudents}</h2>
                        <p className="text-gray-500">Active Students</p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h2 className="text-3xl font-bold mt-2">{newEnrolments}</h2>
                        <p className="text-gray-500">New Enrolments</p>
                    </div>
                </div>
            )}


            {/*Student Records*/}
            <div className="bg-white p-6 rounded-xl shadow-sm">

                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-800">
                        Student Records
                    </h2>

                    <button
                        onClick={() => setShowAddForm(true)}
                        className="bg-blue-600 text-white p-5 py-3 rounded-lg hover:bg-blue-700 flex items-center gap-2"
                    >
                        + Add Student
                    </button>
                </div>

                {showAddForm && (
                <div className="bg-gray-50 border rounded-xl p-6 mb-6">

        <h3 className="text-lg font-bold mb-5">
            Add New Student
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <input
                type="text"
                name="first_name"
                placeholder="First Name"
                value={newStudent.first_name}
                onChange={handleInputChange}
                className="border rounded-lg p-3"
            />

            <input
                type="text"
                name="last_name"
                placeholder="Last Name"
                value={newStudent.last_name}
                onChange={handleInputChange}
                className="border rounded-lg p-3"
            />

            <input
                type="email"
                name="email"
                placeholder="Email"
                value={newStudent.email}
                onChange={handleInputChange}
                className="border rounded-lg p-3"
            />

            <input
                type="text"
                name="phone_number"
                placeholder="Phone Number"
                value={newStudent.phone_number}
                onChange={handleInputChange}
                className="border rounded-lg p-3"
            />

            <select
                value={newStudent.course_id}
                onChange={handleCourseChange}
                className="border rounded-lg px-4 py-2"
            >
                <option value="All">Select Course</option>
                <option value="CRS-B-MAN">Class B - Manual</option>
                <option value="CRS-B-AUT">Class B - Automatic</option>
                <option value="CRS-A2-MC">Class A2 - Motorcycle</option>
                <option value="CRS-A1-MC">Class A1 - Motorcycle</option>
                <option value="CRS-C1-LT">Class C1 - Light Truck</option>
                <option value="CRS-D1-PSV">Class D1 - PSV</option>
                <option value="CRS-B-REF">Class B - Refresher</option>
                <option value="CRS-B-INT">Class B - Intensive</option>
            </select>

        </div>

        <div className="flex gap-3 mt-6">

            <button
                onClick={() => setShowAddForm(false)}
                className="bg-gray-200 px-5 py-2 rounded-lg"
            >
                Cancel
            </button>

            <button
                onClick={handleAddStudent}
                disabled={saving}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                    {saving ? "Adding...": "Add Student"}
                </button>
        </div>

    </div>
)}

                
            


                    {/*Action*/}
                    <div className="flex gap-4 mb-6">
                        <input
                            type="text"
                            placeholder="Search Students..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="border rounded-lg px-4 py-2 w-full"
                        />

                        <select
                            value={selectedCourse}
                            onChange={(e) => setSelectedCourse(e.target.value)}
                            className="border rounded-lg px-4 py-2"
                        >
                            <option value="All">All Courses</option>
                            <option value="Class B - Manual">Class B - Manual</option>
                            <option value="Class B - Automatic">Class B - Automatic</option>
                            <option value="Class A2 - Motorcycle">Class A2 - Motorcycle</option>
                            <option value="Class A1 - Motorcycle">Class A1 - Motorcycle</option>
                            <option value="Class C1 - Light Truck">Class C1 - Light Truck</option>
                            <option value="Class D1 - PSV">Class D1 - PSV</option>
                            <option value="Class B - Refresher">Class B - Refresher</option>
                            <option value="Class B - Intensive">Class B - Intensive</option>
                        </select>

                    </div>

                    {/*Student Table*/}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">

                            <thead>
                                <tr className="border-b text-gray-500">
                                    <th className="p-3">Student ID</th>
                                    <th className="p-3">First Name</th>
                                    <th className="p-3">Last Name</th>
                                    <th className="p-3">Course</th>
                                    <th className="p-3">Phone Number</th>
                                    <th className="p-3">Email</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Actions</th>
                                </tr>
                            </thead>

                           <tbody>
                            {filteredStudents.map((student) => (
                                <tr key={student.student_id} className="border-b">
                                    <td className="p-3">{student.student_id}</td>
                                    <td className="p-3">{student.first_name}</td>
                                    <td className="p-3">{student.last_name}</td>
                                    <td className="p-3">{student.course}</td>
                                    <td className="p-3">{student.phone_number}</td>
                                    <td className="p-3">{student.email}</td>
                                    <td className="p-3">{student.student_status}</td>
                                    <td className="p-3">
                                        <button
                                            onClick={() => handleEditStudent(student)}
                                            className="text-blue-600 hover:text-blue-800"
                                        >
                                            Edit
                                        </button>
                                    </td>
                                </tr>
                            ))}
                           </tbody>
                        </table>

                    </div>
                </div>    
        </div>
    )
}

export default Students