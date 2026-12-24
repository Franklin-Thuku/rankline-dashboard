import {NavLink} from 'react-router-dom'
import { SteeringWheel } from "lucide-react";

const navItems = [
    {name: 'Dashboard', path: '/dashboard'},
    {name: 'Students', path: '/students'},
    {name: 'Instructors', path: '/instructors'},
    {name: 'Courses', path: '/courses'},
    {name: 'Vehicles', path: '/vehicles'},
    {name: 'Payments', path: '/payments'},
    {name: 'Reports', path: '/reports'},
    {name: 'Settings', path: '/settings'},
]


function Sidebar() {
    return(
        <aside className="w-64 min-h-screen bg-green-950 text-white p-6">

            {/*Branding*/}
            <div className="flex items-center gap-3 mb-10">
                <SteeringWheel
                    size={28}
                    strokeWidth={2}
                    className="text-white flex-shrink-0"    
                />
                <div className="min-w-0">
                    <h1 className="text-xl font-bold">Rankline</h1>
                    <p className="text-xs text-gray-400 whitespace-nowrap tracking-tight">Jifunze Leo Endesha Kesho</p>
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