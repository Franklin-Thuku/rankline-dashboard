import { useEffect, useState} from "react";
import { supabase} from "../services/supabase"

import {Plus, Search, Pencil, Trash2} from "lucide-react"



function Vehicles() {
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(true);
    const [vehicles, setVehicles] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedFilter, setSelectedFilter] = useState("All");
    const [selectedVehicle, setSelectedVehicle] = useState(null);
    const [vehicleImage, setVehicleImage] = useState(null);
    const totalVehicles  = vehicles.length;
    const [showAddForm, setShowAddForm] = useState(false);
    const availableVehicles = vehicles.filter((vehicle) =>
        vehicle.vehicle_status?.toLowerCase() === "available").length;

    const [imagePreview, setImagePreview] = useState(null);
    const inServiceVehicles = vehicles.filter((vehicle) => 
        vehicle.vehicle_status?.toLowerCase() === "in service").length
    const [editingVehicleId, setEditingVehicleId] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const [newVehicle, setNewVehicle] = useState({
        registration_number: "",
        make: "",
        model:	"",
        vehicle_type: "car",
        transmission: "manual",
        year_of_manufacture: "",
        current_mileage: 0,
        fuel_type: "",
        vehicle_status: "available",
        insurance_expiry: "",
        color: ""

    })


    async function fetchVehicles() {
        try{

            const {data, error} = await supabase
                .from("vehicles")
                .select("*");


            if(error) {
                throw error;
            }


            console.log("Vehicles data:", data);
            setVehicles(data);

            if (data.length > 0){
                setSelectedVehicle(data.length > 0 ? data[0] : null);
            }
        } catch (error) {
            console.error("Error fetching vehicles: ", error.message);
        } finally {
            setLoading(false);
        }
    }



    useEffect(() => {
        fetchVehicles();
    }, []);


    function handleInputChange(e) {
        const {name, value} = e.target;

        setNewVehicle((prev) => ({
            ...prev,
            [name]: value
        }));
    }


    function handleImageChange(e) {
    const file = e.target.files[0];

    if (file) {
        setVehicleImage(file);
        setImagePreview(URL.createObjectURL(file));
    }
}


    function handleEditVehicle() {

    if (!selectedVehicle) {
        alert("Please select a vehicle first.");
        return;
    }

    setEditingVehicleId(selectedVehicle.vehicle_id);

    setNewVehicle({
        registration_number: selectedVehicle.registration_number || "",
        make: selectedVehicle.make || "",
        model: selectedVehicle.model || "",
        vehicle_type: selectedVehicle.vehicle_type || "car",
        transmission: selectedVehicle.transmission || "manual",
        year_of_manufacture: selectedVehicle.year_of_manufacture || "",
        current_mileage: selectedVehicle.current_mileage || 0,
        fuel_type: selectedVehicle.fuel_type || "",
        vehicle_status: selectedVehicle.vehicle_status || "available",
        insurance_expiry: selectedVehicle.insurance_expiry || "",
        color: selectedVehicle.color || ""
    });

    setImagePreview(selectedVehicle.image_url || null);
    setVehicleImage(null);

    setShowAddForm(true);
}



async function handleSaveVehicle() {

    if (
        !newVehicle.registration_number ||
        !newVehicle.make ||
        !newVehicle.model
    ) {
        alert("Please fill in the required vehicle fields.");
        return;
    }

    // An image is compulsory only when adding a vehicle
    if (!editingVehicleId && !vehicleImage) {
        alert("Please select a vehicle photograph.");
        return;
    }

    setSaving(true);

    try {

        let imageUrl = selectedVehicle?.image_url || null;

        // Upload a new image if one was selected
        if (vehicleImage) {

            const fileExtension = vehicleImage.name.split(".").pop();
            const fileName = `${Date.now()}.${fileExtension}`;

            const { error: uploadError } = await supabase
                .storage
                .from("vehicle-images")
                .upload(fileName, vehicleImage);

            if (uploadError) throw uploadError;

            const { data: imageData } = supabase
                .storage
                .from("vehicle-images")
                .getPublicUrl(fileName);

            imageUrl = imageData.publicUrl;
        }

        const vehicleData = {
            ...newVehicle,

            year_of_manufacture: newVehicle.year_of_manufacture
                ? Number(newVehicle.year_of_manufacture)
                : null,

            current_mileage: Number(newVehicle.current_mileage),

            image_url: imageUrl
        };

        let data;
        let error;

        if (editingVehicleId) {

            // UPDATE existing vehicle
            ({ data, error } = await supabase
                .from("vehicles")
                .update(vehicleData)
                .eq("vehicle_id", editingVehicleId)
                .select()
                .single());

        } else {

            // INSERT new vehicle
            ({ data, error } = await supabase
                .from("vehicles")
                .insert([vehicleData])
                .select()
                .single());

        }

        if (error) throw error;

        // Update frontend
        setVehicles((prev) => {

            if (editingVehicleId) {
                return prev.map((vehicle) =>
                    vehicle.vehicle_id === editingVehicleId
                        ? data
                        : vehicle
                );
            }

            return [...prev, data];

        });

        setSelectedVehicle(data);

        alert(editingVehicleId
            ? "Vehicle updated successfully!"
            : "Vehicle added successfully!"
        );

        // Reset form
        setNewVehicle({
            registration_number: "",
            make: "",
            model: "",
            vehicle_type: "car",
            transmission: "manual",
            year_of_manufacture: "",
            current_mileage: 0,
            fuel_type: "",
            vehicle_status: "available",
            insurance_expiry: "",
            color: ""
        });

        setVehicleImage(null);
        setImagePreview(null);
        setEditingVehicleId(null);
        setShowAddForm(false);

    } catch (error) {

        console.error("Error saving vehicle:", error);
        alert("Failed to save vehicle: " + error.message);

    } finally {

        setSaving(false);

    }
}





    async function handleDeleteVehicle() {

    if (!selectedVehicle) {
        alert("Please select a vehicle first.");
        return;
    }

    const confirmDelete = window.confirm(
        `Are you sure you want to delete ${selectedVehicle.make} ${selectedVehicle.model}?`
    );

    if (!confirmDelete) return;

    setDeleting(true);

    try {

        const { error } = await supabase
            .from("vehicles")
            .delete()
            .eq("vehicle_id", selectedVehicle.vehicle_id);

        if (error) throw error;

        // Remove vehicle from frontend
        const updatedVehicles = vehicles.filter(
            (vehicle) =>
                vehicle.vehicle_id !== selectedVehicle.vehicle_id
        );

        setVehicles(updatedVehicles);

        // Select another vehicle if available
        setSelectedVehicle(
            updatedVehicles.length > 0 ? updatedVehicles[0] : null
        );

        alert("Vehicle deleted successfully!");

    } catch (error) {

        console.error("Error deleting vehicle:", error);
        alert("Failed to delete vehicle: " + error.message);

    } finally {

        setDeleting(false);

    }
}




    const filteredVehicles = vehicles.filter((vehicle) => {
        const matchesSearch = 
            vehicle.registration_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            vehicle.make?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            vehicle.model?.toLowerCase().includes(searchTerm.toLowerCase());


        const status = vehicle.vehicle_status?.toLowerCase();


        const matchesFilter = 
            selectedFilter === "All" ||
            (selectedFilter === "Available" && status === "available") ||
            (selectedFilter === "In service" && status === "in service");

            return matchesSearch && matchesFilter;

    });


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
    
                <button
                    onClick={() => {
                        setEditingVehicleId(null);
                        setNewVehicle({
                            registration_number: "",
                            make: "",
                            model: "",
                            vehicle_type: "car",
                            transmission: "manual",
                            year_of_manufacture: "",
                            current_mileage: 0,
                            fuel_type: "",
                            vehicle_status: "available",
                            insurance_expiry: "",
                            color: ""
                        });
                        setVehicleImage(null);
                        setImagePreview(null);
                        setShowAddForm(true);
                    }}
                                        className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 flex items-center gap-2"
                >
                    <Plus size={18}/>
                    Add Vehicle
                </button>
            </div>



            {/* Add Vehicle Form */}
{showAddForm && (

    <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">

        <div className="flex justify-between items-center mb-6">

            <div>
                <h2 className="text-xl font-bold text-gray-800">
                    {editingVehicleId ? "Edit Vehicle" : "Add New Vehicle"}
                </h2>

                <p className="text-sm text-gray-500">
                    Enter vehicle information below
                </p>
            </div>

            <button
                onClick={() => {
                    setShowAddForm(false);
                    setEditingVehicleId(null);
                    setVehicleImage(null);
                    setImagePreview(null);
                }}
                className="text-gray-500 hover:text-red-500 text-xl"
            >
                ✕
            </button>

        </div>


        {/* Vehicle Image Upload */}
        <div className="mb-6">

            <label className="block text-sm font-semibold text-gray-700 mb-2">
                Vehicle Photograph
            </label>

            <div className="border-2 border-dashed border-gray-300 rounded-xl p-5 text-center">

                {imagePreview ? (

                    <img
                        src={imagePreview}
                        alt="Vehicle preview"
                        className="w-full h-48 object-cover rounded-lg mb-4"
                    />

                ) : (

                    <div className="py-8">
                        <Plus size={35} className="mx-auto text-gray-400 mb-2"/>

                        <p className="text-gray-600 font-medium">
                            Upload vehicle photograph
                        </p>

                        <p className="text-sm text-gray-400">
                            PNG, JPG or JPEG
                        </p>
                    </div>

                )}

                <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImageChange}
                    className="block w-full text-sm text-gray-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-lg file:border-0
                    file:bg-blue-50 file:text-blue-700
                    hover:file:bg-blue-100"
                />

            </div>

        </div>


        {/* Vehicle Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* Registration */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Registration Number
                </label>

                <input
                    type="text"
                    name="registration_number"
                    value={newVehicle.registration_number}
                    onChange={handleInputChange}
                    placeholder="e.g. KAV 979G"
                    required
                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>


            {/* Make */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Make
                </label>

                <input
                    type="text"
                    name="make"
                    value={newVehicle.make}
                    onChange={handleInputChange}
                    placeholder="e.g. Nissan"
                    required
                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>


            {/* Model */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Model
                </label>

                <input
                    type="text"
                    name="model"
                    value={newVehicle.model}
                    onChange={handleInputChange}
                    placeholder="e.g. Sunny"
                    required
                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>


            {/* Vehicle Type */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Vehicle Type
                </label>

                <select
                    name="vehicle_type"
                    value={newVehicle.vehicle_type}
                    onChange={handleInputChange}
                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="car">Car</option>
                    <option value="motorcycle">Motorcycle</option>
                    <option value="truck">Truck</option>
                    <option value="bus">Bus</option>
                </select>
            </div>


            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Vehicle Color
                </label>

                <input
                    type="text"
                    name="color"
                    value={newVehicle.color}  
                    onChange={handleInputChange}
                    placeholder="eg. Silver" 
                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500" 
                />
            </div>


            {/* Transmission */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Transmission
                </label>

                <select
                    name="transmission"
                    value={newVehicle.transmission}
                    onChange={handleInputChange}
                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="manual">Manual</option>
                    <option value="automatic">Automatic</option>
                </select>
            </div>


            {/* Fuel Type */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fuel Type
                </label>

                <select
                    name="fuel_type"
                    value={newVehicle.fuel_type}
                    onChange={handleInputChange}
                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="">Select fuel type</option>
                    <option value="petrol">Petrol</option>
                    <option value="diesel">Diesel</option>
                    <option value="electric">Electric</option>
                    <option value="hybrid">Hybrid</option>
                </select>
            </div>


            {/* Year */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Year of Manufacture
                </label>

                <input
                    type="number"
                    name="year_of_manufacture"
                    value={newVehicle.year_of_manufacture ?? ""}
                    onChange={handleInputChange}
                    placeholder="e.g. 2018"
                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>


            {/* Mileage */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current Mileage (km)
                </label>

                <input
                    type="number"
                    name="current_mileage"
                    value={newVehicle.current_mileage}
                    onChange={handleInputChange}
                    placeholder="e.g. 85000"
                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>


            {/*Insurance Expiry*/}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Insurance Expiry
                </label>

                <input
                    type="date"
                    name="insurance_expiry"
                    value={newVehicle.insurance_expiry}
                    onChange={handleInputChange}
                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>


            {/* Status */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Vehicle Status
                </label>

                <select
                    name="vehicle_status"
                    value={newVehicle.vehicle_status}
                    onChange={handleInputChange}
                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="available">Available</option>
                    <option value="in service">In Service</option>
                </select>
            </div>

        </div>


        {/* Form Actions */}
        <div className="flex justify-end gap-3 mt-8">

            <button
                onClick={() => {
                    setShowAddForm(false);
                    setEditingVehicleId(null);
                    setVehicleImage(null);
                    setImagePreview(null);
                }}
                    
                className="px-5 py-3 border rounded-lg text-gray-600 hover:bg-gray-50"
            >
                Cancel
            </button>
            <button
                type="button"
                onClick={handleSaveVehicle}
                disabled={saving}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
                {saving
                    ? "Saving..."
                    : editingVehicleId
                        ? "Update Vehicle"
                        : "Save Vehicle"
                }
            </button>

        </div>

    </div>

)}

            {/*Vehicle summary bar*/}
            <div className="bg-white rounded-xl shadow-sm border p-6 mb-6 flex items-center gap-12">
                <div>
                    <div className="flex items-center gap-3">
                        <h2 className="text-3xl font-bold text-gray-800">
                              {totalVehicles}
                        </h2>
                        <p className="text-gray-500">Total</p>
                    </div>
                </div>

               <div>
                    <div className="flex items-center gap-3">
                        <h2 className="text-3xl font-bold text-gray-800">
                              {availableVehicles}
                        </h2>
                        <p className="text-gray-500">Available</p>
                    </div>
                </div>


                <div>
                    <div className="flex items-center gap-3">
                        <h2 className="text-3xl font-bold text-gray-800">
                              {inServiceVehicles}
                        </h2>
                        <p className="text-gray-500">In Service</p>
                    </div>
                </div>


                <div className="flex-1">
                    <div className="flex h-3 rounded-full overflow-hidden bg-gray-100">
                            <div
                                className="bg-green-500 h-full"
                                style={{
                                    width: `${totalVehicles > 0
                                        ? (availableVehicles / totalVehicles) * 100
                                        : 0}%`
                                }}
                            ></div>
                    </div>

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
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                    </div>


                    {/*Vehicle Filters */}
                    <div className="flex gap-3 mb-5">

                        <button
                            onClick={() => setSelectedFilter("All")}
                            className={`px-5 py-2 rounded-full ${
                                selectedFilter === "All"
                                    ? "bg-green-950 text-white"
                                    : "border border-gray-300 text-gray-700"
                            }`}
                        >
                            All {totalVehicles}
                        </button>


                        <button
                            onClick={() => setSelectedFilter("Available")}
                            className={`px-5 py-2 rounded-full ${
                                selectedFilter === "Available"
                                    ? "bg-green-950 text-white"
                                    : "border border-gray-300 text-gray-700"
                            }`}
                        >
                            Available {availableVehicles}
                        </button>


                        <button
                            onClick={() => setSelectedFilter("In service")}
                            className={`px-5 py-2 rounded-full ${
                                selectedFilter === "In service"
                                    ? "bg-green-950 text-white"
                                    : "border border-gray-300 text-gray-700"
                            }`}
                        >
                            In service {inServiceVehicles}
                        </button>

                    </div>


                    {/*Vehicle List */}
                 {/* Vehicle List */}

{loading ? (

    <p className="text-gray-500 text-center py-8">
        Loading vehicles...
    </p>

) : filteredVehicles.length === 0 ? (

    <p className="text-gray-500 text-center py-8">
        No vehicles found.
    </p>

) : (

    <div className="space-y-4">

        {filteredVehicles.map((vehicle) => (

            <div
                key={vehicle.vehicle_id}
                onClick={() => setSelectedVehicle(vehicle)}
                className={`flex items-center justify-between gap-4 p-2 rounded-lg cursor-pointer hover:bg-gray-50 ${
                    selectedVehicle?.vehicle_id === vehicle.vehicle_id
                        ? "bg-gray-50 border border-gray-200"
                        : ""
                }`}
            >

                {/* Vehicle Image */}
                <div className="w-36 h-20 rounded-lg overflow-hidden bg-gray-200">

                    {vehicle.image_url ? (

                        <img
                            src={vehicle.image_url}
                            alt={`${vehicle.make} ${vehicle.model}`}
                            className="w-full h-full object-cover"
                        />

                    ) : (

                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                            No image
                        </div>

                    )}

                </div>


                {/* Vehicle Information */}
                <div className="flex-1">

                    <h3 className="font-bold text-lg text-gray-800">
                        {vehicle.make} {vehicle.model}
                    </h3>

                    <p className="text-sm text-gray-400">
                        {vehicle.registration_number} · {vehicle.transmission}
                    </p>

                </div>


                {/* Vehicle Status */}
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                    vehicle.vehicle_status?.toLowerCase() === "available"
                        ? "bg-green-100 text-green-700"
                        : "bg-purple-100 text-purple-700"
                }`}>
                    {vehicle.vehicle_status}
                </span>

            </div>

        ))}

    </div>

)}

<p className="text-sm text-gray-500 mt-4">
    Showing {filteredVehicles.length} of {totalVehicles} vehicles
</p>

                    
                    




                </div>


                {/*Vehicle Details Panel */}
                       {/* Vehicle Details Panel */}
<div className="bg-white rounded-xl shadow-sm border overflow-hidden flex flex-col">

    {selectedVehicle ? (
        <>
            {/* Vehicle Image */}
            <div className="h-48 overflow-hidden">
                <img
                    src={selectedVehicle.image_url || "/images/car-placeholder.png"}
                    alt={`${selectedVehicle.make} ${selectedVehicle.model}`}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Vehicle Details */}
            <div className="p-5 flex-1">

                <div className="flex justify-between items-center mb-1">
                    <h2 className="text-xl font-bold text-gray-800">
                        {selectedVehicle.make} {selectedVehicle.model}
                    </h2>

                    <span className="border-2 border-gray-800 rounded px-3 py-1 font-bold text-sm">
                        {selectedVehicle.registration_number}
                    </span>
                </div>

                <p className="text-green-600 text-sm font-medium mb-5">
                    {selectedVehicle.vehicle_status}
                </p>

                {/* Vehicle Information */}
                <div className="grid grid-cols-2 gap-5 mb-6">

                    <div>
                        <p className="text-sm text-gray-500">Color</p>
                        <p className="font-semibold text-gray-800">
                            {selectedVehicle.color || "Not provided"}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Transmission</p>
                        <p className="font-semibold text-gray-800">
                            {selectedVehicle.transmission || "Not provided"}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Vehicle Type</p>
                        <p className="font-semibold text-gray-800">
                            {selectedVehicle.vehicle_type || "Not provided"}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Insurance Expiry</p>
                        <p className="font-semibold text-gray-800">
                            {selectedVehicle.insurance_expiry
                                ? new Date(selectedVehicle.insurance_expiry).toLocaleDateString()
                                : "Not provided"}
                        </p>
                    </div>

                </div>

            </div>
        </>
    ) : (
        <div className="p-10 text-center text-gray-500">
            Select a vehicle to view its details.
        </div>
    )}

</div>
                        {/*Vehicle Actions*/}
                       {/* Vehicle Actions */}

                        <div className="p-5 flex gap-3">

                            <button
                                onClick={handleEditVehicle}
                                disabled={!selectedVehicle}
                                className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                <Pencil size={16}/>
                                Edit Vehicle
                            </button>

                            <button
                                onClick={handleDeleteVehicle}
                                disabled={!selectedVehicle || deleting}
                                className="flex-1 bg-red-50 text-red-600 px-5 py-3 rounded-lg hover:bg-red-100 flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                <Trash2 size={16}/>
                                {deleting ? "Deleting..." : "Delete Vehicle"}
                            </button>

                        </div>


            </div>
        </div>

    );
}
export default Vehicles;