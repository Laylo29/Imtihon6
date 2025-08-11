import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const NavItem = ({item,activeNav,setActiveNav}) => {
    const {} = useState("/")

  return (
    <NavLink onClick={() => setActiveNav(item.path)} to={item.path} key={item.id} className={"flex items-center gap-[10px] font-normal text-[14px] text-[#FFFFFF]"}>
    <div className='w-[30px] h-[30px] rounded-[12px] bg-[#1A1F37]'>
      {item.icon}
    </div>
          <span>{item.title}</span>
    </NavLink>
  )
}

export default NavItem