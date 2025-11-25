import { Link } from 'react-router-dom';
import { GraduationCap, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '../../assets/logo.png';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';

export const Header = () => {
  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/courses', label: 'Courses' },
    { to: '/about', label: 'About Us' },
    { to: '/sponsorship', label: 'Sponsorship' },
    { to: '/news', label: 'News' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full  bg-primary text-primary-foreground">
      <div className="container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl font-heading">
          <img src={logo} alt="Victoria International University of Africa Logo" className="h-16 w-16 object-contain rounded-full" />


          <span className="hidden sm:inline-block">Victoria International University of Africa</span>
          <span className="sm:hidden">VIU</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 font-body">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Button asChild variant="secondary" size="sm">
            <Link to="/courses">Enroll Now</Link>
          </Button>
        </nav>

        {/* Mobile Navigation */}
        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="hover:bg-primary-dark">
              <Menu className="h-5 w-5 text-primary-foreground" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-background">
            <nav className="flex flex-col gap-4 mt-8 font-body">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Button asChild variant="secondary" className="mt-4">
                <Link to="/courses">Enroll Now</Link>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};
