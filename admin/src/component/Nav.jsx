
import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import logo from "../assets/Vastra.png"
import axios from 'axios'
import { authDataContext } from '../context/AuthContext'
import { adminDataContext } from '../context/AdminContext'

function Nav() {
  const navigate = useNavigate()
  const { serverUrl } = useContext(authDataContext)
  const { getAdmin } = useContext(adminDataContext)

  const logOut = async () => {
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/logOut`,
        {},
        { withCredentials: true }
      )

      console.log(result.data)
      getAdmin()
      navigate("/login")
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <header className="fixed top-0 left-0 z-50 flex h-[68px] w-full items-center justify-between border-b border-[#182B32]/10 bg-[#FAF9F6] px-5 shadow-[0_4px_24px_rgba(24,43,50,0.05)] sm:px-8">

      <div
        className="flex cursor-pointer items-center gap-1"
        onClick={() => navigate("/")}
      >
        <img
          src={logo}
          alt="Vastra"
          className="h-auto w-[34px] object-contain drop-shadow-[0_0_6px_rgba(183,123,84,0.35)]"
        />
        <span className="font-serif text-[25px] tracking-[0.04em] text-[#182B32]">
          astra
        </span>
        <span className="ml-2 hidden border-l border-[#182B32]/15 pl-3 text-[9px] font-medium tracking-[0.2em] text-[#B77B54] sm:block">
          ADMIN
        </span>
      </div>

      <button
        onClick={logOut}
        className="rounded-sm border border-[#182B32] bg-[#182B32] px-5 py-2 text-[10px] font-medium tracking-[0.16em] text-[#FAF9F6] transition-all duration-300 hover:border-[#B77B54] hover:bg-[#B77B54]"
      >
        LOG OUT
      </button>
    </header>
  )
}

export default Nav
