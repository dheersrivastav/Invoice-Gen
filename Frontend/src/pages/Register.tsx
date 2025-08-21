import { Link, useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import api from '../client'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'
import Slider from '../components/Slider'
import { useState } from 'react'
import Navbar from '../components/Navbar'

export default function Register() {
    const nav = useNavigate()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const register = useMutation({
        mutationFn: async () => {
            const payload = { name: name.trim(), email: email.trim(), password }
            const { data } = await api.post('/api/auth/register', payload)
            return data
        },
        onSuccess: () => nav('/'),
        onError: (err: any) => {
            const msg = err?.response?.data?.error || 'Registration failed'
            alert(msg)
        }
    })

    const handleRegister = () => {
        const emailNorm = email.trim()
        if (!name.trim()) return alert('Please enter your name')
        if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(emailNorm)) return alert('Please enter a valid email')
        if (!password || password.length < 6) return alert('Password must be at least 6 characters')
        register.mutate()
    }

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-gradient-to-br to-black px-4 sm:px-6">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,#CCF575_0%,transparent_40%)] opacity-30 pointer-events-none"></div>

                {/* Mobile slider - shows above form */}
                <div className="block md:hidden relative h-64 sm:h-80 mb-6 mt-6">
                    <Slider />
                </div>

                {/* Header */}

                <div className="grid md:grid-cols-2 gap-6 sm:gap-8">

                    <div className="flex items-center">
                        <div className="w-full max-w-md mx-auto my-10 sm:my-28">
                            <h1 className="text-2xl sm:text-4xl font-bold mb-3 text-white">Sign up to begin journey</h1>
                            <p className="text-gray-400 mb-8 text-sm">
                                This is basic signup page which is used for levitation assignment purpose.
                            </p>

                            <div className="space-y-5">
                                <div>
                                    <label className="text-gray-300 text-sm block mb-2">Enter your name</label>
                                    <input
                                        type="text"
                                        placeholder="Enter First ID"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-gray-800/70 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gray-500 transition-all"
                                    />
                                    <p className="text-gray-500 text-xs mt-1">This name will be displayed with your inquiry</p>
                                </div>

                                <div>
                                    <label className="text-gray-300 text-sm block mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="Enter Email ID"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-gray-800/70 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gray-500 transition-all"
                                    />
                                    <p className="text-gray-500 text-xs mt-1">This email will be displayed with your inquiry</p>
                                </div>

                                <div>
                                    <label className="text-gray-300 text-sm block mb-2">Password</label>
                                    <input
                                        type="password"
                                        placeholder="Enter the Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-gray-800/70 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gray-500 transition-all"
                                    />
                                    <p className="text-gray-500 text-xs mt-1">Any further updates will be forwarded on this Email ID</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 sm:gap-6 mt-6 sm:mt-8">
                                <button
                                    onClick={handleRegister}
                                    disabled={register.isPending}
                                    className="bg-[#303030]  disabled:opacity-50 text-[#CCF575] font-semibold px-5 sm:px-6 py-2 rounded-lg transition-all text-sm sm:text-base"
                                >
                                    {register.isPending ? 'Registering...' : 'Register'}
                                </button>
                                <Link to="/" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Already have account ?
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Desktop slider - shows on right side */}
                    <div className="hidden md:flex items-center justify-center mt-4 md:mt-10 md:-mr-10">
                        <Slider />
                    </div>
                </div>

            </div>

        </>

    )
}