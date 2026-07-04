export const WHATSAPP_NUMBER = '919574532883'
export const WHATSAPP_MESSAGE =
  'Hi! I would like to inquire about event decoration services from Dwarkesh Event Decoration.'

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const services = [
  {
    id: 'wedding',
    icon: '💍',
    title: 'Wedding Decoration',
    description:
      'Luxurious mandap, stage, and venue styling with floral arches, drapery, and ambient lighting for your dream wedding.',
  },
  {
    id: 'reception',
    icon: '✨',
    title: 'Reception & Sangeet',
    description:
      'Grand entrance setups, photo booths, and themed décor that transform your celebration into an unforgettable experience.',
  },
  {
    id: 'birthday',
    icon: '🎂',
    title: 'Birthday & Parties',
    description:
      'Creative balloon art, backdrop designs, and custom themes crafted to delight guests of every age.',
  },
  {
    id: 'corporate',
    icon: '🏛️',
    title: 'Corporate Events',
    description:
      'Elegant branding displays, stage design, and premium setups for conferences, launches, and galas.',
  },
  {
    id: 'engagement',
    icon: '💐',
    title: 'Engagement & Haldi',
    description:
      'Traditional meets contemporary — vibrant haldi setups and intimate engagement décor with refined details.',
  },
  {
    id: 'custom',
    icon: '🎨',
    title: 'Custom Themes',
    description:
      'Bespoke concept design from mood boards to execution — we bring your unique vision to life.',
  },
]

export const stats = [
  { value: '500+', label: 'Events Decorated' },
  { value: '8+', label: 'Years Experience' },
  { value: '100%', label: 'Client Satisfaction' },
]

export const contactInfo = {
  phone: '9574532883',
  address: 'Rajkot, Gujarat',
  hours: 'Mon – Sun : 9:00 AM – 9:00 PM',
}

export function getWhatsAppUrl(message = WHATSAPP_MESSAGE) {
  return `https://wa.me/919574532883?text=${encodeURIComponent(message)}`
}

export function getInstagramUrl() {
 return 'https://www.instagram.com/dwarkesh__events/'
}
