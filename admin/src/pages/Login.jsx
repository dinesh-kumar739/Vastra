
import React, { useState, useContext } from 'react'
import Logo from "../assets/Vastra.png"
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5"
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { authDataContext } from '../context/AuthContext'
import { adminDataContext } from '../context/AdminContext'
import { toast } from 'react-toastify'

function Login() {
  const { setAdminData } = useContext(adminDataContext)

  const [show, setShow] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const { serverUrl } = useContext(authDataContext)

  const AdminLogin = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/adminLogin`,
        { email, password },
        { withCredentials: true }
      )

      console.log(result.data)

      if (result.data) {
        toast.success("AdminLogin Successfully")
        setAdminData({ email })
        navigate("/")
      }
    } catch (error) {
      console.log(error)
      toast.error("AdminLogin Failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen w-full bg-[#FAF9F6] text-[#182B32]">

      {/* Left Visual Section */}
      <section className="relative hidden w-1/2 overflow-hidden bg-[#182B32] lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(183,123,84,0.20),transparent_55%)]" />

        <div className="relative z-10 flex items-center gap-2">
          <img
            src={Logo}
            alt="Vastra"
            className="w-[42px] object-contain"
          />

          <span className="font-serif text-[30px] tracking-[0.04em] text-[#FAF9F6]">
            astra
          </span>
        </div>

        <div className="relative z-10 max-w-[500px]">
          <p className="mb-5 text-[10px] font-semibold tracking-[0.3em] text-[#D5A17C]">
            THE VASTRA EXPERIENCE
          </p>

          <h1 className="font-serif text-[48px] leading-[1.2] text-[#FAF9F6] xl:text-[60px]">
            Elegance in every detail.
          </h1>

          <p className="mt-6 max-w-[390px] text-[13px] leading-7 text-[#FAF9F6]/55">
            A dedicated space to manage your collections, oversee orders
            and shape the Vastra shopping experience.
          </p>

          <div className="mt-10 h-px w-[75px] bg-[#B77B54]" />
        </div>

        <div className="relative z-10 flex items-center justify-between">
          <p className="text-[9px] tracking-[0.2em] text-[#FAF9F6]/35">
            PREMIUM FASHION MANAGEMENT
          </p>

          <p className="text-[9px] tracking-[0.2em] text-[#D5A17C]">
            EST. VASTRA
          </p>
        </div>

      </section>

      {/* Right Login Section */}
      <section className="flex min-h-screen w-full flex-col lg:w-1/2">

        {/* Header */}
        <div className="flex h-[80px] items-center justify-between border-b border-[#182B32]/10 px-6 sm:px-10 lg:justify-end lg:border-0 lg:px-12">

          <div className="flex items-center gap-1 lg:hidden">
            <img
              src={Logo}
              alt="Vastra"
              className="w-[34px] object-contain"
            />
            <span className="font-serif text-[25px] tracking-wide">
              astra
            </span>
          </div>

          <span className="text-[9px] font-medium tracking-[0.2em] text-[#182B32]/45">
            ADMINISTRATION PORTAL
          </span>
        </div>

        {/* Form */}
        <div className="flex flex-1 items-center justify-center px-6 py-12 sm:px-12">

          <div className="w-full max-w-[420px]">

            <div className="mb-10">
              <p className="mb-4 text-[10px] font-semibold tracking-[0.25em] text-[#B77B54]">
                WELCOME BACK
              </p>

              <h2 className="font-serif text-[38px] leading-tight text-[#182B32] sm:text-[44px]">
                Admin Login
              </h2>

              <p className="mt-3 text-[12px] leading-6 text-[#182B32]/50">
                Sign in to access your Vastra management workspace.
              </p>
            </div>

            <form onSubmit={AdminLogin} className="flex flex-col gap-6">

              {/* Email */}
              <div>
                <label className="mb-3 block text-[10px] font-semibold tracking-[0.16em] text-[#182B32]/75">
                  EMAIL ADDRESS
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="h-[52px] w-full border border-[#182B32]/15 bg-white px-4 text-[13px] text-[#182B32] outline-none transition-all duration-300 placeholder:text-[#182B32]/35 focus:border-[#B77B54] focus:ring-2 focus:ring-[#B77B54]/10"
                  required
                  autoComplete="username"
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                />
              </div>

              {/* Password */}
              <div>
                <label className="mb-3 block text-[10px] font-semibold tracking-[0.16em] text-[#182B32]/75">
                  PASSWORD
                </label>

                <div className="relative">
                  <input
                    type={show ? "text" : "password"}
                    placeholder="Enter your password"
                    className="h-[52px] w-full border border-[#182B32]/15 bg-white px-4 pr-12 text-[13px] text-[#182B32] outline-none transition-all duration-300 placeholder:text-[#182B32]/35 focus:border-[#B77B54] focus:ring-2 focus:ring-[#B77B54]/10"
                    required
                    autoComplete="current-password"
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                  />

                  <button
                    type="button"
                    onClick={() => setShow(prev => !prev)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#182B32]/50 transition-colors hover:text-[#B77B54]"
                    aria-label={show ? "Hide password" : "Show password"}
                  >
                    {show
                      ? <IoEyeOutline size={20} />
                      : <IoEyeOffOutline size={20} />
                    }
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="mt-3 flex h-[54px] w-full items-center justify-center bg-[#182B32] text-[10px] font-semibold tracking-[0.22em] text-[#FAF9F6] transition-all duration-300 hover:bg-[#B77B54] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "SIGNING IN..." : "SIGN IN TO DASHBOARD"}
              </button>

            </form>

            <div className="mt-9 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#182B32]/10" />
              <span className="text-[9px] tracking-[0.15em] text-[#182B32]/35">
                VASTRA ADMIN
              </span>
              <div className="h-px flex-1 bg-[#182B32]/10" />
            </div>

            <p className="mt-6 text-center text-[10px] leading-5 text-[#182B32]/40">
              Authorized administrators only.
              <br />
              Secure access to your store management panel.
            </p>

          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[#182B32]/10 px-6 py-5 text-center">
          <p className="text-[9px] tracking-[0.16em] text-[#182B32]/35">
            © VASTRA — PREMIUM FASHION MANAGEMENT
          </p>
        </div>

      </section>

    </main>
  )
}

export default Login
