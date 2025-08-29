"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const testimonials = [
  {
    quote: "CuraGenie has transformed how I understand my health. The insights are truly personalized and actionable!",
    author: "Sarah L.",
  },
  {
    quote: "The genomic risk analysis is incredibly detailed. It helped me make informed decisions about my lifestyle.",
    author: "David P.",
  },
  {
    quote: "Easy to use, secure, and provides invaluable health information. Highly recommend CuraGenie!",
    author: "Maria K.",
  },
]

export function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = React.useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <Card className="relative w-full max-w-2xl mx-auto">
      <CardContent className="p-6 text-center">
        <p className="text-lg italic mb-4">"{testimonials[currentIndex].quote}"</p>
        <p className="font-semibold text-muted-foreground">- {testimonials[currentIndex].author}</p>
      </CardContent>
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-2 top-1/2 -translate-y-1/2"
        onClick={prevTestimonial}
        aria-label="Previous testimonial"
      >
        <ChevronLeft className="size-5" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-2 top-1/2 -translate-y-1/2"
        onClick={nextTestimonial}
        aria-label="Next testimonial"
      >
        <ChevronRight className="size-5" />
      </Button>
    </Card>
  )
}
