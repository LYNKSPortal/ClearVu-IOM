export interface Testimonial {
  id: string
  title: string
  content: string
  rating: number
  name?: string
  service?: string
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    title: 'Professionalism',
    content:
      'Had a totally open and honest discussion about our needs and recommended the best option. The install is smart, tidy, and hidden neatly away. They even tuned the TV for me as well. Much appreciated.',
    rating: 5,
    service: 'TV & AV Installation',
  },
  {
    id: '2',
    title: 'Excellent Service',
    content:
      'Excellent service today — friendly and professional throughout, and they never rushed the job. Everything was explained clearly. Thank you, Kevin.',
    rating: 5,
    service: 'TV Installation',
  },
  {
    id: '3',
    title: 'Fast & Efficient',
    content:
      'No complaints at all. Everything was completed quickly, tested thoroughly, and left clean and tidy afterwards.',
    rating: 5,
    service: 'Satellite Installation',
  },
  {
    id: '4',
    title: 'Highly Recommended',
    content:
      'They arrived on the agreed day, quoted a fair price, and completed everything to a very high standard. Friendly and polite throughout.',
    rating: 5,
    service: 'Aerial Installation',
  },
  {
    id: '5',
    title: 'Reliable & Friendly',
    content: 'Such a friendly team and reliable service. Highly recommended.',
    rating: 5,
    service: 'Wi-Fi Installation',
  },
]
