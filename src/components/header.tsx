import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Menu, X, MapPin, Compass, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { MotionButton } from "@/components/ui/motion-button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSignOut = async () => {
    try {
      await signOut();
      toast({
        title: "Signed out successfully",
        description: "Come back soon!",
      });
      navigate('/');
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to sign out",
        variant: "destructive",
      });
    }
  };

  const navigationItems = [
    { name: "Home", href: "#home" },
    { name: "Destinations", href: "#destinations" },
    { name: "Features", href: "#features" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const [searchResults, setSearchResults] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isSearchDialogOpen, setIsSearchDialogOpen] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearching(true);
      setIsSearchDialogOpen(true);
      try {
        const { data, error } = await supabase.functions.invoke('destination-info', {
          body: { destination: searchQuery }
        });
        
        if (error) throw error;
        setSearchResults(data.info);
      } catch (error) {
        console.error('Error searching:', error);
        toast({
          title: "Search Error",
          description: "Unable to fetch information. Please try again.",
          variant: "destructive",
        });
        setIsSearchDialogOpen(false);
      } finally {
        setIsSearching(false);
      }
    }
  };

  const closeSearchDialog = () => {
    setIsSearchDialogOpen(false);
    setSearchResults(null);
    setSearchQuery("");
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-b border-wanderlust-gold/20 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-10 h-10 bg-gradient-accent rounded-lg flex items-center justify-center shadow-lg">
                <Compass className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-wanderlust-gold to-wanderlust-purple bg-clip-text text-transparent">
                Wanderland
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navigationItems.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                whileHover={{ scale: 1.05 }}
                className="text-foreground/80 hover:text-wanderlust-gold transition-colors font-medium"
              >
                {item.name}
              </motion.a>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="hidden md:block relative">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-foreground/60" />
              <Input
                type="text"
                placeholder="Search destinations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-64 bg-wanderlust-surface border-wanderlust-gold/30 focus:border-wanderlust-gold text-foreground placeholder:text-foreground/60"
              />
            </form>
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm text-foreground/80">
                  Welcome, {user.email}
                </span>
                <MotionButton 
                  variant="outline" 
                  size="sm"
                  onClick={handleSignOut}
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </MotionButton>
              </div>
            ) : (
              <MotionButton variant="outline" size="sm" onClick={() => navigate('/auth')}>
                Login / Sign Up
              </MotionButton>
            )}
          </div>

          {/* Mobile Menu Button */}
          <MotionButton
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </MotionButton>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{
            height: isMenuOpen ? "auto" : 0,
            opacity: isMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="lg:hidden overflow-hidden"
        >
          <div className="pt-4 pb-2 space-y-4">
            {/* Mobile Search */}
            <div className="md:hidden">
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-foreground/60" />
                <Input
                  type="text"
                  placeholder="Search destinations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full bg-wanderlust-surface border-wanderlust-gold/30 focus:border-wanderlust-gold"
                />
              </form>
            </div>

            {/* Mobile Navigation */}
            <nav className="space-y-2">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block text-foreground/80 hover:text-wanderlust-gold transition-colors font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </nav>

            {/* Mobile CTA Buttons */}
            <div className="flex flex-col gap-2 pt-2">
              {user ? (
                <div className="flex flex-col gap-4">
                  <div className="text-sm text-foreground/80 text-center">
                    Welcome, {user.email}
                  </div>
                  <MotionButton 
                    variant="outline" 
                    className="w-full"
                    onClick={handleSignOut}
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </MotionButton>
                </div>
              ) : (
                <MotionButton variant="outline" className="w-full" onClick={() => navigate('/auth')}>
                  Login / Sign Up
                </MotionButton>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Search Results Dialog - Full Screen */}
      <Dialog open={isSearchDialogOpen} onOpenChange={setIsSearchDialogOpen}>
        <DialogContent className="max-w-[95vw] w-full h-[95vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-wanderlust-gold to-wanderlust-purple bg-clip-text text-transparent">
              {searchQuery}
            </DialogTitle>
          </DialogHeader>
          {isSearching ? (
            <div className="flex items-center justify-center py-24">
              <div className="flex flex-col items-center gap-4">
                <div className="animate-spin w-16 h-16 border-4 border-wanderlust-gold border-t-transparent rounded-full"></div>
                <p className="text-lg text-foreground/60">Discovering amazing places...</p>
              </div>
            </div>
          ) : searchResults ? (
            <div className="prose prose-lg max-w-none py-6">
              <div className="text-foreground/80 leading-relaxed whitespace-pre-line space-y-6">
                {searchResults.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} className="text-lg leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </motion.header>
  );
};

export default Header;