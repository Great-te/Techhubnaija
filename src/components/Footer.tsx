import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="mt-16 border-t border-border bg-muted/30">
    <div className="container mx-auto grid gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
      <div className="space-y-4">
        <Link to="/" className="inline-flex items-center gap-2">
          <img src="/favicon.svg" alt="TechHub Naija" className="h-9 w-9" />
          <span className="text-xl font-bold text-foreground">TechHub Naija</span>
        </Link>
        <h3 className="font-semibold">About TechHub Naija</h3>
        <p className="text-sm leading-6 text-muted-foreground">TechHub Naija is a Nigerian technology marketplace connecting people, businesses and creators with useful technology. Explore laptops, smartphones, computers, networking equipment, cameras, studio gear and accessories, with practical guidance to help you choose the right products.</p>
      </div>
      <div className="space-y-3">
        <h3 className="font-semibold">Shop</h3>
        <div className="flex flex-col items-start gap-2 text-sm text-muted-foreground">
          <Link to="/?category=laptops#products">Laptops</Link><Link to="/?category=phones#products">Smartphones</Link>
          <Link to="/?category=computers#products">Desktop computers</Link><Link to="/?category=network#products">Networking equipment</Link>
          <Link to="/?category=streaming#products">Live streaming equipment</Link><Link to="/?category=accessories#products">Accessories</Link>
        </div>
      </div>
      <div className="space-y-3">
        <h3 className="font-semibold">Our services</h3>
        <div className="flex flex-col items-start gap-2 text-sm text-muted-foreground">
          <Link to="/?category=streaming#products">Studio & livestreaming gear</Link><Link to="/?category=network#products">IT and networking solutions</Link>
          <Link to="/?category=accessories#products">Accessories and peripherals</Link><Link to="/privacy-policy">Privacy policy</Link>
          <Link to="/terms">Terms of service</Link><Link to="/cookies">Cookie policy</Link><Link to="/cart">Shopping cart</Link>
        </div>
      </div>
      <div className="space-y-3">
        <h3 className="font-semibold">Contact TechHub Naija</h3>
        <div className="flex items-start gap-3 text-sm text-muted-foreground"><Mail className="mt-0.5 h-4 w-4" /><a href="mailto:greatenterprise05@gmail.com" className="hover:text-primary">greatenterprise05@gmail.com</a></div>
        <div className="flex items-start gap-3 text-sm text-muted-foreground"><Phone className="mt-0.5 h-4 w-4" /><div className="flex flex-col gap-1"><a href="tel:+2348165772892" className="hover:text-primary">+234 816 577 2892</a><a href="https://wa.me/2348165772892" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Chat on WhatsApp</a></div></div>
        <div className="flex items-start gap-3 text-sm text-muted-foreground"><MapPin className="mt-0.5 h-4 w-4" /><span>Serving customers across Nigeria</span></div>
        <a href="mailto:greatenterprise05@gmail.com?subject=TechHub%20Naija%20Enquiry" className="inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">Email our team</a>
      </div>
    </div>
    <div className="border-t border-border px-4 py-5 text-center text-sm text-muted-foreground">
      <p>© 2026 TechHub Naija. All rights reserved.</p>
      <p className="mt-1">Made by <a href="https://greatmediaenterprise.vercel.app/" target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground hover:text-primary">Great Media Enterprise</a></p>
    </div>
  </footer>
);
export default Footer;