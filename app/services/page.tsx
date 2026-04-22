import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Code, Database, Globe, Layers, Palette, PenTool, Smartphone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function ServicesPage() {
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
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">Our Services</h1>
                <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl">
                  Comprehensive IT solutions tailored to your business needs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Software Development Section */}
        <section id="software" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="space-y-4">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Software Development</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Custom Software Solutions
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed">
                  We build custom software solutions that streamline your business processes, improve efficiency, and
                  drive growth.
                </p>
                <ul className="grid gap-3">
                  <li className="flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 text-aetherion-blue" />
                    <span>Web Application Development</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 text-aetherion-blue" />
                    <span>Mobile App Development</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 text-aetherion-blue" />
                    <span>Enterprise Software Solutions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 text-aetherion-blue" />
                    <span>API Development & Integration</span>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4">
                  <Card className="group relative overflow-hidden transition-all hover:shadow-lg">
                    <CardHeader className="p-6">
                      <Code className="h-10 w-10 mb-2 text-aetherion-blue" />
                      <CardTitle>Web Development</CardTitle>
                      <CardDescription>Responsive websites and web applications.</CardDescription>
                    </CardHeader>
                  </Card>
                  <Card className="group relative overflow-hidden transition-all hover:shadow-lg">
                    <CardHeader className="p-6">
                      <Smartphone className="h-10 w-10 mb-2 text-aetherion-violet" />
                      <CardTitle>Mobile Apps</CardTitle>
                      <CardDescription>Native and cross-platform mobile applications.</CardDescription>
                    </CardHeader>
                  </Card>
                  <Card className="group relative overflow-hidden transition-all hover:shadow-lg">
                    <CardHeader className="p-6">
                      <Database className="h-10 w-10 mb-2 text-aetherion-blue" />
                      <CardTitle>Database Design</CardTitle>
                      <CardDescription>Efficient and scalable database solutions.</CardDescription>
                    </CardHeader>
                  </Card>
                  <Card className="group relative overflow-hidden transition-all hover:shadow-lg">
                    <CardHeader className="p-6">
                      <Layers className="h-10 w-10 mb-2 text-aetherion-violet" />
                      <CardTitle>API Integration</CardTitle>
                      <CardDescription>Seamless integration with third-party services.</CardDescription>
                    </CardHeader>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Design Services Section */}
        <section
          id="design"
          className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-aetherion-blue/10 to-aetherion-violet/10"
        >
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="flex items-center justify-center order-2 lg:order-1">
                <Image
                  src="/placeholder.svg?height=400&width=600"
                  alt="Design Services"
                  width={600}
                  height={400}
                  className="rounded-lg object-cover"
                />
              </div>
              <div className="space-y-4 order-1 lg:order-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Design Services</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Creative Design Solutions
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed">
                  Our design team creates stunning visuals that communicate your brand message effectively and leave a
                  lasting impression.
                </p>
                <ul className="grid gap-3">
                  <li className="flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 text-aetherion-blue" />
                    <span>Logo Design</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 text-aetherion-violet" />
                    <span>Brochure Design</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 text-aetherion-blue" />
                    <span>UI/UX Design</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 text-aetherion-violet" />
                    <span>Brand Identity Development</span>
                  </li>
                </ul>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link href="/portfolio">
                    <Button className="bg-aetherion-blue hover:bg-aetherion-violet">View Our Portfolio</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Digital Marketing Section */}
        <section id="marketing" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="space-y-4">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Digital Marketing</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Grow Your Online Presence
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed">
                  Our digital marketing strategies help you reach your target audience, increase brand awareness, and
                  drive conversions.
                </p>
                <ul className="grid gap-3">
                  <li className="flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 text-aetherion-blue" />
                    <span>Search Engine Optimization (SEO)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 text-aetherion-violet" />
                    <span>Social Media Marketing</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 text-aetherion-blue" />
                    <span>Content Marketing</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 text-aetherion-violet" />
                    <span>Email Marketing Campaigns</span>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4">
                  <Card className="group relative overflow-hidden transition-all hover:shadow-lg">
                    <CardHeader className="p-6">
                      <Globe className="h-10 w-10 mb-2 text-aetherion-blue" />
                      <CardTitle>SEO</CardTitle>
                      <CardDescription>Improve your search engine rankings.</CardDescription>
                    </CardHeader>
                  </Card>
                  <Card className="group relative overflow-hidden transition-all hover:shadow-lg">
                    <CardHeader className="p-6">
                      <PenTool className="h-10 w-10 mb-2 text-aetherion-violet" />
                      <CardTitle>Content</CardTitle>
                      <CardDescription>Engaging content that converts.</CardDescription>
                    </CardHeader>
                  </Card>
                  <Card className="group relative overflow-hidden transition-all hover:shadow-lg">
                    <CardHeader className="p-6">
                      <Palette className="h-10 w-10 mb-2 text-aetherion-blue" />
                      <CardTitle>Social Media</CardTitle>
                      <CardDescription>Build your brand on social platforms.</CardDescription>
                    </CardHeader>
                  </Card>
                  <Card className="group relative overflow-hidden transition-all hover:shadow-lg">
                    <CardHeader className="p-6">
                      <Layers className="h-10 w-10 mb-2 text-aetherion-violet" />
                      <CardTitle>Analytics</CardTitle>
                      <CardDescription>Data-driven marketing strategies.</CardDescription>
                    </CardHeader>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-aetherion-blue/10 to-aetherion-violet/10">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Ready to Get Started?</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Contact us today to discuss your project and how we can help you achieve your business goals.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/contact">
                  <Button className="bg-aetherion-blue hover:bg-aetherion-violet" size="lg">
                    Contact Us
                  </Button>
                </Link>
                <Link href="/portfolio">
                  <Button
                    variant="outline"
                    className="text-aetherion-blue hover:bg-aetherion-violet hover:text-white"
                    size="lg"
                  >
                    View Our Work
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

