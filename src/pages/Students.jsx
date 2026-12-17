function Students() {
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-3xl font-bold mt-2">100</h2>
                    <p className="text-gray-500">Total Students</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-3xl font-bold mt-2">--</h2>
                    <p className="text-gray-500">Active Students</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-3xl font-bold mt-2">--</h2>
                    <p className="text-gray-500">New Enrolments</p>
                </div>
            </div>


            {/*Student Records*/}
            <div className="bg-white p-6 rounded-xl shadow-sm">

                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-800">
                        Student Records
                    </h2>

                     <button className="bg-blue-600 text-white p-5 py-3 rounded-lg hover:bg-blue-700 flex items-center gap-2 ">
                        + Add Student
                    </button>
                </div>

                
            


                    {/*Action*/}
                    <div className="flex gap-4 mb-6">
                        <input
                            type="text"
                            placeholder="Search Students..."
                            className="border rounded-lg px-4 py-2 w-full"
                        />

                        <select className="border rounded-lg px-4 py-2">
                            <option>All courses</option>
                            <option>Class B automatic</option>
                            <option>Class B Manual</option>
                            <option>Class A2</option>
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
                                    <th className="p-3">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr className="border-b">
                                    <td className="p-3">STU001</td>
                                    <td className="p-3">John</td>
                                    <td className="p-3">Kamau</td>
                                    <td className="p-3">Class B automatic</td>
                                    <td className="p-3">View | Edit</td>
                                </tr>
                            </tbody>
                        </table>

                    </div>
                </div>    
        </div>
    )
}

export default Students