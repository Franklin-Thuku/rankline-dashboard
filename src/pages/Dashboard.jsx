
import {
    Users,
    UserRound,
    CarFront,
    Wallet,
    TrendingUp,
    TrendingDown,
    CreditCard,
    Clock
} from "lucide-react";


function Dashboard() {

    const monthlyCollections = [
        {month: "Jul", amount: 310},
        {month: "Aug", amount: 345},
        {month: "Sep", amount: 298},
        {month: "Oct", amount: 372},
        {month: "Nov", amount: 401},
        {month: "Dec", amount: 257},
    ];


    const courseRevenue = [
        {name: "Class B Manual", amount: "98,000", percentage: 38, color: "bg-green-950"},
        {name: "Class B Automatic", amount: "76,000", percentage: 30, color: "bg-green-500"},
        {name: "Class C1", amount: "48,000", percentage: 19, color: "bg-green-300"},
        {name: "Class A2", amount: "35,000", percentage: 13, color: "bg-green-100"},
    ];


    const recentActivity = [
        {
            activity: "Payment received from Grace Achieng",
            details: "KSh 5,000 via M-Pesa",
            time: "2h ago",
            color: "bg-green-500"
        },
        {
            activity: "New student registered: Peter Mwangi",
            details: "Class B automatic",
            time: "3h ago",
            color: "bg-blue-500"
        },
        {
            activity: "Enquiry received from Aisha Noor",
            details: "Class B Manual",
            time: "4h ago",
            color: "bg-yellow-500"
        },
        {
            activity: "Lesson completed: John Kamau",
            details: "Class B automatic",
            time: "5h ago",
            color: "bg-green-500"
        },
    ];


    return(
        <div className="min-h-screen bg-gray-100 p-8">

            {/*Page heading*/}

            <div className="flex justify-between items-center mb-8">

                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Dashboard
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Welcome back! Here's what's happening at Rankline Driving School.
                    </p>
                </div>


                <div className="bg-white border rounded-lg px-4 py-3 text-sm text-gray-600">
                    1 - 17 December
                </div>

            </div>


            {/*Summary Cards*/}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">


                {/*Total Students*/}

                <div className="bg-white p-5 rounded-xl shadow-sm border">

                    <div className="flex justify-between items-center">

                        <div className="bg-green-100 p-3 rounded-lg">
                            <Users className="text-green-700" size={22}/>
                        </div>

                        <span className="text-xs text-green-600 font-semibold">
                            ↑ 12%
                        </span>

                    </div>

                    <h2 className="text-2xl font-bold text-gray-800 mt-4">
                        100
                    </h2>

                    <p className="text-sm text-gray-500">
                        Total Students
                    </p>

                </div>


                {/*Total Instructors*/}

                <div className="bg-white p-5 rounded-xl shadow-sm border">

                    <div className="flex justify-between items-center">

                        <div className="bg-blue-100 p-3 rounded-lg">
                            <UserRound className="text-blue-700" size={22}/>
                        </div>

                        <span className="text-xs text-green-600 font-semibold">
                            ↑ 0%
                        </span>

                    </div>

                    <h2 className="text-2xl font-bold text-gray-800 mt-4">
                        4
                    </h2>

                    <p className="text-sm text-gray-500">
                        Instructors
                    </p>

                </div>


                {/*Total Vehicles*/}

                <div className="bg-white p-5 rounded-xl shadow-sm border">

                    <div className="flex justify-between items-center">

                        <div className="bg-purple-100 p-3 rounded-lg">
                            <CarFront className="text-purple-700" size={22}/>
                        </div>

                        <span className="text-xs text-green-600 font-semibold">
                            ↑ 0%
                        </span>

                    </div>

                    <h2 className="text-2xl font-bold text-gray-800 mt-4">
                        1
                    </h2>

                    <p className="text-sm text-gray-500">
                        Vehicles
                    </p>

                </div>


                {/*Total Revenue*/}

                <div className="bg-white p-5 rounded-xl shadow-sm border">

                    <div className="flex justify-between items-center">

                        <div className="bg-emerald-100 p-3 rounded-lg">
                            <Wallet className="text-emerald-700" size={22}/>
                        </div>

                        <span className="text-xs text-green-600 font-semibold">
                            ↑ 18%
                        </span>

                    </div>

                    <h2 className="text-2xl font-bold text-gray-800 mt-4">
                        KSh 257,000
                    </h2>

                    <p className="text-sm text-gray-500">
                        Revenue (December)
                    </p>

                </div>

            </div>


            {/*Enrolment Trend and Revenue by Course*/}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">


                {/*Student Enrolment Trend*/}

                <div className="bg-white rounded-xl shadow-sm border p-6">

                    <div className="flex justify-between items-center mb-6">

                        <h2 className="text-lg font-bold text-gray-800">
                            Student Enrolment Trend
                        </h2>

                        <span className="text-xs text-green-600 font-medium">
                            ● Enrolments
                        </span>

                    </div>


                    {/*Line Chart*/}

                    <div className="relative h-48">

                        <div className="absolute inset-0 flex flex-col justify-between text-xs text-gray-500">

                            <div className="border-b border-gray-100 pb-1">100</div>
                            <div className="border-b border-gray-100 pb-1">75</div>
                            <div className="border-b border-gray-100 pb-1">50</div>
                            <div className="border-b border-gray-100 pb-1">25</div>
                            <div className="pb-1">0</div>

                        </div>


                        <svg
                            viewBox="0 0 600 180"
                            preserveAspectRatio="none"
                            className="absolute inset-0 w-full h-full overflow-visible"
                        >

                            <defs>
                                <linearGradient id="enrolmentGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.25"/>
                                    <stop offset="100%" stopColor="#10b981" stopOpacity="0"/>
                                </linearGradient>
                            </defs>


                            <path
                                d="M 0 130 Q 50 105 100 100 T 200 110 T 300 85 T 400 75 T 500 55 T 600 15 L 600 180 L 0 180 Z"
                                fill="url(#enrolmentGradient)"
                            />

                            <path
                                d="M 0 130 Q 50 105 100 100 T 200 110 T 300 85 T 400 75 T 500 55 T 600 15"
                                fill="none"
                                stroke="#10b981"
                                strokeWidth="3"
                            />


                            {[
                                [0,130],
                                [100,100],
                                [200,110],
                                [300,85],
                                [400,75],
                                [500,55],
                                [600,15]
                            ].map((point, index) => (

                                <circle
                                    key={index}
                                    cx={point[0]}
                                    cy={point[1]}
                                    r="4"
                                    fill="#059669"
                                />

                            ))}

                        </svg>

                    </div>


                    <div className="flex justify-between text-xs text-gray-500 mt-3 ml-8">

                        {["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month) => (
                            <span key={month}>{month}</span>
                        ))}

                    </div>

                </div>


                {/*Revenue by Course*/}

                <div className="bg-white rounded-xl shadow-sm border p-6">

                    <div className="flex items-center gap-2 mb-6">

                        <CreditCard size={20} className="text-green-800"/>

                        <h2 className="text-lg font-bold text-gray-800">
                            Revenue by Course
                        </h2>

                    </div>


                    <div className="flex flex-col md:flex-row items-center gap-8">


                        {/*Pie Chart*/}

                        <div
                            className="w-44 h-44 rounded-full flex items-center justify-center shrink-0"
                            style={{
                                background: "conic-gradient(#064e3b 0% 38%, #10b981 38% 68%, #6ee7b7 68% 87%, #d1fae5 87% 100%)"
                            }}
                        >

                            <div className="bg-white rounded-full w-28 h-28 flex flex-col items-center justify-center">

                                <span className="text-xs text-gray-500">
                                    KSh
                                </span>

                                <span className="text-xl font-bold text-gray-800">
                                    257k
                                </span>

                                <span className="text-xs text-gray-500">
                                    Total
                                </span>

                            </div>

                        </div>


                        {/*Course Breakdown*/}

                        <div className="flex-1 w-full space-y-4">

                            {courseRevenue.map((course) => (

                                <div key={course.name} className="flex justify-between items-center gap-3">

                                    <div className="flex items-center gap-2">

                                        <div className={`w-3 h-3 rounded-full ${course.color}`}/>

                                        <div>
                                            <p className="text-xs text-gray-700">
                                                {course.name}
                                            </p>

                                            <p className="text-xs text-gray-500">
                                                KSh {course.amount}
                                            </p>
                                        </div>

                                    </div>

                                    <span className="text-sm font-semibold text-gray-800">
                                        {course.percentage}%
                                    </span>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            </div>


            {/*Monthly Collections and Recent Activity*/}

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">


                {/*Monthly Collections*/}

                <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border p-6">

                    <h2 className="text-lg font-bold text-gray-800 mb-6">
                        Monthly Collections
                    </h2>


                    {/*Bar Chart*/}

                    <div className="flex items-end justify-between gap-4 h-52">

                        {monthlyCollections.map((item) => (

                            <div
                                key={item.month}
                                className="flex-1 flex flex-col items-center justify-end h-full"
                            >

                                <span className="text-xs font-medium text-gray-700 mb-2">
                                    {item.amount}k
                                </span>

                                <div
                                    className={`w-full max-w-12 rounded-t-md ${
                                        item.month === "Dec"
                                            ? "bg-green-500"
                                            : "bg-green-950"
                                    }`}
                                    style={{
                                        height: `${(item.amount / 401) * 160}px`
                                    }}
                                />

                                <span className="text-xs text-gray-500 mt-2">
                                    {item.month}
                                </span>

                            </div>

                        ))}

                    </div>

                </div>


                {/*Recent Activity*/}

                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border p-6">

                    <div className="flex justify-between items-center mb-6">

                        <div className="flex items-center gap-2">

                            <Clock size={20} className="text-green-800"/>

                            <h2 className="text-lg font-bold text-gray-800">
                                Recent Activity
                            </h2>

                        </div>

                        <button className="text-sm text-blue-600 hover:underline">
                            View all →
                        </button>

                    </div>


                    {/*Activity List*/}

                    <div className="space-y-5">

                        {recentActivity.map((item, index) => (

                            <div key={index} className="flex gap-3">

                                <div className="pt-1">

                                    <div className={`w-2.5 h-2.5 rounded-full ${item.color}`}/>

                                </div>


                                <div className="flex-1">

                                    <p className="text-sm font-medium text-gray-800">
                                        {item.activity}
                                    </p>

                                    <p className="text-xs text-gray-500 mt-1">
                                        {item.details}
                                    </p>

                                </div>


                                <span className="text-xs text-gray-400 whitespace-nowrap">
                                    {item.time}
                                </span>

                            </div>

                        ))}

                    </div>

                </div>

            </div>


            {/*Performance Message*/}

            <div className="bg-green-50 border border-green-100 rounded-xl p-5 flex justify-between items-center">

                <div className="flex items-center gap-3">

                    <div className="bg-green-500 text-white p-2 rounded-full">
                        <TrendingUp size={20}/>
                    </div>

                    <div>

                        <h3 className="font-semibold text-green-900">
                            Your driving school is performing well this month!
                        </h3>

                        <p className="text-sm text-green-700">
                            Revenue is up by 18% compared to last month.
                        </p>

                    </div>

                </div>

                <TrendingUp className="text-green-700" size={24}/>

            </div>

        </div>
    );

}

export default Dashboard;
