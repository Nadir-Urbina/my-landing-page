import type { Testimonial, Event, Book, Mission, Ministry } from '@/types/sanity'
import { MainNav } from '@/components/MainNav'
import { CarouselWrapper } from '@/components/CarouselWrapper'
import { getTestimonials, getUpcomingEvents, getFeaturedBooks, getMissions, getPosts, getMinistryLife } from '@/lib/sanity.client'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Clock, ArrowRight } from 'lucide-react'
import { Montserrat, Inter } from 'next/font/google'
import { CarouselItem } from "@/components/ui/carousel"
import { FallbackImage } from '@/components/ui/fallback-image'
import { TrackableLink } from '@/components/TrackableLink'
import { TestimonialCard } from '@/components/testimonial-card'
import { MinistryCard } from '@/components/ministry-card'
import { EventCard } from '@/components/event-card'
import { MissionCard } from '@/components/mission-card'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
})
const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
})

// Revalidate every hour (3600 seconds) - improves performance while keeping content fresh
export const revalidate = 3600

export default async function LandingPage() {
  // Fetch data
  const testimonials = await getTestimonials()
  const upcomingEvents = await getUpcomingEvents()
  const featuredBooks = await getFeaturedBooks()
  const missions = await getMissions()
  const blogPosts = await getPosts()
  const ministryItems = await getMinistryLife() || []

  // Show a sliver of the next card, but only when there is actually a next card
  const carouselItemClass = (count: number) =>
    `pl-6 basis-[88%] sm:basis-[60%] md:basis-[45%] ${count > 3 ? 'lg:basis-[30%]' : 'lg:basis-1/3'}`

  return (
    <div className={`flex flex-col min-h-screen ${inter.className}`}>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/600">
        <MainNav />
      </header>
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center justify-center py-24">
          <Image
            src="/drJosh/heroImage.png"
            alt="Dr. Joshua Todd speaking on stage with artistic backdrop"
            fill
            className="absolute inset-0 object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 text-center text-white pt-20 px-4 sm:px-0">
            <h1 className={`text-4xl font-bold sm:text-5xl md:text-6xl lg:text-7xl bg-gradient-to-b from-gray-600 via-gray-400 to-gray-200 text-transparent bg-clip-text ${montserrat.className}`}>
              Dr. Joshua Todd
            </h1>
            <p className="mt-4 text-xl sm:text-2xl md:text-3xl">
              Fathering, Sonship, Kingdom Culture and more
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 mx-4 sm:mx-0">
              <div className="flex flex-row gap-4 w-full sm:w-auto">
                {/* Commented out email subscription section for future use */}
                {/* <form className="flex items-center flex-1 sm:flex-initial">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="bg-white/10 text-white placeholder-white/50 border-white/20 hover:bg-white/20 transition-colors duration-200 w-full sm:w-[300px] h-[42px] px-4 rounded-2xl"
                    required
                    aria-label="Email for newsletter"
                  />
                </form>
                <Button 
                  type="submit"
                  className="bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white border-0 whitespace-nowrap h-[42px] px-6 rounded-2xl"
                >
                  Subscribe
                </Button> */}
              </div>
              <Button 
                className="bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white border-0 w-full sm:w-auto h-[42px] px-6 rounded-2xl"
                asChild
              >
                <Link href="https://give.tithe.ly/?formId=fc03799a-0541-44e4-91a9-d53c7f5fd9d3&fundId=62ddfc18-4b94-41ac-978c-3b14d9cdc37c&locationId=ebb1aab5-ff12-4129-8311-983143e7db4f">
                  Partner with Me
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 bg-[#F1F5F9]">
          <div className="container">
            <h2 className={`text-3xl font-bold mb-12 ${montserrat.className}`}>Get to Know me</h2>
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <div className="relative h-[500px] rounded-xl overflow-hidden shadow-sm">
                <Image
                  src="/drJosh/drJoshSmilingMic.jpg"
                  alt="Dr. Joshua Todd speaking"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <div className="space-y-6 text-lg">
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-[#8B5CF6]">The Holy Spirit Encounter</h3>
                    <p className="leading-relaxed">
                      Dr. Joshua&apos;s journey into the nations began with a powerful baptism in the Holy Spirit while ministering in Northern Ireland. That encounter lit a fire in him, sending him to the Northeastern United States after high school to mentor with Victory Center Church, where he began moving in signs and wonders.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-[#8B5CF6]">Today&apos;s Mission</h3>
                    <p className="leading-relaxed">
                      Today, Dr. Joshua is the founder of Kingdom Champions College, dedicated to raising up leaders for the nations. He also serves as the Senior Leader of East Gate Jacksonville—a Kingdom center positioned at the East Gate of the United States, where the gospel first arrived on American shores.
                    </p>
                  </div>
                </div>
                <div className="mt-8">
                  <Button variant="outline" asChild>
                    <Link href="/about">
                      Read Full Bio
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ministry Life Section */}
        <section id="ministry" className="py-16 bg-white">
          <div className="container px-0">
            <h2 className={`text-3xl font-bold mb-8 ${montserrat.className}`}>Ministry Life</h2>
            <CarouselWrapper showDots>
              {ministryItems && ministryItems.length > 0 ? (
                ministryItems.map((ministry: Ministry) => (
                  <CarouselItem key={ministry._id} className={carouselItemClass(ministryItems.length)}>
                    <MinistryCard ministry={ministry} />
                  </CarouselItem>
                ))
              ) : (
                <p className="text-center text-muted-foreground w-full">No ministries available at the moment.</p>
              )}
            </CarouselWrapper>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-16 bg-[#F1F5F9]">
          <div className="container px-0">
            <h2 className={`text-3xl font-bold mb-8 ${montserrat.className}`}>Testimonials</h2>
            <CarouselWrapper showDots>
              {testimonials && testimonials.length > 0 ? (
                testimonials.map((testimonial: Testimonial) => (
                  <CarouselItem key={testimonial._id} className="pl-6 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                    <TestimonialCard testimonial={testimonial} />
                  </CarouselItem>
                ))
              ) : (
                <p className="text-center text-muted-foreground w-full">No testimonials available at the moment.</p>
              )}
            </CarouselWrapper>
          </div>
        </section>

        {/* Blog Posts Section */}
        <section id="blog" className="py-16 bg-white">
          <div className="container">
            <div className="flex justify-between items-center mb-12">
              <h2 className={`text-3xl font-bold ${montserrat.className}`}>Latest from the Blog</h2>
              <Button variant="outline" asChild className="flex items-center gap-2">
                <Link href="/blog">
                  View All Posts
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {blogPosts && blogPosts.length > 0 ? (
                blogPosts.slice(0, 3).map((post) => (
                  <Link href={`/blog/${post.slug}`} key={post._id} className="group">
                    <div className="relative group rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 ease-in-out border border-gray-100/80 h-full">
                      <div className="relative h-[220px] transform group-hover:scale-105 transition-transform duration-300 ease-in-out">
                        <FallbackImage
                          src={post.imageUrl}
                          alt={post.title}
                          fallbackSrc="/placeholder-image.jpg"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="p-6 border-t border-gray-100">
                        {post.publishedAt && (
                          <div className="flex items-center text-sm text-muted-foreground mb-3">
                            <Clock className="h-4 w-4 mr-2" />
                            {new Date(post.publishedAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </div>
                        )}
                        <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-600 transition-colors duration-300">{post.title}</h3>
                        <p className="text-muted-foreground line-clamp-3">{post.excerpt}</p>
                        <div className="mt-4 flex items-center text-blue-600 font-medium">
                          <span className="group-hover:underline">Read more</span>
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="text-center text-muted-foreground col-span-3">
                  {blogPosts ? `No blog posts available (${blogPosts.length} found in CMS).` : 'Error loading blog posts. Check console for details.'}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Partner with Me Section */}
        <section className="py-16 bg-white">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className={`text-3xl font-bold mb-4 ${montserrat.className}`}>Partner with Me</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Your support enables us to continue spreading the message of Kingdom Culture and discipleship worldwide. Join me in making a difference.
              </p>
              <TrackableLink 
                href="https://give.tithe.ly/?formId=fc03799a-0541-44e4-91a9-d53c7f5fd9d3&fundId=62ddfc18-4b94-41ac-978c-3b14d9cdc37c&locationId=ebb1aab5-ff12-4129-8311-983143e7db4f"
                eventName="donate_button_click"
                eventProps={{
                  location: 'partner_section',
                  button_text: 'Donate Now'
                }}
                className="
                  bg-[#E879F9] hover:bg-[#E879F9]/90 
                  text-white font-semibold px-8 py-6 text-lg
                  transform hover:scale-105 
                  transition-all duration-300 ease-in-out
                  shadow-lg hover:shadow-[#E879F9]/25
                  rounded-full
                  relative overflow-hidden
                  group
                "
              >
                <span className="relative z-10 flex items-center gap-2">
                  Donate Now
                  <span className="group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#F0ABFC] to-[#E879F9] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </TrackableLink>
            </div>
          </div>
        </section>

        {/* Events Section */}
        <section id="events" className="py-16 bg-[#F1F5F9]">
          <div className="container px-0">
            <h2 className={`text-3xl font-bold mb-8 ${montserrat.className}`}>Upcoming Events</h2>
            <CarouselWrapper showDots>
              {upcomingEvents && upcomingEvents.length > 0 ? (
                upcomingEvents.map((event: Event) => (
                  <CarouselItem key={event._id} className={carouselItemClass(upcomingEvents.length)}>
                    <EventCard event={event} />
                  </CarouselItem>
                ))
              ) : (
                <p className="text-center text-muted-foreground w-full">No upcoming events at the moment.</p>
              )}
            </CarouselWrapper>
          </div>
        </section>

        {/* Mission Trips Section */}
        <section id="missions" className="py-16">
          <div className="container px-0">
            <h2 className={`text-3xl font-bold mb-8 ${montserrat.className}`}>Mission Trips</h2>
            <CarouselWrapper showDots>
              {missions && missions.length > 0 ? (
                missions.map((mission: Mission) => (
                  <CarouselItem key={mission._id} className={carouselItemClass(missions.length)}>
                    <MissionCard mission={mission} />
                  </CarouselItem>
                ))
              ) : (
                <p className="text-center text-muted-foreground w-full">No mission trips available at the moment.</p>
              )}
            </CarouselWrapper>
          </div>
        </section>

        {/* Books Section */}
        <section id="books" className="py-16 bg-[#F1F5F9]">
          <div className="container">
            <h2 className={`text-3xl font-bold mb-8 ${montserrat.className}`}>Books</h2>
            <div className="relative">
              <CarouselWrapper>
                {featuredBooks && featuredBooks.length > 0 ? (
                  featuredBooks.map((book: Book) => (
                    <CarouselItem key={book._id} className="pl-6 md:basis-1/2 lg:basis-1/4">
                      <div className="relative group rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 ease-in-out border border-gray-100/80 h-full">
                        <div className="relative h-[400px] transform group-hover:scale-105 transition-transform duration-300 ease-in-out">
                          <FallbackImage
                            src={book.imageUrl}
                            alt={`${book.title || 'Untitled Book'} cover`}
                            fallbackSrc="/placeholder-book.jpg"
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="p-6 border-t border-gray-100">
                          <h3 className="text-xl font-semibold mb-3">{book.title || 'Untitled Book'}</h3>
                          <p className="text-sm text-muted-foreground mb-4">{book.description || 'No description available'}</p>
                          {book.link && (
                            <Button variant="outline" className="w-full gap-2" asChild>
                              <Link href={book.link}>
                                <BookOpen className="h-4 w-4" />
                                Purchase Book
                              </Link>
                            </Button>
                          )}
                        </div>
                      </div>
                    </CarouselItem>
                  ))
                ) : (
                  <p className="text-center text-muted-foreground w-full">No books available at the moment.</p>
                )}
              </CarouselWrapper>
            </div>
          </div>
        </section>

        {/* Newsletter Section - Temporarily disabled */}
        {/* <section className="py-16">
          <div className="container text-center">
            <h2 className={`text-3xl font-bold mb-4 ${montserrat.className}`}>Join Our Community</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
              Stay updated with Dr. Joshua Todd's latest teachings, events, and mission opportunities.
            </p>
            <NewsletterForm />
          </div>
        </section> */}
      </main>
    </div>
  )
}