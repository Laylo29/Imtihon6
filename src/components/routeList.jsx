import {  NavBilling, NavDashboard, NavProfile, NavRTL, NavSignIn, NavSignUp, NavTables,  } from "../assets/icons";
import { Billing, Dashboard, Profile, RTL, SignIn, SignUp, Tables } from "../pages/Dashboard";
import { PATH } from "./path";

export const routeList = [
    {
        id: 1,
        path: PATH.main,
        title: "Dashboard",
        icon: <NavDashboard/>,
        element: <Dashboard/>,
        
    },
    {
        id: 2,
        path: PATH.tables,
        title: "Tables",
        icon: <NavTables/>,
        element: <Tables/>,
        
    },
    {
        id: 3,
        path: PATH.billing,
        title: "Billing",
        icon: <NavBilling/>,
        element: <Billing/>,
        
    },
    {
        id: 4,
        path: PATH.rtl,
        title: "RTL",
        icon: <NavRTL/>,
        element: <RTL/>,
        content: "ACCOUNT PAGES"
    },
    {
        id: 5,
        path: PATH.profile,
        title: "Profile",
        icon: <NavProfile/>,
        element: <Profile/>,
        
    },
    {
        id: 6,
        path: PATH.signIn,
        title: "Sign In",
        icon: <NavSignIn/>,
        element: <SignIn/>,
        
    },
    {
        id: 7,
        path: PATH.signUp,
        title: "Sign Up",
        icon: <NavSignUp/>,
        element: <SignUp/>,
        
    },
]