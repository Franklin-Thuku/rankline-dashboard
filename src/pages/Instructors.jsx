import { useEffect, useState } from "react"
import { supabase } from "../services/supabase"

function Instructors() {

    const [instructors, setInstructors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("All")
    const [showAddForm, setShowAddForm] = useState(false);
    const [saving, setSaving] = useState(false);
    const [ editingInstructorId, setEditingInstructorId]= useState(null);
    const [newInstructor, setNewInstructor] = useState ({
    first_name: "",
    last_name: "",
    phone_number: "",
    email: "",
    years_experience: "",
    employment_status: "active" 
})  
    const totalInstructors = instructors.length;

    const activeInstructors = instructors.filter(
        (instructor) => instructor.employment_status === "active").length;


    const instructorsOnLeave = instructors.filter(
        (instructor) => instructor.employment_status === "on_leave").length;




    useEffect(() => {
    fetchInstructors();

} , []);



    async function fetchInstructors() {
    try{
    const { data, error} = await supabase
        .from("instructors")
        .select("*");

     console.log("Instructors data:", data);
     console.log("Fetch error:", error);



    if (error) {
        console.error("Error fetching instructors:", error);
    } else {
        setInstructors(data);
        }
    } finally {

        setLoading(false);
    }
}   



    function handleInputChange(e) {
        const {name, value} = e.target;

        setNewInstructor((prev) => ({
            ...prev,
            [name]: value
        }));
    }



    async function handleAddInstructor() {
        if (!newInstructor.first_name || !newInstructor.last_name) {
            alert("Please fill in all fields")
            return;
        }

        setSaving(true);


        try {
            const instructorData = {
                ...newInstructor
            };


            let error;


            if(editingInstructorId) {
                const result = await supabase
                .from("instructors")
                .update(instructorData)
                .eq("instructor_id", editingInstructorId)


                error = result.error;
            }

            const result = await supabase
                .from("instructors")
                .insert([instructorData])

            error = result.error;


            if (error){
                console.error("Error adding instructor: ", error)
                alert("Failed to add instructor: "+ error.message);
            } else{
                alert(editingInstructorId
                        ? "Instructor updated successfully"
                        : "Instructor added successfully"
                )

                setEditingInstructorId(null);

                setNewInstructor({
                    first_name: "",
                    last_name: "",
                    phone_number: "",
                    email: "",
                    years_experience: "",
                    employment_status: "active" 
                });

                setShowAddForm(false);
                await fetchInstructors();
            }
        }

        finally {
                setSaving(false);
            }
        
    }


    function handleEditInstructor(instructor) {
        setEditingInstructorId(instructor.instructor_id)
        setNewInstructor({
            ...instructor
        });
        setShowAddForm(true);
    }


    const filteredInstructors = instructors.filter((instructor) => {
        const search = searchTerm.toLowerCase();


        const matchesSearch = 
            instructor.instructor_id?.toLowerCase().includes(search) ||
            instructor.first_name?.toLowerCase().includes(search) ||
            instructor.last_name?.toLowerCase().includes(search) ||
            instructor.phone_number?.toLowerCase().includes(search) ||
            instructor.email?.toLowerCase().includes(search) 


            const matchesStatus =
                selectedStatus === "All" ||
                instructor.employment_status === selectedStatus
            return matchesSearch && matchesStatus;
    });


    return(
        <div className="min-h-screen bg-gray-100 p-8">
             <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Instructors
                    </h1>
                    <p className="mt-2 text-gray-500">
                        Manage Instructors
                    </p>
                </div>
                <button
                    onClick={() => setShowAddForm(true)}
                    className="bg-blue-600 text-white p-5 py-3 rounded-lg hover:bg-blue-700 flex items-center gap-2"
                >
                    + Add Instructor
                </button>
            </div>

            {showAddForm && (
                 <div className="bg-gray-50 border rounded-xl p-6 mb-6">
                    <h3 className="text-lg font-bold mb-5">
                        Add New Instructor
                    </h3>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <input
                            type="text"
                            name="first_name"
                            placeholder="First Name"
                            value={newInstructor.first_name}
                            onChange={handleInputChange}
                            className="border rounded-lg p-3"
                        />


                        <input
                            type="text"
                            name="last_name"
                            placeholder="Last Name"
                            value={newInstructor.last_name}
                            onChange={handleInputChange}
                            className="border rounded-lg p-3"
                        />



                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={newInstructor.email}
                            onChange={handleInputChange}
                            className="border rounded-lg p-3"
                        />


                         <input
                            type="text"
                            name="phone_number"
                            placeholder="Phone Number"
                            value={newInstructor.phone_number}
                            onChange={handleInputChange}
                            className="border rounded-lg p-3"
                        />


                          <input
                            type="text"
                            name="years_experience"
                            placeholder="Years of Experience"
                            value={newInstructor.years_experience}
                            onChange={handleInputChange}
                            className="border rounded-lg p-3"
                        />

                    </div>

                    <div className="flex gap-3 mt-6">
                        <button
                            onClick={() => setShowAddForm(false)}
                            className="bg-gray-200 px-5 py-2 rounded-lg"    
                        >
                            Cancel
                        </button>


                          <button
                            onClick={handleAddInstructor}
                            disabled = {saving}
                            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"    
                        >
                            {saving ? "Adding...": "Add Instructor"}
                        </button>
                    </div>
                 </div>
            )}


            {/*Sumary cards*/}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-3xl font-bold mt-2">{totalInstructors}</h2>
                    <p className="text-gray-500">Total instructors</p>
                </div>


                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-3xl font-bold mt-2">{activeInstructors}</h2>
                    <p className="text-gray-500">Active instructors</p>
                </div>


                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-3xl font-bold mt-2">{instructorsOnLeave}</h2>
                    <p className="text-gray-500">On Leave</p>
                </div>
            </div>




            {/*Search bar*/}
            <div className="flex gap-4 mb-6">
                <input
                    type="text"
                    placeholder="Search Instructor..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="border rounded-lg px-4 py-2 w-full"
                />

                <select 
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="border rounded-lg px-4 py-2"
                >
                    <option value="All">All</option>
                    <option value="active">Active</option>
                    <option value="on_leave">On Leave</option>
                </select>
            </div>


            {/*Instructor table*/}
            <div className="overflow-x-auto bg-white rounded-xl">
                <table className="w-full text-left">
                    <thead className="border-b text-gray-500">
                        <th className="p-3">First Name</th>
                        <th className="p-3">Last Name</th>
                        <th className="p-3">Phone Number</th>
                        <th className="p-3">Years of Experience</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Actions</th>
                    </thead>

                    <tbody className="border-b">
                       {filteredInstructors.map((instructor) =>(
                            <tr key={instructor.instructor_id} className="border-b">
                            <td className="p-3">{instructor.first_name}</td>
                            <td className="p-3">{instructor.last_name}</td>
                            <td className="p-3">{instructor.phone_number}</td>
                            <td className="p-3">{instructor.years_experience}</td>
                            <td className="p-3">
                            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
                                instructor.employment_status === "active"
                                    ? "bg-green-50 text-green-600"
                                    : "bg-blue-50 text-blue-600"
                            }`}>
                                <span className={`h-2 w-2 rounded-full ${
                                    instructor.employment_status === "active"
                                        ? "bg-green-600"
                                        : "bg-blue-600"
                                }`}></span>

                                {instructor.employment_status === "active"
                                    ? "Active"
                                    : "On Leave"}
                            </span>
                            </td>
                            <td className="p-3">
                                    <button
                                        onClick={() => handleEditInstructor(instructor)}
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


        

       
    

    )
}

export default Instructors