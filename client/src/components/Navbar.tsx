import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Bus, User, LogOut, Ticket } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [location, setLocation] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Check for logged in user in local storage
    const storedUser = localStorage.getItem("voyage_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, [location]); // Re-check on route change

  const handleLogout = () => {
    localStorage.removeItem("voyage_user");
    setUser(null);
    setLocation("/");
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/90 backdrop-blur-md shadow-sm border-b"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground group-hover:scale-105 transition-transform duration-300 shadow-lg shadow-primary/20">
              <Bus size={24} />
            </div>
            <span className={`text-2xl font-bold tracking-tight ${isScrolled ? 'text-foreground' : 'text-white drop-shadow-md'}`}>
              Travelex
            </span>
          </a>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/">
            <a className={`text-sm font-medium transition-colors hover:text-primary ${isScrolled ? 'text-muted-foreground' : 'text-white/90 hover:text-white'}`}>Home</a>
          </Link>
          <Link href="/about">
            <a className={`text-sm font-medium transition-colors hover:text-primary ${isScrolled ? 'text-muted-foreground' : 'text-white/90 hover:text-white'}`}>About Us</a>
          </Link>
          <Link href="/contact">
            <a className={`text-sm font-medium transition-colors hover:text-primary ${isScrolled ? 'text-muted-foreground' : 'text-white/90 hover:text-white'}`}>Contact</a>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <Link href="/bookings">
                <Button variant={isScrolled ? "outline" : "secondary"} size="sm" className="hidden sm:flex gap-2">
                  <Ticket size={16} />
                  My Bookings
                </Button>
              </Link>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${isScrolled ? 'bg-primary/10 text-primary' : 'bg-white/20 text-white backdrop-blur-sm'}`}>
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className={`text-sm font-medium hidden md:block ${isScrolled ? 'text-foreground' : 'text-white'}`}>
                  {user.name}
                </span>
              </div>
              <Button variant="ghost" size="icon" onClick={handleLogout} className={isScrolled ? '' : 'text-white hover:text-white hover:bg-white/20'}>
                <LogOut size={18} />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button variant={isScrolled ? "ghost" : "secondary"} className={isScrolled ? '' : 'bg-white/20 text-white hover:bg-white/30 hover:text-white backdrop-blur-sm border-0'}>
                  Log In
                </Button>
              </Link>
              <Link href="/signup">
                <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-md shadow-secondary/20">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}