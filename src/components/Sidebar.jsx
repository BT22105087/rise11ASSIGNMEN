 import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGauge, faBriefcase, faHeartPulse,faCalendarDays,faFile,faHandFist } from '@fortawesome/free-solid-svg-icons'; 
 import { NavLink } from 'react-router-dom';
import sideimg from "../assets/side.png"
const data = [
    {
        img: <FontAwesomeIcon icon={faGauge} size="2xl" style={{ color: "#93c5fd" }}
 />,
         tag: "Dashboard",
         to: "/dashboard"
    },
    {
        img: <FontAwesomeIcon icon={faBriefcase} size="2xl" style={{ color: "#93c5fd" }}
 />,
         tag: "MyCases",
         to: "/dashboard/my-cases"
    },
    {
        img: <FontAwesomeIcon icon={faHeartPulse} size="2xl" style={{ color: "#93c5fd" }}
 />, 
         tag: "Activities",
         to: "/dashboard/activities"
    },
    {
        img: <FontAwesomeIcon icon={faCalendarDays} size="2xl" style={{ color: "#93c5fd" }}
/>,
         tag: "Calendar",
         to: "/dashboard/calendar"
    },
    {
        img: <FontAwesomeIcon icon={faFile} size="2xl" style={{ color: "#93c5fd" }}
/>,
         tag: "Files",
         to: "/dashboard/files"
    },
    {
        img: <FontAwesomeIcon icon={faHandFist} size="2xl" style={{ color: "#93c5fd" }}
/>,
         tag: "Open a Dispute",
         to: "/dashboard/open-dispute"
    },
];

const Sidebar = () => {
    return (
        <div className='md:col-span-2 bg-white text-slate-400 font-semibold flex flex-col lg:gap-10 md:gap-5 md:justify-around md:items-center'>
            <ul className='flex flex-row justify-evenly md:flex-col md:gap-6'>
                {
                    data.map((value, index) => (
                        <li key={index}>
                            <NavLink
                                to={value.to}
                                end={value.to === "/dashboard"}
                                className={({ isActive }) =>
                                    `flex flex-col items-center md:flex-row md:gap-3 ${isActive ? 'text-sky-500' : 'text-slate-400'}`
                                }
                            >
                                <div>{value.img}</div>
                                <p className='hidden text-xs sm:text-base sm:block'>{value.tag}</p>
                            </NavLink>
                        </li>
                    ))
                }
            </ul>
            <img src={sideimg} alt="hlo" className='hidden md:block w-100 h-70' />
        </div>
    );
};

export default Sidebar;
