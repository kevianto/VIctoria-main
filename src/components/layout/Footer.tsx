import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-gray-800 text-white mt-auto">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 font-bold text-lg font-heading">
              <GraduationCap className="h-6 w-6 text-primary" />
              <span>Victoria International University of Africa</span>
            </Link>
            <p className="text-sm text-muted-foreground font-body">
              Empowering students with quality education and skills for the future.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-sm font-heading">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground font-body">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-primary transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-primary transition-colors">
                  News
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
         

          {/* Programs */}
          <div className="space-y-4">
            <h3 className="font-semibold text-sm font-heading">Programs</h3>
            <ul className="space-y-2 text-sm text-muted-foreground font-body">
              <li>Computer Science</li>
              <li>Web Development</li>
              <li>Data Science</li>
              <li>Mobile Development</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-sm font-heading">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground font-body">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@viu.ac.ke</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+254 700 000 000</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Nairobi, Kenya</span>
              </li>
            </ul>
          </div>
        </div>

        <div className=" mt-8 pt-8 text-center text-sm text-muted-foreground font-body">

          <p>&copy; {new Date().getFullYear()} Victoria International University of Africa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
