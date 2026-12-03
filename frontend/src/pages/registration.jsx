
import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IoEyeOutline, IoEyeOffOutline } from 'react-icons/io5';
import { FaArrowLeft } from 'react-icons/fa';
import { signInWithPopup } from 'firebase/auth';
import axios from 'axios';
import { toast } from 'react-toastify';

import VastraLogo from '../component/VastraLogo';
import google from '../assets/google.png';
import signupImage from '../assets/signup.png';
import { auth, provider } from '../../utils/Firebase.js';
import { authDataContext } from '../context/AuthContext';
import { userDataContext } from '../context/UserContext.jsx';

const Registration = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);

    const { serverUrl } = useContext(authDataContext);
    const { getCurrentUser } = useContext(userDataContext);
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        if (loading || googleLoading) return;

        try {
            setLoading(true);

            await axios.post(
                `${serverUrl}/api/auth/registration`,
                {
                    name: name.trim(),
                    email: email.trim(),
                    password
                },
                { withCredentials: true }
            );

            await getCurrentUser();
            toast.success('Your VASTRA account has been created!');
            navigate('/');
        } catch (error) {
            console.error('Registration error:', error);
            toast.error(
                error.response?.data?.message ||
                'Unable to create your account. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    const googleSignup = async () => {
        if (loading || googleLoading) return;

        try {
            setGoogleLoading(true);

            const response = await signInWithPopup(auth, provider);
            const user = response.user;

            await axios.post(
                `${serverUrl}/api/auth/googleLogin`,
                { name: user.displayName, email: user.email },
                { withCredentials: true }
            );

            await getCurrentUser();
            toast.success('Welcome to VASTRA!');
            navigate('/');
        } catch (error) {
            console.error('Google signup error:', error);
            toast.error(
                error.response?.data?.message ||
                'Google sign-up failed. Please try again.'
            );
        } finally {
            setGoogleLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#182B32] flex items-center justify-center p-0 sm:p-4 lg:p-7">

            <div className="w-full max-w-[1440px] min-h-screen sm:min-h-[720px] lg:min-h-[790px] overflow-hidden bg-[#FAF9F6] sm:rounded-2xl lg:rounded-[28px] shadow-2xl grid grid-cols-1 lg:grid-cols-[1.04fr_0.96fr]">

                {/* Fashion Editorial Section */}
                <section className="relative min-h-[340px] sm:min-h-[420px] lg:min-h-full overflow-hidden bg-[#182B32]">

                    {/* Back to Intro */}
                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        aria-label="Back to Intro"
                        className="absolute left-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-[#182B32] sm:left-8 sm:top-8"
                    >
                        <FaArrowLeft size={17} />
                    </button>

                    <img
                        src={signupImage}
                        alt="VASTRA luxury menswear collection"
                        className="absolute inset-0 w-full h-full object-cover object-center"
                    />

                    <div className="absolute inset-0 bg-gradient-to-b from-[#182B32]/65 via-[#182B32]/15 to-[#102027]/95" />

                    <div className="absolute inset-0 bg-gradient-to-r from-[#182B32]/20 to-transparent" />

                    {/* Logo - shifted below back arrow */}
                    <div className="absolute top-20 left-7 sm:top-24 sm:left-10 z-10">
                        <VastraLogo light width={175} />
                    </div>

                    <div className="absolute bottom-8 left-7 right-7 sm:bottom-12 sm:left-10 sm:right-10 text-[#FAF9F6] z-10">

                        <p className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[#E9E2D6] mb-4">
                            BEGIN YOUR STYLE JOURNEY
                        </p>

                        <h1 className="font-serif text-4xl sm:text-5xl xl:text-6xl leading-[1.12] max-w-lg">
                            A new chapter.
                            <br />
                            A style of your own.
                        </h1>

                        <p className="mt-5 text-sm sm:text-base text-white/80 max-w-md leading-7">
                            Find the pieces you love. Make every moment, every look, your own.
                        </p>

                        <div className="mt-8 flex items-center gap-3">
                            <span className="w-10 h-px bg-[#B77B54]" />
                            <span className="text-[10px] tracking-[0.25em] uppercase">
                                DISCOVER YOUR EXPRESSION
                            </span>
                        </div>
                    </div>
                </section>

                {/* Signup Form */}
                <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-14 xl:px-20">
                    <div className="w-full max-w-[430px]">

                        <div className="flex justify-center lg:justify-start mb-8">
                            <VastraLogo width={155} />
                        </div>

                        <div className="mb-7">
                            <p className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#B77B54] mb-3">
                                JOIN THE WORLD OF VASTRA
                            </p>

                            <h2 className="font-serif text-4xl sm:text-5xl text-[#182B32]">
                                Create account
                            </h2>

                            <p className="text-sm text-[#77736D] mt-3 leading-6">
                                Create your account and discover a style that feels like you.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={googleSignup}
                            disabled={googleLoading || loading}
                            className="w-full h-[52px] border border-[#D9D3C9] rounded-lg flex items-center justify-center gap-3 text-sm font-medium text-[#252525] hover:bg-[#F3F5F3] hover:border-[#182B32]/40 transition duration-300 disabled:opacity-60"
                        >
                            <img src={google} alt="" className="w-5 h-5 object-contain" />
                            {googleLoading ? 'Connecting to Google...' : 'Continue with Google'}
                        </button>

                        <div className="flex items-center gap-4 my-6">
                            <span className="h-px flex-1 bg-[#DDD7CE]" />
                            <span className="text-xs tracking-widest text-[#999187]">OR</span>
                            <span className="h-px flex-1 bg-[#DDD7CE]" />
                        </div>

                        <form onSubmit={handleSignup} className="space-y-4">

                            <div>
                                <label htmlFor="signup-name" className="block text-sm font-medium text-[#252525] mb-2">
                                    Full name
                                </label>

                                <input
                                    id="signup-name"
                                    type="text"
                                    autoComplete="name"
                                    placeholder="Enter your full name"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full h-[50px] px-4 rounded-lg border border-[#D9D3C9] bg-white text-[#252525] text-sm outline-none placeholder:text-[#AAA39A] focus:border-[#182B32] focus:ring-2 focus:ring-[#182B32]/10 transition"
                                />
                            </div>

                            <div>
                                <label htmlFor="signup-email" className="block text-sm font-medium text-[#252525] mb-2">
                                    Email address
                                </label>

                                <input
                                    id="signup-email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="Enter your email address"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full h-[50px] px-4 rounded-lg border border-[#D9D3C9] bg-white text-[#252525] text-sm outline-none placeholder:text-[#AAA39A] focus:border-[#182B32] focus:ring-2 focus:ring-[#182B32]/10 transition"
                                />
                            </div>

                            <div>
                                <label htmlFor="signup-password" className="block text-sm font-medium text-[#252525] mb-2">
                                    Password
                                </label>

                                <div className="relative">
                                    <input
                                        id="signup-password"
                                        type={showPassword ? 'text' : 'password'}
                                        autoComplete="new-password"
                                        placeholder="Create a password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full h-[50px] px-4 pr-12 rounded-lg border border-[#D9D3C9] bg-white text-[#252525] text-sm outline-none placeholder:text-[#AAA39A] focus:border-[#182B32] focus:ring-2 focus:ring-[#182B32]/10 transition"
                                    />

                                    <button
                                        type="button"
                                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                                        onClick={() => setShowPassword(prev => !prev)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#77736D] hover:text-[#182B32]"
                                    >
                                        {showPassword
                                            ? <IoEyeOutline size={20} />
                                            : <IoEyeOffOutline size={20} />
                                        }
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading || googleLoading}
                                className="w-full h-[54px] mt-2 bg-[#182B32] text-[#FAF9F6] rounded-lg text-sm font-semibold tracking-wide hover:bg-[#29434B] transition duration-300 disabled:opacity-60"
                            >
                                {loading ? 'Creating your account...' : 'Create Account'}
                            </button>
                        </form>

                        <p className="text-center text-sm text-[#77736D] mt-7">
                            Already have an account?{' '}
                            <button
                                type="button"
                                onClick={() => navigate('/signup')}
                                className="font-semibold text-[#A66B49] hover:text-[#182B32] transition"
                            >
                                Sign in
                            </button>
                        </p>

                        <p className="text-center text-[10px] text-[#A49D93] mt-9 tracking-wide">
                            © {new Date().getFullYear()} VASTRA. ALL RIGHTS RESERVED.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default Registration;
