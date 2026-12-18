
import { useState } from "react";
import { Upload, Download, X, Save } from "lucide-react";


function Settings() {

    const [activeTab, setActiveTab] = useState("General");

    const [paymentMethods, setPaymentMethods] = useState({
        mpesa: true,
        cash: true,
        bank: true
    });

    const [notifications, setNotifications] = useState({
        balanceReminders: true,
        paymentReceipts: true,
        lessonReminders: false,
        dailySummary: true
    });


    const togglePayment = (method) => {
        setPaymentMethods({
            ...paymentMethods,
            [method]: !paymentMethods[method]
        });
    };


    const toggleNotification = (notification) => {
        setNotifications({
            ...notifications,
            [notification]: !notifications[notification]
        });
    };


    const teamMembers = [
        {
            initials: "WK",
            name: "Wanjiru K.",
            description: "Owner",
            status: "Active",
            role: "Admin"
        },
        {
            initials: "OM",
            name: "Otieno M.",
            description: "Handles fees and receipts",
            status: "Active",
            role: "Accounts"
        },
        {
            initials: "AN",
            name: "Amina N.",
            description: "Invite sent 16 Dec",
            status: "Pending",
            role: "Front desk"
        }
    ];


    return(
        <div className="min-h-screen bg-gray-100 p-8">

            {/*Page heading*/}

            <div className="flex justify-between items-center mb-6">

                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Settings
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Manage your school profile, payment methods and team.
                    </p>
                </div>


                {/*Page Actions*/}

                <div className="flex gap-3">

                    <button className="border border-gray-300 px-5 py-2.5 rounded-lg text-gray-700 hover:bg-gray-50">
                        Discard
                    </button>

                    <button className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 flex items-center gap-2">
                        <Save size={16}/>
                        Save changes
                    </button>

                </div>

            </div>


            {/*Settings Navigation*/}

            <div className="flex flex-wrap gap-2 mb-6">

                {["General", "Payments", "Notifications", "Team & access"].map((tab) => (

                    <a
                        key={tab}
                        href={
                            tab === "General" ? "#general" :
                            tab === "Payments" ? "#payments" :
                            tab === "Notifications" ? "#notifications" :
                            "#team"
                        }
                        onClick={() => setActiveTab(tab)}
                        className={`px-5 py-2.5 rounded-lg border text-sm ${
                            activeTab === tab
                                ? "bg-green-950 text-white border-green-950"
                                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                        }`}
                    >
                        {tab}
                    </a>

                ))}

            </div>


            {/*Main Settings Layout*/}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">


                {/*LEFT COLUMN*/}

                <div className="space-y-6">


                    {/*School Profile*/}

                    <div id="general" className="bg-white rounded-xl border p-6">

                        <h2 className="text-xl font-bold text-gray-800">
                            School profile
                        </h2>

                        <p className="text-sm text-gray-500 mb-6">
                            Shown on receipts, invoices and student messages.
                        </p>


                        {/*School Logo*/}

                        <div className="flex items-center gap-4 mb-6">

                            <div className="w-14 h-14 bg-green-950 rounded-xl flex items-center justify-center text-green-400 text-xl font-bold">
                                JL
                            </div>

                            <div>

                                <p className="text-sm font-semibold text-gray-800 mb-2">
                                    School logo
                                </p>

                                <button className="border border-gray-300 rounded-lg px-4 py-2 text-sm hover:bg-gray-50 flex items-center gap-2">
                                    <Upload size={15}/>
                                    Upload new logo
                                </button>

                            </div>

                        </div>


                        {/*School Information*/}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">


                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    School name
                                </label>

                                <input
                                    type="text"
                                    defaultValue="Jifunze Leo Endesha"
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-green-500"
                                />
                            </div>


                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    NTSA licence number
                                </label>

                                <input
                                    type="text"
                                    placeholder="Licence number"
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-green-500"
                                />
                            </div>


                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Phone
                                </label>

                                <input
                                    type="tel"
                                    placeholder="Phone number"
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-green-500"
                                />
                            </div>


                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    placeholder="School email"
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-green-500"
                                />
                            </div>


                            <div className="md:col-span-2">

                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Location
                                </label>

                                <input
                                    type="text"
                                    defaultValue="Nairobi, Kenya"
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-green-500"
                                />

                            </div>

                        </div>

                    </div>



                    {/*Payment Methods*/}

                    <div id="payments" className="bg-white rounded-xl border p-6">

                        <h2 className="text-xl font-bold text-gray-800">
                            Payment methods
                        </h2>

                        <p className="text-sm text-gray-500 mb-5">
                            Choose how students can pay and which options appear when recording a payment.
                        </p>


                        {/*M-Pesa*/}

                        <div className="flex justify-between items-center py-4 border-b">

                            <div>
                                <p className="font-semibold text-gray-800 text-sm">
                                    M-Pesa
                                </p>

                                <p className="text-sm text-gray-500">
                                    Paybill and till payments, confirmed automatically
                                </p>
                            </div>


                            <button
                                onClick={() => togglePayment("mpesa")}
                                className={`w-11 h-6 rounded-full flex items-center px-1 transition ${
                                    paymentMethods.mpesa ? "bg-green-600" : "bg-gray-400"
                                }`}
                            >
                                <span className={`w-4 h-4 bg-white rounded-full transition ${
                                    paymentMethods.mpesa ? "translate-x-5" : "translate-x-0"
                                }`}/>
                            </button>

                        </div>


                        {/*Cash*/}

                        <div className="flex justify-between items-center py-4 border-b">

                            <div>
                                <p className="font-semibold text-gray-800 text-sm">
                                    Cash
                                </p>

                                <p className="text-sm text-gray-500">
                                    Recorded manually at the front desk
                                </p>
                            </div>


                            <button
                                onClick={() => togglePayment("cash")}
                                className={`w-11 h-6 rounded-full flex items-center px-1 transition ${
                                    paymentMethods.cash ? "bg-green-600" : "bg-gray-400"
                                }`}
                            >
                                <span className={`w-4 h-4 bg-white rounded-full transition ${
                                    paymentMethods.cash ? "translate-x-5" : "translate-x-0"
                                }`}/>
                            </button>

                        </div>


                        {/*Bank Transfer*/}

                        <div className="flex justify-between items-center py-4 mb-5 border-b">

                            <div>
                                <p className="font-semibold text-gray-800 text-sm">
                                    Bank transfer
                                </p>

                                <p className="text-sm text-gray-500">
                                    Marked as pending until the deposit is confirmed
                                </p>
                            </div>


                            <button
                                onClick={() => togglePayment("bank")}
                                className={`w-11 h-6 rounded-full flex items-center px-1 transition ${
                                    paymentMethods.bank ? "bg-green-600" : "bg-gray-400"
                                }`}
                            >
                                <span className={`w-4 h-4 bg-white rounded-full transition ${
                                    paymentMethods.bank ? "translate-x-5" : "translate-x-0"
                                }`}/>
                            </button>

                        </div>


                        {/*Payment Details*/}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    M-Pesa Paybill / Till number
                                </label>

                                <input
                                    type="text"
                                    placeholder="Paybill number"
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-green-500"
                                />
                            </div>


                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Bank account name
                                </label>

                                <input
                                    type="text"
                                    defaultValue="Jifunze Leo Endesha"
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-green-500"
                                />
                            </div>

                        </div>

                    </div>

                </div>



                {/*RIGHT COLUMN*/}

                <div className="space-y-6">


                    {/*Receipts and Fees*/}

                    <div className="bg-green-950 text-white rounded-xl p-6">

                        <h2 className="text-xl font-bold">
                            Receipts & fees
                        </h2>

                        <p className="text-sm text-green-100 mb-5">
                            How payment references and balances are handled.
                        </p>


                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">


                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Currency
                                </label>

                                <select className="w-full bg-green-900 border border-green-800 rounded-lg px-3 py-2.5 text-sm outline-none">

                                    <option>KSh (Kenyan shilling)</option>
                                    <option>USD (US dollar)</option>

                                </select>
                            </div>


                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Reference prefix
                                </label>

                                <input
                                    type="text"
                                    defaultValue="PAY-"
                                    className="w-full bg-green-900 border border-green-800 rounded-lg px-3 py-2.5 text-sm outline-none"
                                />
                            </div>


                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Next reference
                                </label>

                                <input
                                    type="text"
                                    defaultValue="PAY-0149"
                                    className="w-full bg-green-900 border border-green-800 rounded-lg px-3 py-2.5 text-sm outline-none"
                                />
                            </div>


                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Balance reminder after
                                </label>

                                <select className="w-full bg-green-900 border border-green-800 rounded-lg px-3 py-2.5 text-sm outline-none">

                                    <option>7 days</option>
                                    <option>3 days</option>
                                    <option>14 days</option>
                                    <option>30 days</option>

                                </select>
                            </div>

                        </div>


                        <p className="text-sm text-green-100 mt-5">
                            <span className="text-green-400">●</span>
                            <span className="ml-2">
                                Preview: your next receipt will read
                            </span>

                            <span className="font-bold ml-1">
                                PAY-0149
                            </span>
                        </p>

                    </div>



                    {/*Notifications*/}

                    <div id="notifications" className="bg-white rounded-xl border p-6">

                        <h2 className="text-xl font-bold text-gray-800">
                            Notifications
                        </h2>

                        <p className="text-sm text-gray-500 mb-4">
                            Messages sent to students and alerts for your team.
                        </p>


                        {/*Balance Reminders*/}

                        <div className="flex justify-between items-center py-4 border-t">

                            <div>
                                <p className="font-semibold text-gray-800 text-sm">
                                    Balance reminders
                                </p>

                                <p className="text-sm text-gray-500">
                                    Text students who still owe fees
                                </p>
                            </div>


                            <button
                                onClick={() => toggleNotification("balanceReminders")}
                                className={`w-11 h-6 rounded-full flex items-center px-1 transition ${
                                    notifications.balanceReminders ? "bg-green-600" : "bg-gray-400"
                                }`}
                            >
                                <span className={`w-4 h-4 bg-white rounded-full transition ${
                                    notifications.balanceReminders ? "translate-x-5" : "translate-x-0"
                                }`}/>
                            </button>

                        </div>


                        {/*Payment Receipts*/}

                        <div className="flex justify-between items-center py-4 border-t">

                            <div>
                                <p className="font-semibold text-gray-800 text-sm">
                                    Payment receipts by SMS
                                </p>

                                <p className="text-sm text-gray-500">
                                    Send a receipt as soon as a payment is saved
                                </p>
                            </div>


                            <button
                                onClick={() => toggleNotification("paymentReceipts")}
                                className={`w-11 h-6 rounded-full flex items-center px-1 transition ${
                                    notifications.paymentReceipts ? "bg-green-600" : "bg-gray-400"
                                }`}
                            >
                                <span className={`w-4 h-4 bg-white rounded-full transition ${
                                    notifications.paymentReceipts ? "translate-x-5" : "translate-x-0"
                                }`}/>
                            </button>

                        </div>


                        {/*Lesson Reminders*/}

                        <div className="flex justify-between items-center py-4 border-t">

                            <div>
                                <p className="font-semibold text-gray-800 text-sm">
                                    Lesson reminders
                                </p>

                                <p className="text-sm text-gray-500">
                                    Notify students the evening before a lesson
                                </p>
                            </div>


                            <button
                                onClick={() => toggleNotification("lessonReminders")}
                                className={`w-11 h-6 rounded-full flex items-center px-1 transition ${
                                    notifications.lessonReminders ? "bg-green-600" : "bg-gray-400"
                                }`}
                            >
                                <span className={`w-4 h-4 bg-white rounded-full transition ${
                                    notifications.lessonReminders ? "translate-x-5" : "translate-x-0"
                                }`}/>
                            </button>

                        </div>


                        {/*Daily Summary*/}

                        <div className="flex justify-between items-center py-4 border-t">

                            <div>
                                <p className="font-semibold text-gray-800 text-sm">
                                    Daily collections summary
                                </p>

                                <p className="text-sm text-gray-500">
                                    Email the owner a summary every evening
                                </p>
                            </div>


                            <button
                                onClick={() => toggleNotification("dailySummary")}
                                className={`w-11 h-6 rounded-full flex items-center px-1 transition ${
                                    notifications.dailySummary ? "bg-green-600" : "bg-gray-400"
                                }`}
                            >
                                <span className={`w-4 h-4 bg-white rounded-full transition ${
                                    notifications.dailySummary ? "translate-x-5" : "translate-x-0"
                                }`}/>
                            </button>

                        </div>

                    </div>

                </div>

            </div>



            {/*TEAM AND ACCESS*/}

            <div id="team" className="bg-white rounded-xl border p-6 mb-6">

                <div className="flex justify-between items-center mb-5">

                    <div>
                        <h2 className="text-xl font-bold text-gray-800">
                            Team & access
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Decide who can view students, record payments and change settings.
                        </p>
                    </div>


                    <button className="border border-gray-300 rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-gray-50">
                        + Invite member
                    </button>

                </div>


                {/*Team Members*/}

                <div>

                    {teamMembers.map((member) => (

                        <div
                            key={member.name}
                            className="flex flex-wrap justify-between items-center gap-4 py-4 border-t"
                        >


                            {/*Member Information*/}

                            <div className="flex items-center gap-3">

                                <div className="w-10 h-10 bg-green-100 text-green-800 rounded-full flex items-center justify-center font-bold text-sm">
                                    {member.initials}
                                </div>

                                <div>
                                    <p className="font-semibold text-gray-800 text-sm">
                                        {member.name}
                                    </p>

                                    <p className="text-xs text-gray-500">
                                        {member.description}
                                    </p>
                                </div>

                            </div>


                            {/*Member Status*/}

                            <div className="flex items-center gap-3">

                                <span className={`px-3 py-1 rounded-md text-xs font-semibold ${
                                    member.status === "Active"
                                        ? "bg-green-100 text-green-800"
                                        : "bg-yellow-100 text-yellow-800"
                                }`}>
                                    {member.status}
                                </span>


                                {/*Member Role*/}

                                <select
                                    defaultValue={member.role}
                                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none"
                                >
                                    <option>Admin</option>
                                    <option>Accounts</option>
                                    <option>Instructor</option>
                                    <option>Front desk</option>
                                </select>

                            </div>

                        </div>

                    ))}

                </div>

            </div>



            {/*EXPORT AND ACCOUNT MANAGEMENT*/}

            <div className="bg-white border border-red-300 rounded-xl p-6">

                <div className="flex flex-wrap justify-between items-center gap-4">

                    <div>

                        <h2 className="font-bold text-red-800">
                            Export or close account
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Download all student and payment records as a backup before making any account changes.
                        </p>

                    </div>


                    <div className="flex gap-3">

                        <button className="border border-gray-300 rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-gray-50 flex items-center gap-2">
                            <Download size={16}/>
                            Export records
                        </button>

                        <button className="border border-red-300 text-red-700 rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-red-50">
                            Close account
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );

}

export default Settings;
