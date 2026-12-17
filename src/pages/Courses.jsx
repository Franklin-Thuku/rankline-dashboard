function Courses() {
    return(
        <div className="min-h-screen bg-gray-100 p-8">
             <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Courses
                    </h1>
                    <p className="mt-2 text-gray-500">
                        Manage driving courses and course details
                    </p>
                </div>
                <button className="bg-blue-600 text-white p-5 py-3 rounded-lg hover:bg-blue-700 flex items-center gap-2 ">
                    + Add course
                </button>
            </div>


            {/*Sumary cards*/}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-3xl font-bold mt-2">2</h2>
                    <p className="text-gray-500">Total Courses</p>
                </div>


                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-3xl font-bold mt-2">2</h2>
                    <p className="text-gray-500">Active courses</p>
                </div>


                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-3xl font-bold mt-2">0</h2>
                    <p className="text-gray-500">Inactive Courses</p>
                </div>
            </div>




            {/*Search bar*/}
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex gap-4 mb-6">
                    <input
                        tye="text"
                        placeholder="Search Courses..."
                        className="border rounded-lg px-4 py-2 w-full"
                    />

                    <select className="border rounded-lg px-4 py-2">
                        <option>All courses</option>
                        <option>Active</option>
                        <option>Inactive</option>
                    </select>
                </div>


                {/*course table*/}
                <div className="overflow-x-auto bg-white rounded-xl">
                    <table className="w-full text-left">
                        <thead className="border-b text-gray-500">
                            <th className="p-3">Course Code</th>
                            <th className="p-3">Course Name</th>
                            <th className="p-3">Category</th>
                            <th className="p-3">Status</th>
                        </thead>

                        <tbody className="border-b">
                            <tr>
                                <td className="p-3">CRS-B-MANUAL</td>
                                <td className="p-3">Class B Manual</td>
                                <td className="p-3">Class B</td>
                                
                                <td className="p-3">
                                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium bg-green-50 text-green-600">
                                        <span className="h-2 w-2 rounded-full bg-green-600"></span>
                                        Active
                                    </span>
                                </td>
                            </tr>


                            <tr>
                                <td className="p-3">CRS-B-AUT</td>
                                <td className="p-3">Class B Automatic</td>
                                <td className="p-3">Class B</td>
                                
                                <td className="p-3">
                                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium bg-green-50 text-green-600">
                                        <span className="h-2 w-2 rounded-full bg-blue-600"></span>
                                        Inactive
                                    </span>
                                </td>
                            </tr>
                        </tbody>

                    </table>
                </div>

            </div>



        </div>


        

       
    

    )
}

export default Courses