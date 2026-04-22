import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import Image from "next/image"

import { Card, CardContent } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-aetherion-blue/10 to-aetherion-violet/10">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="relative h-12 w-12">
                    <Image
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Aeth%20%281%29.jpg-yWhA0h3HB7eG2n1GkqtErukc3XCJLh.jpeg"
                      alt="AETHERION TECHNOLOGY Logo"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">Contact Us</h1>
                <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl">
                  Get in touch with our team to discuss your project or ask any questions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information Section */}
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tighter">Get in Touch</h2>
                <p className="text-muted-foreground">
                  Fill out the form and our team will get back to you within 24 hours.
                </p>
                <ContactForm />
              </div>
              <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tighter">Contact Information</h2>
                <p className="text-muted-foreground">You can also reach us using the information below.</p>
                <div className="grid gap-4">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <MapPin className="h-6 w-6 text-aetherion-blue mt-1" />
                        <div>
                          <h3 className="font-medium">Our Office</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            123 Tech Street, Innovation Park
                            <br />
                            Bangalore, Karnataka 560001
                            <br />
                            India
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Mail className="h-6 w-6 text-aetherion-violet mt-1" />
                        <div>
                          <h3 className="font-medium">Email Us</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            <Link href="mailto:info@aetheriontech.com" className="hover:text-primary">
                              info@aetheriontech.com
                            </Link>
                          </p>
                          <p className="text-sm text-muted-foreground">
                            <Link href="mailto:support@aetheriontech.com" className="hover:text-primary">
                              support@aetheriontech.com
                            </Link>
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Phone className="h-6 w-6 text-aetherion-blue mt-1" />
                        <div>
                          <h3 className="font-medium">Call Us</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            <Link href="tel:+919876543210" className="hover:text-primary">
                              +91 9876 543 210
                            </Link>
                          </p>
                          <p className="text-sm text-muted-foreground">
                            <Link href="tel:+918765432109" className="hover:text-primary">
                              +91 8765 432 109
                            </Link>
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter">Find Us</h2>
                <p className="max-w-[600px] mx-auto text-muted-foreground">
                  Visit our office to meet our team in person.
                </p>
              </div>
            </div>
            <div className="mt-8 aspect-video w-full overflow-hidden rounded-lg border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9977290124245!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzUnNDAuNiJF!5e0!3m2!1sen!2sin!4v1625661234567!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter">Frequently Asked Questions</h2>
                <p className="max-w-[600px] mx-auto text-muted-foreground">
                  Find answers to common questions about our services.
                </p>
              </div>
            </div>
            <div className="mx-auto mt-8 grid max-w-3xl gap-4">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold">What services does AETHERION TECHNOLOGY offer?</h3>
                  <p className="mt-2 text-muted-foreground">
                    We offer a wide range of services including software development, logo and brochure design, digital
                    marketing, and IT consulting.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold">How long does it take to complete a project?</h3>
                  <p className="mt-2 text-muted-foreground">
                    Project timelines vary depending on the scope and complexity. We provide detailed timelines during
                    the initial consultation phase.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold">Do you offer ongoing support after project completion?</h3>
                  <p className="mt-2 text-muted-foreground">
                    Yes, we offer various support and maintenance packages to ensure your software and systems continue
                    to run smoothly.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold">How do I request a quote for my project?</h3>
                  <p className="mt-2 text-muted-foreground">
                    You can request a quote by filling out the contact form on this page or by calling us directly.
                    We'll schedule a consultation to discuss your needs.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

