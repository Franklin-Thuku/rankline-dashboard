import {NavLink} from 'react-router-dom'

const navItems = [
    {name: 'Dashboard', path: '/dashboard'},
    {name: 'Students', path: '/students'},
    {name: 'Instructors', path: '/instructors'},
    {name: 'Courses', path: '/courses'},
    {name: 'Vehicles', path: '/vehicles'},
    {name: 'Lessons', path: '/lessons'},
    {name: 'Payments', path: '/payments'},
    {name: 'Enquiries', path: '/enquiries'},
    {name: 'Reports', path: '/reports'},
    {name: 'Settings', path: '/settings'},
]


function Sidebar() {
    return(
        <aside className="w-64 min-h-screen bg-green-950 text-white p-6">

            {/*Branding*/}
            <div className="flex items-center gap-3 mb-10">
                <span className="text-3xl">◉</span>
                <div>
                    <h1 className="text-2xl font-bold">Rankline</h1>
                    <p className="mt-1 text-gray-400">Jifunze Leo Endesha</p>
                </div>
            </div>

            {/*Navigation*/}
            <nav className="space-y-2">
                {navItems.map((item) =>(
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({isActive}) =>
                        `block px-4 py-3 rounded-lg transition ${
                            isActive
                                ? 'bg-green-500 text-white'
                                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                        }`
                    } 
                >
                    {item.name}
                </NavLink>
                ))}
            </nav>
        </aside>
    )
}

export default Sidebar