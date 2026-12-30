import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Globe } from "lucide-react";

export default function HomeAbout() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-nexia-primary mb-6">
              Global Network, Local Expertise
            </h2>
            <p className="text-lg text-nexia-primary/80 mb-8 leading-relaxed">
              As a member of Nexia International, we combine global reach with local knowledge to deliver exceptional professional services. Our commitment to excellence and client success drives everything we do.
            </p>
            <p className="text-lg text-nexia-primary/80 mb-8 leading-relaxed">
              We understand that every business is unique, which is why we tailor our approach to meet your specific needs and objectives.
            </p>
            <Button asChild variant="professional" size="lg">
              <Link to="/a-propos/">Learn More About Us</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="bg-white p-8 rounded-lg shadow-professional text-center">
            <div className="bg-nexia-secondary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Globe className="h-8 w-8 text-nexia-secondary" />
            </div>
            <div className="text-3xl font-bold text-nexia-primary mb-2">118</div>
            <div className="text-nexia-primary/70 font-medium">Countries in the Nexia network</div>
          </div>
        </div>
      </div>
    </section>
  );
}