
import { useState } from "react";

function Payments() {

    const [activeFilter, setActiveFilter] = useState("All");

    const outstandingBalances = [
        {name: "Peter Mwangi", amount: "14,000", progress: "50%"},
        {name: "Mary Wanjiku", amount: "9,500", progress: "46%"},
        {name: "Brian Otieno", amount: "6,000", progress: "33%"},
        {name: "Aisha Noor", amount: "4,000", progress: "78%"},
        {name: "Grace Achieng", amount: "2,500", progress: "84%"},
    ];

    const monthlyCollections = [
        {month: "Jul", amount: 310},
        {month: "Aug", amount: 345},
        {month: "Sep", amount: 298},
        {month: "Oct", amount: 372},
        {month: "Nov", amount: 401},
        {month: "Dec", amount: 257},
    ];

    const transactions = [
        {
            reference: "PAY-0148",
            date: "17 Dec",
            student: "John Kamau",
            course: "Class B automatic",
            method: "M-Pesa",
            amount: "8,000",
            status: "Paid"
        },
        {
            reference: "PAY-0147",
            date: "17 Dec",
            student: "Grace Achieng",
            course: "Class B automatic",
            method: "M-Pesa",
            amount: "5,000",
            status: "Paid"
        },
        {
            reference: "PAY-0146",
            date: "16 Dec",
            student: "Peter Mwangi",
            course: "Class C1",
            method: "Bank",
            amount: "10,000",
            status: "Pending"
        },
        {
            reference: "PAY-0145",
            date: "15 Dec",
            student: "Mary Wanjiku",
            course: "Class B manual",
            method: "Cash",
            amount: "3,500",
            status: "Paid"
        },
        {
            reference: "PAY-0144",
            date: "15 Dec",
            student: "Aisha Noor",
            course: "Class B manual",
            method: "M-Pesa",
            amount: "6,000",
            status: "Paid"
        },
        {
            reference: "PAY-0143",
            date: "14 Dec",
            student: "Brian Otieno",
            course: "Class A2",
            method: "Cash",
            amount: "3,000",
            status: "Paid"
        },
    ];

    const filteredTransactions =
        activeFilter === "All"
            ? transactions
            : transactions.filter(
                (payment) => payment.method === activeFilter
            );

    return(
        <div className="min-h-screen bg-gray-100 p-8">

            {/*Page heading*/}

            <div className="flex justify-between items-center mb-6">

                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Payments
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Track fee collections, balances and receipts.
                    </p>
                </div>

                <button className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700">
                    + Record Payment
                </button>

            </div>

            {/*Collections and Outstanding Balances*/}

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
                                1 – 17 December
                            </p>

                            {/*Payment Methods*/}

                            <div className="mt-14 space-y-4">

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-300">M-Pesa</span>
                                    <span className="font-semibold">196,000</span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-300">Cash</span>
                                    <span className="font-semibold">38,000</span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-300">Bank</span>
                                    <span className="font-semibold">23,000</span>
                                </div>

                            </div>

                        </div>

                        {/*Monthly Collections Chart*/}

                        <div className="flex items-end justify-between gap-3 pt-4">

                            {monthlyCollections.map((item) => (

                                <div
                                    key={item.month}
                                    className="flex-1 flex flex-col items-center justify-end h-64"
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

                {/*Outstanding Balances*/}

                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border p-6">

                    <h2 className="text-lg font-bold text-gray-800">
                        Outstanding balances
                    </h2>

                    <p className="text-sm text-gray-500 mb-5">
                        KSh 36,000 across 5 students
                    </p>

                    {outstandingBalances.map((student) => (

                        <div key={student.name} className="mb-4">

                            <div className="flex justify-between items-center text-sm mb-2">

                                <span className="text-gray-700">
                                    {student.name}
                                </span>

                                <span className="font-semibold text-gray-800">
                                    KSh {student.amount}
                                </span>

                            </div>

                            {/*Balance Progress Bar*/}

                            <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">

                                <div
                                    className="h-full bg-green-500 rounded-full"
                                    style={{width: student.progress}}
                                />

                            </div>

                        </div>

                    ))}

                </div>

            </div>

            {/*Recent Transactions*/}

            <div className="bg-white rounded-xl shadow-sm border p-6">

                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-xl font-bold text-gray-800">
                        Recent transactions
                    </h2>

                    {/*Transaction Filters*/}

                    <div className="flex gap-2">

                        {["All", "M-Pesa", "Cash", "Bank"].map((filter) => (

                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`px-4 py-2 rounded-lg border text-sm ${
                                    activeFilter === filter
                                        ? "bg-green-950 text-white border-green-950"
                                        : "text-gray-700 hover:bg-gray-100"
                                }`}
                            >
                                {filter}
                            </button>

                        ))}

                    </div>

                </div>

                {/*Transactions Table*/}

                <div className="overflow-x-auto">

                    <table className="w-full text-left text-sm">

                        <thead>
                            <tr className="border-b text-gray-500">

                                <th className="p-3">Reference</th>
                                <th className="p-3">Date</th>
                                <th className="p-3">Student</th>
                                <th className="p-3">Course</th>
                                <th className="p-3">Method</th>
                                <th className="p-3">Amount (KSh)</th>
                                <th className="p-3">Status</th>

                            </tr>
                        </thead>

                        <tbody>

                            {filteredTransactions.map((payment) => (

                                <tr key={payment.reference} className="border-b hover:bg-gray-50">

                                    <td className="p-3 whitespace-nowrap">
                                        {payment.reference}
                                    </td>

                                    <td className="p-3 whitespace-nowrap">
                                        {payment.date}
                                    </td>

                                    <td className="p-3 whitespace-nowrap">
                                        {payment.student}
                                    </td>

                                    <td className="p-3 whitespace-nowrap">
                                        {payment.course}
                                    </td>

                                    <td className="p-3 whitespace-nowrap">
                                        {payment.method}
                                    </td>

                                    <td className="p-3 whitespace-nowrap">
                                        {payment.amount}
                                    </td>

                                    <td className="p-3">

                                        <span className={`px-3 py-1 rounded-md text-xs font-medium ${
                                            payment.status === "Paid"
                                                ? "bg-green-100 text-green-800"
                                                : "bg-yellow-100 text-yellow-800"
                                        }`}>
                                            {payment.status}
                                        </span>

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

export default Payments;