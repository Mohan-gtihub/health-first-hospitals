import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { Logo } from "./logo";
import { Separator } from "./ui/separator";

export function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground">
              Providing compassionate, high-quality healthcare for our community. Your health is our first priority.
            </p>
            <div className="flex space-x-4">
              <Link href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary"><Facebook /></Link>
              <Link href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
              <Link href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary"><Linkedin /></Link>
              <Link href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary"><Instagram /></Link>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground">Navigation</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary">Services</Link></li>
              <li><Link href="/doctors" className="text-sm text-muted-foreground hover:text-primary">Find a Doctor</Link></li>
              <li><Link href="/patients" className="text-sm text-muted-foreground hover:text-primary">For Patients</Link></li>
              <li><Link href="/blog" className="text-sm text-muted-foreground hover:text-primary">Blog</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground">Patient Resources</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Billing &amp; Insurance</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Medical Records</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Visitor Policy</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Find a Location</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground">Contact Us</h3>
            <address className="mt-4 space-y-2 text-sm text-muted-foreground not-italic">
              <p>Health First Hospitals<br/>123 Health St, Wellness City, 12345</p>
              <p>Appointments: <a href="tel:1234567890" className="hover:text-primary">123-456-7890</a></p>
              <p>General Inquiry: <a href="tel:0987654321" className="hover:text-primary">098-765-4321</a></p>
              <p>Emergency: <a href="tel:1112223333" className="hover:text-primary">111-222-3333</a></p>
              <p>Email: <a href="mailto:contact@healthfirst.com" className="hover:text-primary">contact@healthfirst.com</a></p>
            </address>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col items-center justify-between text-sm text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Health First Hospitals. All Rights Reserved.</p>
          <div className="mt-4 flex space-x-4 sm:mt-0">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
