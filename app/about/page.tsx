import Image from "next/image"
import Link from "next/link"
import { Award, Clock, Users, Zap } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-aetherion-blue/10 to-aetherion-violet/10 relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
            <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-aetherion-blue/5 rounded-full blur-3xl"></div>
            <div className="absolute top-[60%] -right-[10%] w-[40%] h-[40%] bg-aetherion-violet/5 rounded-full blur-3xl"></div>
          </div>

          <div className="container px-4 md:px-6 relative z-10">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="relative h-12 w-12">
                      <Image
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Aeth%20%281%29.jpg-yWhA0h3HB7eG2n1GkqtErukc3XCJLh.jpeg"
                        alt="AETHERION TECHNOLOGY Logo"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    About AETHERION TECHNOLOGY
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    We are a forward-thinking IT company dedicated to delivering innovative solutions that drive
                    business growth and digital transformation.
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative">
                  <div className="absolute -top-4 -left-4 w-16 h-16 bg-aetherion-blue/20 rounded-full blur-lg"></div>
                  <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-aetherion-violet/20 rounded-full blur-lg"></div>
                  <Image
                    src="/placeholder.svg?height=400&width=600"
                    alt="AETHERION TECHNOLOGY team"
                    width={600}
                    height={400}
                    className="rounded-lg object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 relative overflow-hidden">
          {/* Background image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/placeholder.svg?height=1080&width=1920"
              alt="Office background"
              fill
              className="object-cover opacity-5"
            />
          </div>

          <div className="container px-4 md:px-6 relative z-10">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Story</h2>
              <p className="text-muted-foreground md:text-xl/relaxed">
                Founded by Greenkumar Bisen, AETHERION TECHNOLOGY began with a vision to bridge the gap between
                technology and business needs. What started as a small consulting firm has grown into a comprehensive IT
                solutions provider, helping businesses of all sizes navigate the digital landscape.
              </p>
              <p className="text-muted-foreground md:text-xl/relaxed">
                Our journey has been defined by innovation, dedication, and a relentless pursuit of excellence. We've
                built a team of experts who share our passion for technology and our commitment to delivering
                exceptional results for our clients.
              </p>
            </div>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-aetherion-blue/10 to-aetherion-violet/10">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Values</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  The principles that guide everything we do.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
                  <Zap className="h-10 w-10 text-aetherion-blue mb-2" />
                  <h3 className="text-xl font-bold">Innovation</h3>
                  <p className="text-sm text-muted-foreground">
                    We embrace new technologies and creative solutions to solve complex problems.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
                  <Award className="h-10 w-10 text-aetherion-violet mb-2" />
                  <h3 className="text-xl font-bold">Excellence</h3>
                  <p className="text-sm text-muted-foreground">
                    We strive for excellence in everything we do, from code quality to client service.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
                  <Users className="h-10 w-10 text-aetherion-blue mb-2" />
                  <h3 className="text-xl font-bold">Collaboration</h3>
                  <p className="text-sm text-muted-foreground">
                    We believe in the power of teamwork and partnership with our clients.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
                  <Clock className="h-10 w-10 text-aetherion-violet mb-2" />
                  <h3 className="text-xl font-bold">Reliability</h3>
                  <p className="text-sm text-muted-foreground">We deliver on our promises and stand behind our work.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Leadership Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 relative overflow-hidden">
          {/* Background image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/placeholder.svg?height=1080&width=1920"
              alt="Team background"
              fill
              className="object-cover opacity-5"
            />
          </div>

          <div className="container px-4 md:px-6 relative z-10">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Leadership</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Meet the team driving our vision forward.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 md:grid-cols-3">
              <div className="flex flex-col items-center space-y-4">
                <div className="relative">
                  <div className="absolute -top-2 -left-2 w-8 h-8 bg-aetherion-blue/20 rounded-full blur-md"></div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-aetherion-violet/20 rounded-full blur-md"></div>
                  <Image
                    src="/placeholder.svg?height=300&width=300"
                    alt="Greenkumar Bisen"
                    width={300}
                    height={300}
                    className="rounded-full object-cover aspect-square"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold">Greenkumar Bisen</h3>
                  <p className="text-sm text-aetherion-blue">Founder & CEO</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Visionary leader with over 15 years of experience in the technology industry.
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-center space-y-4">
                <div className="relative">
                  <div className="absolute -top-2 -left-2 w-8 h-8 bg-aetherion-violet/20 rounded-full blur-md"></div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-aetherion-blue/20 rounded-full blur-md"></div>
                  <Image
                    src="/placeholder.svg?height=300&width=300"
                    alt="Team Member"
                    width={300}
                    height={300}
                    className="rounded-full object-cover aspect-square"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold">Jane Smith</h3>
                  <p className="text-sm text-aetherion-violet">CTO</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Technical genius with a passion for innovative solutions and emerging technologies.
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-center space-y-4">
                <div className="relative">
                  <div className="absolute -top-2 -left-2 w-8 h-8 bg-aetherion-blue/20 rounded-full blur-md"></div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-aetherion-violet/20 rounded-full blur-md"></div>
                  <Image
                    src="/placeholder.svg?height=300&width=300"
                    alt="Team Member"
                    width={300}
                    height={300}
                    className="rounded-full object-cover aspect-square"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold">Michael Johnson</h3>
                  <p className="text-sm text-aetherion-blue">Creative Director</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Design expert with an eye for detail and a flair for creating stunning visual experiences.
                  </p>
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
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Ready to Work With Us?</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Let's transform your business with innovative technology solutions.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/contact">
                  <Button size="lg" className="bg-aetherion-blue hover:bg-aetherion-violet">
                    Contact Us
                  </Button>
                </Link>
                <Link href="/services">
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-aetherion-blue hover:bg-aetherion-violet hover:text-white border-aetherion-blue"
                  >
                    Explore Our Services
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

