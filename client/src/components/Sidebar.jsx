import { Protect, useClerk, useUser } from '@clerk/clerk-react'
import { 
  Eraser, 
  FileText, 
  Hash, 
  House, 
  Image, 
  Scissors, 
  SquarePen, 
  User, 
  Users, 
  LogOut,
  Crown,
  Settings,
  X 
} from 'lucide-react'
import React from 'react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/ai', label: 'Dashboard', Icon: House },
  { to: '/ai/write-article', label: 'Write Article', Icon: SquarePen },
  { to: '/ai/blog-titles', label: 'Blog Titles', Icon: Hash },
  { to: '/ai/generate-images', label: 'Generate Images', Icon: Image },
  { to: '/ai/remove-background', label: 'Remove Background', Icon: Eraser },
  { to: '/ai/remove-object', label: 'Remove Object', Icon: Scissors },
  { to: '/ai/review-resume', label: 'Review Resume', Icon: FileText },
  { to: '/ai/community', label: 'Community', Icon: Users },
]

const Sidebar = ({ sidebar, setSidebar }) => {
  const { user, isLoaded } = useUser()
  const { signOut, openUserProfile } = useClerk()

  if (!isLoaded) {
    return (
      <div className="w-60 bg-white border-r border-gray-200 flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className={`w-60 bg-white border-r border-gray-200 flex flex-col h-full max-sm:absolute max-sm:top-0 max-sm:bottom-0 max-sm:z-50 ${sidebar ? 'translate-x-0' : 'max-sm:-translate-x-full'} transition-all duration-300 ease-in-out shadow-lg max-sm:shadow-2xl`}>
      
      {/* Mobile Close Button */}
      <div className="sm:hidden flex justify-end p-4">
        <button 
          onClick={() => setSidebar(false)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
        >
          <X size={20} className="text-gray-600" />
        </button>
      </div>

      {/* User Profile Section */}
      <div className="px-6 py-8 border-b border-gray-100">
        <div className="flex flex-col items-center text-center">
          {user?.imageUrl ? (
            <div className="relative">
              <img 
                src={user.imageUrl} 
                alt="User avatar" 
                className="w-20 h-20 rounded-full mx-auto border-4 border-gray-100 shadow-md" 
              />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
          ) : (
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
              {(user?.firstName || user?.fullName || 'U').charAt(0).toUpperCase()}
            </div>
          )}
          
          <h2 className="mt-4 text-lg font-semibold text-gray-900 truncate w-full">
            {user?.fullName || user?.firstName || 'Welcome User'}
          </h2>
          
          <p className="text-sm text-gray-500 mt-1">
            {user?.primaryEmailAddress?.emailAddress || 'user@example.com'}
          </p>

          {/* Plan Badge */}
          <div className="mt-3">
            <Protect 
              plan="premium" 
              fallback={
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                  Free Plan
                </span>
              }
            >
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-yellow-400 to-orange-500 text-white">
                <Crown size={12} />
                Premium
              </span>
            </Protect>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-6 overflow-y-auto">
        <div className="space-y-1">
          {navItems.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/ai'}
              onClick={() => setSidebar(false)}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border-l-4 border-blue-600 shadow-sm'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 hover:translate-x-1'
                }`
              }
            >
              <Icon 
                size={20} 
                className={`transition-all duration-200 ${
                  ({ isActive }) => isActive ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-700'
                }`} 
              />
              <span className="font-medium">{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-gray-100 bg-gray-50/50">
        <div className="space-y-2">
          
          {/* Profile Button */}
          <button
            onClick={() => openUserProfile()}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-white hover:text-gray-900 hover:shadow-sm transition-all duration-200 group"
          >
            <Settings size={18} className="text-gray-500 group-hover:text-gray-700 transition-colors duration-200" />
            <span>Account Settings</span>
          </button>

          {/* Upgrade Button (for free users) */}
          <Protect 
            plan="premium" 
            fallback={
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-sm hover:shadow-md">
                <Crown size={18} />
                <span>Upgrade to Premium</span>
              </button>
            }
          >
            <div></div>
          </Protect>

          {/* Sign Out Button */}
          <button
            onClick={() => signOut()}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 hover:text-red-700 transition-all duration-200 group"
          >
            <LogOut size={18} className="text-red-500 group-hover:text-red-600 transition-colors duration-200" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Footer */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-400 text-center">
            © 2025 AI Platform
          </p>
        </div>
      </div>
    </div>
  )
}

export default Sidebar