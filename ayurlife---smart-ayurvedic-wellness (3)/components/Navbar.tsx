
import React, { useState } from 'react';
import { ViewState, UserRole } from '../types';
import { Menu, X, Leaf, Activity, User, Stethoscope, Search, ShoppingBag, LayoutDashboard } from 'lucide-react';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  role: UserRole;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView, role }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavItem = ({ view, label, icon: Icon }: { view: ViewState; label: string; icon: any }) => (
    <button
      onClick={() => {
        setView(view);
        setIsMobileMenuOpen(false);
      }}
      className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
        currentView === view
          ? 'bg-ayur-primary text-white'
          : 'text-ayur-dark hover:bg-ayur-light'
      }`}
    >
      <Icon size={18} />
      <span className="font-sans font-medium">{label}</span>
    </button>
  );

  return (
    <nav className="sticky top-0 z-50 bg-ayur-base/90 backdrop-blur-md shadow-sm border-b border-ayur-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => setView(role === UserRole.DOCTOR ? ViewState.DOCTOR_DASHBOARD : ViewState.HOME)}>
            <Leaf className="h-8 w-8 text-ayur-primary mr-2" />
            <span className="font-serif text-2xl font-bold text-ayur-primary tracking-tight">AyurLife</span>
          </div>

          <div className="hidden md:flex items-center space-x-2">
            {role === UserRole.PATIENT ? (
              <>
                <NavItem view={ViewState.HOME} label="Home" icon={Leaf} />
                <NavItem view={ViewState.QUIZ} label="Dosha Quiz" icon={Activity} />
                <NavItem view={ViewState.DOCTORS} label="Find Doctors" icon={Search} />
                <NavItem view={ViewState.MEDICINE_SHOP} label="Shop" icon={ShoppingBag} />
              </>
            ) : (
              <>
                <NavItem view={ViewState.DOCTOR_DASHBOARD} label="Dashboard" icon={LayoutDashboard} />
                <NavItem view={ViewState.MEDICINE_SHOP} label="Medicines" icon={ShoppingBag} />
              </>
            )}
            <div className="w-px h-6 bg-gray-200 mx-2"></div>
            <NavItem view={ViewState.PROFILE} label="Profile" icon={User} />
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-ayur-primary hover:text-ayur-dark p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-ayur-secondary/20 p-4 space-y-2 shadow-lg">
          {role === UserRole.PATIENT ? (
            <>
              <NavItem view={ViewState.HOME} label="Home" icon={Leaf} />
              <NavItem view={ViewState.QUIZ} label="Dosha Quiz" icon={Activity} />
              <NavItem view={ViewState.DOCTORS} label="Find Doctors" icon={Search} />
              <NavItem view={ViewState.MEDICINE_SHOP} label="Shop" icon={ShoppingBag} />
            </>
          ) : (
            <>
              <NavItem view={ViewState.DOCTOR_DASHBOARD} label="Dashboard" icon={LayoutDashboard} />
              <NavItem view={ViewState.MEDICINE_SHOP} label="Medicines" icon={ShoppingBag} />
            </>
          )}
          <NavItem view={ViewState.PROFILE} label="Profile" icon={User} />
        </div>
      )}
    </nav>
  );
};

export default Navbar;
