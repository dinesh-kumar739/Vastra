
import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { IoIosAddCircleOutline } from "react-icons/io"
import { FaRegListAlt } from "react-icons/fa"
import { TiTickOutline } from "react-icons/ti"

function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()

  const menuItems = [
    {
      name: "Add Items",
      path: "/add",
      icon: IoIosAddCircleOutline
    },
    {
      name: "List Items",
      path: "/lists",
      icon: FaRegListAlt
    },
    {
      name: "Orders",
      path: "/orderes",
      icon: TiTickOutline
    }
  ]

  return (
    <aside className="fixed left-0 top-[68px] z-40 flex h-[calc(100vh-68px)] w-[68px] flex-col border-r border-[#182B32]/10 bg-[#FAF9F6] py-8 transition-all duration-300 md:w-[230px]">

      <div className="mb-8 hidden px-7 md:block">
        <p className="text-[9px] font-semibold tracking-[0.24em] text-[#B77B54]">
          WORKSPACE
        </p>
        <p className="mt-1 font-serif text-[19px] text-[#182B32]">
          Management
        </p>
      </div>

      <nav className="flex flex-col gap-2 px-2 md:px-4">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path
          const Icon = item.icon

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              title={item.name}
              className={`group relative flex w-full items-center justify-center gap-3 rounded-sm px-2 py-3 text-left transition-all duration-300 md:justify-start md:px-4 ${
                isActive
                  ? "bg-[#182B32] text-[#FAF9F6] shadow-[0_4px_12px_rgba(24,43,50,0.12)]"
                  : "text-[#182B32]/65 hover:bg-[#E9E2D6] hover:text-[#182B32]"
              }`}
            >
              <Icon className="h-[21px] w-[21px] shrink-0" />

              <span className="hidden text-[11px] font-medium tracking-[0.08em] md:block">
                {item.name}
              </span>

              {isActive && (
                <span className="absolute right-0 top-1/2 h-6 w-[3px] -translate-y-1/2 bg-[#B77B54]" />
              )}
            </button>
          )
        })}
      </nav>

      <div className="mt-auto hidden px-7 pb-3 md:block">
        <div className="border-t border-[#182B32]/10 pt-5">
          <p className="text-[9px] tracking-[0.18em] text-[#182B32]/35">
            VASTRA
          </p>
          <p className="mt-1 text-[10px] text-[#182B32]/50">
            Admin Workspace
          </p>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
