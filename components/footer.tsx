import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="w-full border-t bg-background py-12">
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="relative h-8 w-8">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Aeth%20%281%29.jpg-yWhA0h3HB7eG2n1GkqtErukc3XCJLh.jpeg"
                  alt="AETHERION TECHNOLOGY Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-lg font-bold tracking-tight">AETHERION TECHNOLOGY</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Innovative software solutions and digital services for businesses of all sizes.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-muted-foreground hover:text-aetherion-blue">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-aetherion-blue">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-aetherion-blue">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-aetherion-violet">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-base font-medium">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-aetherion-blue">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-muted-foreground hover:text-aetherion-blue">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-muted-foreground hover:text-aetherion-blue">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-aetherion-blue">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-base font-medium">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services#software" className="text-muted-foreground hover:text-aetherion-violet">
                  Software Development
                </Link>
              </li>
              <li>
                <Link href="/services#design" className="text-muted-foreground hover:text-aetherion-violet">
                  Logo & Brochure Design
                </Link>
              </li>
              <li>
                <Link href="/services#marketing" className="text-muted-foreground hover:text-aetherion-violet">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link href="/services#consulting" className="text-muted-foreground hover:text-aetherion-violet">
                  IT Consulting
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-base font-medium">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-aetherion-blue">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-aetherion-blue">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-muted-foreground hover:text-aetherion-blue">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} AETHERION TECHNOLOGY. All rights reserved. Founded by Greenkumar Bisen.
          </p>
        </div>
      </div>
    </footer>
  )
}

