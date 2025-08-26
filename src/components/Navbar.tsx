'use client'

import Link from 'next/link'
import { useTheme } from '@/context/ThemeContext'

const Navbar = () => {
   const { theme, toggleTheme } = useTheme();
  return (
    <nav className="bg-black text-white py-4 px-8 flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold">
        Romeo Store
      </Link>
      <div className="space-x-6">
        <Link href="/products" className="hover:underline">Products</Link>
        <Link href="/cart" className="hover:underline">Cart</Link>
        <Link href="/about" className="hover:underline">About</Link>
           <button onClick={toggleTheme} className="border px-3 py-1 rounded">
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>
    </nav>
  )
}

export default Navbar
