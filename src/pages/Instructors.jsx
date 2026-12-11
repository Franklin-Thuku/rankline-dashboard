function Instructors() {
    return(
        <div className="min-h-screen bg-gray-100 p-8">
                <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                    Instructors
                </h1>
                <p className="'mt-2 text-gray-500">
                    Manage all driving instructors at Rankline
                </p>
            </div>


            {/*Sumary cards*/}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-3xl font-bold mt-2">4</h2>
                    <p className="text-gray-500">Total instructors</p>
                </div>


                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-3xl font-bold mt-2">4</h2>
                    <p className="text-gray-500">Active instructors</p>
                </div>


                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-3xl font-bold mt-2">0</h2>
                    <p className="text-gray-500">On Leave</p>
                </div>
            </div>



        </div>


        

       
    

    )
}