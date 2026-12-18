
import { useState } from "react";

function Reports() {

    const [activeFilter, setActiveFilter] = useState("All");
    const [dateRange, setDateRange] = useState("1 – 17 December");

    const monthlyCollections = [
        {month: "Jul", amount: 310},
        {month: "Aug", amount: 345},
        {month: "Sep", amount: 298},
        {month: "Oct", amount: 372},
        {month: "Nov", amount: 401},
        {month: "Dec", amount: 257},
    ];

    const courseRevenue = [
        {course: "Class B manual", amount: 98000, progress: "100%"},
        {course: "Class B automatic", amount: 76000, progress: "78%"},
        {course: "Class C1", amount: 48000, progress: "49%"},
        {course: "Class A2", amount: 35000, progress: "36%"},
    ];

    const availableReports = [
        {
            name: "Monthly collections",
            description: "Payments by method and course",
            category: "Finance",
            format: "PDF, CSV"
        },
        {
            name: "Outstanding balances",
            description: "Students who still owe fees",
            category: "Finance",
            format: "PDF, CSV"
        },
        {
            name: "Student progress",
            description: "Lessons completed and test readiness",
            category: "Training",
            format: "PDF"
        },
        {
            name: "Instructor schedule",
            description: "Lessons taught per instructor and vehicle",
            category: "Training",
            format: "PDF"
        },
        {
            name: "Vehicle usage",
            description: "Hours on the road for each vehicle",
            category: "Training",
            format: "PDF, CSV"
        },
    ];

    const filteredReports =
        activeFilter === "All"
            ? availableReports
            : availableReports.filter(
                (report) => report.category === activeFilter
            );

    return(
        <div className="min-h-screen bg-gray-100 p-8">

            {/*Page heading*/}

            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">

                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Reports
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Fee collections, balances and reports to download.
                    </p>
                </div>


                {/*Date Filter and Export Button*/}

                <div className="flex gap-3">

                    <select
                        value={dateRange}
                        onChange={(e) => setDateRange(e.target.value)}
                        className="border border-gray-300 rounded-lg px-4 py-3 bg-white text-gray-700 outline-none"
                    >
                        <option>1 – 17 December</option>
                        <option>November 2026</option>
                        <option>October 2026</option>
                        <option>Last 30 days</option>
                        <option>This year</option>
                    </select>

                    <button
                        onClick={() => window.print()}
                        className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 whitespace-nowrap"
                    >
                        Export PDF
                    </button>

                </div>

            </div>


            {/*Collections and Revenue by Course*/}

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">


                {/*Monthly Collections*/}

                <div className="lg:col-span-3 bg-green-950 text-white rounded-xl p-7">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">


                        {/*Collection Summary*/}

                        <div>

                            <p className="text-sm text-gray-300">
                                Collected in December
                            </p>

                            <h2 className="text-4xl font-bold mt-2">
                                KSh 257,000
                            </h2>

                            <p className="text-sm text-gray-300 mt-2">
                                {dateRange}
                            </p>


                            {/*Collection Statistics*/}

                            <div className="mt-24 space-y-4">

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-300">
                                        Outstanding
                                    </span>

                                    <span className="font-semibold">
                                        36,000
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-300">
                                        Pending
                                    </span>

                                    <span className="font-semibold">
                                        10,000
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-300">
                                        Collection rate
                                    </span>

                                    <span className="text-green-400 font-bold">
                                        88%
                                    </span>
                                </div>

                            </div>

                        </div>


                        {/*Monthly Collections Chart*/}

                        <div className="flex items-end justify-between gap-3 pt-4">

                            {monthlyCollections.map((item) => (

                                <div
                                    key={item.month}
                                    className="flex-1 flex flex-col items-center justify-end h-72"
                                >

                                    <span className="text-xs text-gray-300 mb-2">
                                        {item.amount}k
                                    </span>

                                    <div
                                        className={`w-full rounded-t-md ${
                                            item.month === "Dec"
                                                ? "bg-green-500"
                                                : "bg-green-900"
                                        }`}
                                        style={{
                                            height: `${(item.amount / 401) * 230}px`
                                        }}
                                    />

                                    <span className="text-xs text-gray-300 mt-2">
                                        {item.month}
                                    </span>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>


                {/*Revenue by Course*/}

                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border p-7">

                    <h2 className="text-xl font-bold text-gray-800">
                        Revenue by course
                    </h2>

                    <p className="text-sm text-gray-500 mb-5">
                        KSh 257,000 across 4 courses
                    </p>


                    {/*Course Revenue Bars*/}

                    <div className="space-y-5">

                        {courseRevenue.map((item) => (

                            <div key={item.course}>

                                <div className="flex justify-between items-center text-sm mb-2">

                                    <span className="text-gray-700">
                                        {item.course}
                                    </span>

                                    <span className="font-semibold text-gray-800">
                                        {item.amount.toLocaleString("en-KE")}
                                    </span>

                                </div>


                                {/*Progress Bar*/}

                                <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">

                                    <div
                                        className="h-full bg-green-500 rounded-full"
                                        style={{
                                            width: item.progress
                                        }}
                                    />

                                </div>

                            </div>

                        ))}

                    </div>


                    <p className="text-sm text-gray-500 mt-8">
                        Class B courses make up 68% of this month's fees.
                    </p>

                </div>

            </div>


            {/*Available Reports*/}

            <div className="bg-white rounded-xl shadow-sm border p-6">


                {/*Reports Heading and Filters*/}

                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-5">

                    <h2 className="text-xl font-bold text-gray-800">
                        Available reports
                    </h2>


                    {/*Report Category Filters*/}

                    <div className="flex gap-2">

                        {["All", "Finance", "Training"].map((filter) => (

                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`px-5 py-3 rounded-lg border text-sm transition ${
                                    activeFilter === filter
                                        ? "bg-green-950 text-white border-green-950"
                                        : "border-gray-300 text-gray-700 hover:bg-gray-100"
                                }`}
                            >
                                {filter}
                            </button>

                        ))}

                    </div>

                </div>


                {/*Reports Table*/}

                <div className="overflow-x-auto">

                    <table className="w-full text-left text-sm">

                        <thead>

                            <tr className="border-b text-gray-500">

                                <th className="py-3 pr-4">
                                    Report
                                </th>

                                <th className="py-3 pr-4">
                                    What it covers
                                </th>

                                <th className="py-3 pr-4">
                                    Type
                                </th>

                                <th className="py-3 pr-4">
                                    Format
                                </th>

                                <th className="py-3 pr-4">
                                    
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {filteredReports.map((report) => (

                                <tr
                                    key={report.name}
                                    className="border-b hover:bg-gray-50"
                                >

                                    <td className="py-3 pr-4 font-semibold text-gray-600 whitespace-nowrap">
                                        {report.name}
                                    </td>

                                    <td className="py-3 pr-4 text-gray-700">
                                        {report.description}
                                    </td>

                                    <td className="py-3 pr-4">

                                        <span className={`px-3 py-1 rounded-md text-xs font-semibold ${
                                            report.category === "Finance"
                                                ? "bg-green-100 text-green-800"
                                                : "bg-blue-100 text-blue-800"
                                        }`}>
                                            {report.category}
                                        </span>

                                    </td>

                                    <td className="py-3 pr-4 whitespace-nowrap text-gray-700">
                                        {report.format}
                                    </td>

                                    <td className="py-3 pr-4 text-right">

                                        <button
                                            onClick={() => window.print()}
                                            className="border border-green-950 text-green-950 px-5 py-3 rounded-lg hover:bg-green-950 hover:text-white font-semibold whitespace-nowrap"
                                        >
                                            Download
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default Reports;
