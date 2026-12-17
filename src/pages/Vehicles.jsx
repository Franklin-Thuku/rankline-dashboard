import {CarFront, Plus, Search, Pencil, Trash2} from "lucide-react"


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
        </div>

    )
}
export default Vehicles