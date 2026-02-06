import { useState } from 'react';
import { Phone, Mail, MapPin, Menu, X, Upload } from 'lucide-react';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetAllPhotos, useGetCallerUserRole } from './hooks/useQueries';
import GalleryGrid from './components/GalleryGrid';
import ImageLightbox from './components/ImageLightbox';
import AdminPhotoManager from './components/AdminPhotoManager';
import { UserRole } from './backend';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const { data: userRole } = useGetCallerUserRole();
  const { data: photos = [], isLoading: photosLoading } = useGetAllPhotos();

  const isAuthenticated = !!identity;
  const isAdmin = userRole === UserRole.admin;

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const handleAuthClick = async () => {
    if (isAuthenticated) {
      await clear();
      setShowAdminPanel(false);
    } else {
      await login();
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-4">
              <img 
                src="/assets/generated/om-steel-logo.dim_512x512.png" 
                alt="Om Steel Fabrication" 
                className="h-12 w-12 object-contain"
              />
              <div>
                <h1 className="text-xl font-bold tracking-tight">Om Steel Fabrication</h1>
                <p className="text-xs text-muted-foreground">Since 1985</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('home')} className="text-sm font-medium hover:text-accent transition-colors">
                Home
              </button>
              <button onClick={() => scrollToSection('services')} className="text-sm font-medium hover:text-accent transition-colors">
                Services
              </button>
              <button onClick={() => scrollToSection('gallery')} className="text-sm font-medium hover:text-accent transition-colors">
                Gallery
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-sm font-medium hover:text-accent transition-colors">
                Contact
              </button>
              {isAdmin && (
                <button 
                  onClick={() => setShowAdminPanel(!showAdminPanel)}
                  className="flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground rounded-md text-sm font-medium hover:bg-accent/90 transition-colors"
                >
                  <Upload className="h-4 w-4" />
                  Manage
                </button>
              )}
              <button
                onClick={handleAuthClick}
                disabled={loginStatus === 'logging-in'}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                {loginStatus === 'logging-in' ? 'Loading...' : isAuthenticated ? 'Logout' : 'Admin Login'}
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden py-4 border-t border-border">
              <div className="flex flex-col gap-4">
                <button onClick={() => scrollToSection('home')} className="text-sm font-medium hover:text-accent transition-colors text-left">
                  Home
                </button>
                <button onClick={() => scrollToSection('services')} className="text-sm font-medium hover:text-accent transition-colors text-left">
                  Services
                </button>
                <button onClick={() => scrollToSection('gallery')} className="text-sm font-medium hover:text-accent transition-colors text-left">
                  Gallery
                </button>
                <button onClick={() => scrollToSection('contact')} className="text-sm font-medium hover:text-accent transition-colors text-left">
                  Contact
                </button>
                {isAdmin && (
                  <button 
                    onClick={() => { setShowAdminPanel(!showAdminPanel); setMobileMenuOpen(false); }}
                    className="flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground rounded-md text-sm font-medium hover:bg-accent/90 transition-colors"
                  >
                    <Upload className="h-4 w-4" />
                    Manage Photos
                  </button>
                )}
                <button
                  onClick={handleAuthClick}
                  disabled={loginStatus === 'logging-in'}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                  {loginStatus === 'logging-in' ? 'Loading...' : isAuthenticated ? 'Logout' : 'Admin Login'}
                </button>
              </div>
            </nav>
          )}
        </div>
      </header>

      <main className="pt-20">
        {/* Hero Section */}
        <section id="home" className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="/assets/generated/om-steel-hero.dim_1600x600.png" 
              alt="Steel Fabrication" 
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
          </div>
          
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              Om Steel Fabrication <span className="text-accent">&</span> Facade
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground mb-4 font-light">
              Excellence in Exterior Designing & Architectural Works
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Trusted Since 1985
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:8810306329"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-accent-foreground rounded-lg text-lg font-semibold hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl"
              >
                <Phone className="h-5 w-5" />
                Call Now
              </a>
              <button 
                onClick={() => scrollToSection('gallery')}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg text-lg font-semibold hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl"
              >
                View Gallery
              </button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-3xl md:text-4xl font-bold mb-6">Our Expertise</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With over three decades of experience since 1985, Om Steel Fabrication and Facade specializes in 
                exterior designing and architectural works. We deliver premium quality steel fabrication and facade 
                solutions that combine durability, aesthetics, and precision engineering.
              </p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20">
          <div className="container mx-auto px-4">
            <h3 className="text-3xl md:text-4xl font-bold mb-12 text-center">Our Services</h3>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
              <div className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors">
                <h4 className="text-xl font-semibold mb-4 text-accent">Facade Solutions</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>ACP Cladding</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>HPL Cladding</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Exterior Elevation Designing</span>
                  </li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors">
                <h4 className="text-xl font-semibold mb-4 text-accent">Architectural Works</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Pergola Designing & Fabrication</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>CNC Design</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Custom Architectural Solutions</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-8 max-w-5xl mx-auto">
              <h4 className="text-xl font-semibold mb-6 text-accent">Steel & MS Fabrication</h4>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="text-accent">•</span>
                  <span>Gates</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="text-accent">•</span>
                  <span>Grills</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="text-accent">•</span>
                  <span>Railings</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="text-accent">•</span>
                  <span>Rolling Shutters</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="text-accent">•</span>
                  <span>Metro Sheets</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="text-accent">•</span>
                  <span>Fiber Sheds</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="text-accent">•</span>
                  <span>PVD Coating</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="text-accent">•</span>
                  <span>Deco Coating</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Admin Panel */}
        {showAdminPanel && isAdmin && (
          <section className="py-12 bg-accent/10">
            <div className="container mx-auto px-4">
              <AdminPhotoManager onClose={() => setShowAdminPanel(false)} />
            </div>
          </section>
        )}

        {/* Gallery Section */}
        <section id="gallery" className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <h3 className="text-3xl md:text-4xl font-bold mb-12 text-center">Our Work</h3>
            
            {photosLoading ? (
              <div className="text-center py-12">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-accent border-r-transparent"></div>
                <p className="mt-4 text-muted-foreground">Loading gallery...</p>
              </div>
            ) : photos.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">
                  Our portfolio gallery is coming soon. Check back to see our latest projects.
                </p>
              </div>
            ) : (
              <GalleryGrid photos={photos} onImageClick={setSelectedImageUrl} />
            )}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20">
          <div className="container mx-auto px-4">
            <h3 className="text-3xl md:text-4xl font-bold mb-12 text-center">Get In Touch</h3>
            
            <div className="max-w-2xl mx-auto">
              <div className="bg-card border border-border rounded-lg p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <Phone className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Phone</h4>
                    <a 
                      href="tel:8810306329" 
                      className="text-muted-foreground hover:text-accent transition-colors"
                    >
                      +91 8810306329
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <MapPin className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Address</h4>
                    <p className="text-muted-foreground">
                      C-209, Double Storey<br />
                      Tagore Garden Extn<br />
                      Near Gaonwala Chowk<br />
                      New Delhi – 110027
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <Mail className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Contact Person</h4>
                    <p className="text-muted-foreground">Shashi Gupta</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-4">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2026. Built with ❤️ using <a href="https://caffeine.ai" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">caffeine.ai</a></p>
          </div>
        </div>
      </footer>

      {/* Image Lightbox */}
      {selectedImageUrl && (
        <ImageLightbox 
          imageUrl={selectedImageUrl} 
          onClose={() => setSelectedImageUrl(null)} 
        />
      )}
    </div>
  );
}
