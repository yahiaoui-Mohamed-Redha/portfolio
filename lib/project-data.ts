export type ProjectType = {
  id: number
  title: string
  category: "web" | "mobile" | "design"
  image: string
  link: string
  description: string
  longDescription: string
  technologies: string[]
  features: string[]
  client?: string
  date: string
  images: string[]
}

export const projects: ProjectType[] = [
  {
    id: 1,
    title: "E-commerce Website",
    category: "web",
    image: "/placeholder.svg?height=600&width=800",
    link: "#",
    description: "Modern e-commerce platform with seamless shopping experience",
    longDescription:
      "A comprehensive e-commerce solution built with Next.js and integrated with a headless CMS. Features include product filtering, search functionality, user authentication, shopping cart, payment processing, and order management.",
    technologies: ["Next.js", "React", "Tailwind CSS", "Stripe", "Prisma", "PostgreSQL"],
    features: [
      "Responsive Design",
      "Product Search & Filtering",
      "User Authentication",
      "Shopping Cart",
      "Payment Processing",
      "Order Tracking",
    ],
    client: "RetailCo Inc.",
    date: "2023-05",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
  {
    id: 2,
    title: "Mobile Banking App",
    category: "mobile",
    image: "/placeholder.svg?height=600&width=800",
    link: "#",
    description: "Secure and intuitive mobile banking application",
    longDescription:
      "A feature-rich mobile banking application developed for iOS and Android platforms. The app provides users with secure access to their accounts, transaction history, fund transfers, bill payments, and financial insights with advanced security features.",
    technologies: ["React Native", "TypeScript", "Redux", "Node.js", "Express", "MongoDB"],
    features: [
      "Biometric Authentication",
      "Real-time Transactions",
      "Bill Payments",
      "Fund Transfers",
      "Financial Analytics",
      "Push Notifications",
    ],
    client: "FinTech Solutions",
    date: "2023-08",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
  {
    id: 3,
    title: "Dashboard UI Design",
    category: "design",
    image: "/placeholder.svg?height=600&width=800",
    link: "#",
    description: "Modern analytics dashboard with intuitive data visualization",
    longDescription:
      "A comprehensive dashboard UI design for a data analytics platform. The design focuses on clear data visualization, intuitive navigation, and accessibility. The dashboard provides users with real-time insights, customizable widgets, and interactive charts.",
    technologies: ["Figma", "Adobe XD", "Illustrator", "Photoshop"],
    features: [
      "Interactive Charts",
      "Customizable Widgets",
      "Dark/Light Mode",
      "Responsive Layout",
      "User-friendly Navigation",
      "Data Export Options",
    ],
    client: "DataViz Corp",
    date: "2023-03",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
  {
    id: 4,
    title: "Social Media Platform",
    category: "web",
    image: "/placeholder.svg?height=600&width=800",
    link: "#",
    description: "Community-focused social platform with rich interaction features",
    longDescription:
      "A modern social media platform designed to foster community engagement. The platform includes features like user profiles, content sharing, real-time messaging, notifications, and community groups with advanced moderation tools.",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB", "AWS", "Redis"],
    features: [
      "Real-time Messaging",
      "Content Sharing",
      "User Profiles",
      "Community Groups",
      "Notifications",
      "Content Moderation",
    ],
    client: "ConnectSphere",
    date: "2023-11",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
  {
    id: 5,
    title: "Fitness Tracking App",
    category: "mobile",
    image: "/placeholder.svg?height=600&width=800",
    link: "#",
    description: "Comprehensive fitness tracking with personalized insights",
    longDescription:
      "A fitness tracking application that helps users monitor their workouts, nutrition, and health metrics. The app provides personalized workout plans, progress tracking, and nutrition guidance based on user goals and preferences.",
    technologies: ["Flutter", "Dart", "Firebase", "Google Fit API", "Apple HealthKit"],
    features: [
      "Workout Tracking",
      "Nutrition Monitoring",
      "Progress Analytics",
      "Personalized Plans",
      "Health Metrics",
      "Social Sharing",
    ],
    client: "FitLife Health",
    date: "2023-07",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
  {
    id: 6,
    title: "Brand Identity Design",
    category: "design",
    image: "/placeholder.svg?height=600&width=800",
    link: "#",
    description: "Comprehensive brand identity for an emerging tech startup",
    longDescription:
      "A complete brand identity design for a tech startup, including logo design, color palette, typography, brand guidelines, marketing materials, and digital assets. The design focuses on creating a modern, memorable, and versatile brand identity.",
    technologies: ["Illustrator", "Photoshop", "InDesign", "After Effects"],
    features: [
      "Logo Design",
      "Color Palette",
      "Typography",
      "Brand Guidelines",
      "Marketing Materials",
      "Digital Assets",
    ],
    client: "TechNova",
    date: "2023-09",
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
]
