import {Plus, Search, Pencil, Trash2} from "lucide-react"


function Vehicles() {
    return(
        <div className="min-h-screen bg-gray-100 p-8">

            {/*Page header*/}
            <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Vehicles
                        </h1>
                        <p className="text-gray-500">
                            Manage driving school vehicles
                    </p>
                </div>
    
                <button className="bg-blue-600 text-white p-5 py-3 rounded-lg hover:bg-blue-700 flex items-center gap-2 ">
                    + Add Vehicle
                </button>
            </div>


            {/*Vehicle summary bar*/}
            <div className="bg-white rounded-xl shadow-sm border p-6 mb-6 flex items-center gap-12">
                <div>
                    <div className="flex items-center gap-3">
                        <h2 className="text-3xl font-bold text-gray-800">1</h2>
                        <p className="text-gray-500">Total vehicles</p>
                    </div>
                </div>

                <div>
                    <div className="flex items-center gap-3">
                        <h2 className="text-3xl font-bold text-green-800">1</h2>
                        <p className="text-gray-500">Available</p>
                    </div>
                </div>

                <div>
                    <div className="flex items-center gap-3">
                        <h2 className="text-3xl font-bold text-purple-800">0</h2>
                        <p className="text-gray-500">In service</p>
                    </div>
                </div>


                <div className="flex-1">
                    <div className="flex h-3 rounded-full overflow-hidden bg-gray-100">
                            <div className="bg-green-500 w-full"></div>
                    </div>

                    <p className="text-sm text-gray-500 mt-2">
                        0 vehicles added this month
                    </p>
                </div>


            </div>


            {/*Vehicle inventory and Vehicle Details*/}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/*Vehicle Inventory*/}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border p-5">
                    {/*Search */}
                    <div className="relative mb-4">

                        <Search
                            size={20}
                            className="absolute left-4 top-3 text-gray-400"
                        />

                        <input
                            type="text"
                            placeholder="Search by  plate or model"
                            className="w-full border border-gray-300 rounded-lg py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                    </div>


                    {/*Vehicle Filters */}
                    <div className="flex gap-3 mb-5">
                        <button className="bg-green-950 text-white px-5 py-2 rounded-full ">
                            All 1
                        </button>

                        <button className="border border-gray-300 px-5 py-2 rounded-full text-gray-700">
                            Available 1
                        </button>

                         <button className="border border-gray-300 px-5 py-2 rounded-full text-gray-700">
                            In service 0
                        </button>
                    </div>


                    {/*Vehicle List */}
                    <div className="flex items-center justify-between gap-4">
                
                        <div className="w-36 h-20 rounded-lg overflow-hidden">
                            <img
                                src="/images/sunny-holder.jpg"
                                alt="Nissan Sunny"
                                className="w-full h-full object-over"
                            />
                        </div>

                        <div className="flex-1">
                            <h3 className="font-bold text-lg text-gray-800">
                                Nissan Sunny
                            </h3>

                            <p className="text-sm text-gray-400">
                                KAV 979G · Manual
                            </p>
                        </div>

                        {/*Vehicle Status */}
                        <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
                                Available
                        </span>
                    </div>

                    <p className="text-sm text-gray-500 mt-4">
                        Showing 1 of 1 vehicles
                    </p>
                    




                </div>


                {/*Vehicle Details Panel */}
                        <div className="bg-white rounded-xl shadow-sm border overflow-hidden flex flex-col">
                           <div className="h-48 overflow-hidden">
                                <img
                                    src="/images/sunny-holder.jpg"
                                    alt="Nissan Sunny"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/*Vehicle Details */}
                            <div className="p-5 flex-1">

                                <div className="flex justify-between items-center mb-1">
                                    <h2 className="text-xl font-bond text-gray-800">
                                        Nissan Sunny
                                    </h2>

                                    <span className="border-2 border-gray-800 rounded px-3 py-1 font-bold text-sm">
                                        KAV 979G
                                    </span>
                                </div>


                                <p className="text-green-600 text-sm font-medium mb-5">
                                    Available
                                </p>


                                {/*Vehicle Information*/}
                                <div className="grid grid-cols-2 gap-5 mb-6">

                                    <div>
                                        <p className="tetx-sm tetx-gray-500">Transmission</p>
                                        <p className="font-semibold text-gray-800">Manual</p>
                                    </div>


                                    <div>
                                        <p className="tetx-sm tetx-gray-500">Class</p>
                                        <p className="font-semibold text-gray-800">B Manual</p>
                                    </div>


                                    <div>
                                        <p className="tetx-sm tetx-gray-500">Insurance Expiry</p>
                                        <p className="font-semibold text-gray-800">Not provided</p>
                                    </div>


                                    <div>
                                        <p className="tetx-sm tetx-gray-500">Next Service</p>
                                        <p className="font-semibold text-gray-800">Not provided</p>
                                    </div>


                                    <div>
                                        <p className="tetx-sm tetx-gray-500">Today's Lessons</p>
                                        <p className="font-semibold text-gray-800">1</p>
                                    </div>

                                </div>

                            </div>
                        </div>


                        {/*Vehicle Actions*/}
                        <div className="p-5 flex gap-3">

                            <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
                                <Pencil size={16}/>
                                Edit Vehicle
                            </button>

                             <button className="flex-1 bg-red-50 text-red-600 px-5 py-3 rounded-lg hover:bg-red-100 flex items-center justify-center gap-2">
                                <Trash2 size={16}/>
                                Edit Vehicle
                            </button>

                        </div>


            </div>
        </div>

    );
}
export default Vehicles;