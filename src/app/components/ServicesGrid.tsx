import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { 
  Zap, 
  Droplet, 
  Hammer, 
  Wrench, 
  PaintBucket, 
  Wifi,
  Drill,
  Wind,
  Car,
  Shirt,
  Scissors,
  Camera,
  ArrowRight
} from "lucide-react";
import { Badge } from "./ui/badge";

const services = [
  {
    id: 1,
    title: "Electrician",
    description: "Expert electrical repairs, installations, and maintenance for homes and businesses.",
    icon: Zap,
    color: "from-yellow-500 to-orange-500",
    bgColor: "bg-yellow-50",
    available: true,
    rating: 4.8,
    professionals: 85
  },
  {
    id: 2,
    title: "Plumber",
    description: "Professional plumbing services including repairs, installations, and emergency fixes.",
    icon: Droplet,
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50",
    available: true,
    rating: 4.9,
    professionals: 92
  },
  {
    id: 3,
    title: "Carpenter",
    description: "Skilled woodwork and furniture services for custom projects and repairs.",
    icon: Hammer,
    color: "from-amber-600 to-orange-600",
    bgColor: "bg-amber-50",
    available: true,
    rating: 4.7,
    professionals: 68
  },
  {
    id: 4,
    title: "Technician",
    description: "General maintenance and repair services for various household and commercial needs.",
    icon: Wrench,
    color: "from-gray-600 to-slate-700",
    bgColor: "bg-gray-50",
    available: true,
    rating: 4.6,
    professionals: 75
  },
  {
    id: 5,
    title: "Painter",
    description: "Professional painting services for interior and exterior residential and commercial properties.",
    icon: PaintBucket,
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-50",
    available: true,
    rating: 4.8,
    professionals: 54
  },
  {
    id: 6,
    title: "Network Specialist",
    description: "IT support, network setup, and troubleshooting for homes and small businesses.",
    icon: Wifi,
    color: "from-blue-600 to-indigo-600",
    bgColor: "bg-blue-50",
    available: true,
    rating: 4.9,
    professionals: 42
  },
  {
    id: 7,
    title: "Construction Worker",
    description: "Skilled laborers for construction, renovation, and building projects.",
    icon: Drill,
    color: "from-orange-600 to-red-600",
    bgColor: "bg-orange-50",
    available: true,
    rating: 4.5,
    professionals: 98
  },
  {
    id: 8,
    title: "AC Repair",
    description: "Air conditioning installation, repair, and maintenance services.",
    icon: Wind,
    color: "from-cyan-500 to-teal-500",
    bgColor: "bg-cyan-50",
    available: true,
    rating: 4.7,
    professionals: 38
  },
  {
    id: 9,
    title: "Auto Mechanic",
    description: "Vehicle repair and maintenance services from certified mechanics.",
    icon: Car,
    color: "from-red-600 to-rose-700",
    bgColor: "bg-red-50",
    available: false,
    rating: 4.8,
    professionals: 45
  },
  {
    id: 10,
    title: "Tailor",
    description: "Custom tailoring, alterations, and garment repair services.",
    icon: Shirt,
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-50",
    available: true,
    rating: 4.6,
    professionals: 32
  },
  {
    id: 11,
    title: "Barber/Beautician",
    description: "Professional grooming and beauty services at your convenience.",
    icon: Scissors,
    color: "from-violet-500 to-purple-600",
    bgColor: "bg-violet-50",
    available: false,
    rating: 4.9,
    professionals: 56
  },
  {
    id: 12,
    title: "Photographer",
    description: "Professional photography services for events, portraits, and commercial needs.",
    icon: Camera,
    color: "from-indigo-500 to-blue-600",
    bgColor: "bg-indigo-50",
    available: true,
    rating: 4.8,
    professionals: 28
  }
];

export function ServicesGrid() {
  return (
    <section id="services" className="py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Professional Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Browse our wide range of professional services provided by trained and certified professionals from Livelihood College.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card 
                key={service.id} 
                className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden"
              >
                <CardHeader className="pb-4">
                  <div className={`w-14 h-14 rounded-lg ${service.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    {service.available ? (
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Available</Badge>
                    ) : (
                      <Badge variant="secondary">Coming Soon</Badge>
                    )}
                  </div>
                  <CardDescription className="text-sm mt-2">
                    {service.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pb-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★</span>
                      <span className="font-medium">{service.rating}</span>
                    </div>
                    <div className="text-gray-600">
                      {service.professionals} professionals
                    </div>
                  </div>
                </CardContent>

                <CardFooter>
                  <Button 
                    variant="outline" 
                    className="w-full group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all"
                    disabled={!service.available}
                  >
                    {service.available ? (
                      <>
                        Book Now
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </>
                    ) : (
                      "Coming Soon"
                    )}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 sm:p-12 text-center text-white">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4">
            Can't Find What You're Looking For?
          </h3>
          <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
            We offer many more specialized services. Contact us directly or submit an inquiry form to discuss your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="secondary"
              className="bg-white text-blue-600 hover:bg-gray-100"
            >
              View All Services
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button 
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
