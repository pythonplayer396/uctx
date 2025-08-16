import { CheckCircle, Users, Award, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollAnimated from "@/components/scroll-animated";
import { useServerStats, getServerAge } from "@/hooks/use-discord-data";

const Home = () => {
  const { data: serverStats, isLoading: statsLoading } = useServerStats();
  const serverAge = getServerAge();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-neutral-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <ScrollAnimated animation="slide-down" className="mb-6">
              <h1 className="text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight">
                Welcome to Fakepixel Giveaways
              </h1>
            </ScrollAnimated>
            <ScrollAnimated animation="slide-down" delay={1} className="mb-8">
              <p className="text-xl text-neutral-600 leading-relaxed">
                The ultimate destination for Discord giveaways, community events, and exciting prizes.
                Join our growing community and never miss out on amazing opportunities!
              </p>
            </ScrollAnimated>
            <ScrollAnimated animation="slide-up" delay={2}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="px-8 py-3 hover-lift" asChild>
                  <a href="https://discord.gg/We6pY3TARP" target="_blank" rel="noopener noreferrer">
                    Join Discord Server
                  </a>
                </Button>
                <Button variant="outline" size="lg" className="px-8 py-3 hover-lift">
                  View Active Giveaways
                </Button>
              </div>
            </ScrollAnimated>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollAnimated animation="slide-left">
              <div>
                <h2 className="text-3xl font-bold text-neutral-900 mb-6">About Fakepixel Giveaways</h2>
                <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
                  Fakepixel Giveaways is a thriving Discord community dedicated to hosting exciting
                  giveaways, contests, and community events. Our passionate team works around the clock
                  to bring you the best prizes and experiences.
                </p>
                <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                  With over {statsLoading ? '1000+' : (serverStats as any)?.total || '1250+'} members and growing,
                  we've become one of the most trusted giveaway communities on Discord.
                </p>
                <ul className="space-y-4">
                  <ScrollAnimated animation="slide-up" delay={1}>
                    <li className="flex items-center text-neutral-700">
                      <CheckCircle className="w-5 h-5 text-primary mr-3" />
                      Daily Giveaways & Contests
                    </li>
                  </ScrollAnimated>
                  <ScrollAnimated animation="slide-up" delay={2}>
                    <li className="flex items-center text-neutral-700">
                      <CheckCircle className="w-5 h-5 text-primary mr-3" />
                      Fair & Transparent System
                    </li>
                  </ScrollAnimated>
                  <ScrollAnimated animation="slide-up" delay={3}>
                    <li className="flex items-center text-neutral-700">
                      <CheckCircle className="w-5 h-5 text-primary mr-3" />
                      Active Community & Support
                    </li>
                  </ScrollAnimated>
                </ul>
              </div>
            </ScrollAnimated>
            <ScrollAnimated animation="slide-down" className="hover-lift">
              <div className="bg-neutral-100 rounded-2xl p-8 text-center">
                <div className="w-full h-80 rounded-xl mb-6 overflow-hidden">
                  <img 
                    src="https://media.discordapp.net/attachments/1397288175554269216/1405882283939856435/ChatGPT_Image_Aug_15_2025_07_53_39_AM.png?ex=68a07168&is=689f1fe8&hm=f25665cbd819106d4cc240088ff651c5602855dda057eeee4ec88cf80fcfb4a7&=&format=webp&quality=lossless&width=1182&height=788"
                    alt="Professional Organization Team"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <p className="text-neutral-600">Fakepixel Giveaways Community</p>
              </div>
            </ScrollAnimated>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollAnimated animation="slide-down" className="mb-16">
            <h2 className="text-3xl font-bold text-center text-neutral-900">Server Statistics</h2>
          </ScrollAnimated>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <ScrollAnimated animation="slide-up" delay={1} className="text-center hover-lift">
              <div className="flex justify-center mb-3">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <div className="text-4xl font-bold text-primary mb-2">
                {statsLoading ? '1250+' : `${(serverStats as any)?.total || 1250}+`}
              </div>
              <div className="text-neutral-600">Total Members</div>
            </ScrollAnimated>
            <ScrollAnimated animation="slide-up" delay={2} className="text-center hover-lift">
              <div className="flex justify-center mb-3">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <div className="text-4xl font-bold text-primary mb-2">
                {statsLoading ? '350+' : `${(serverStats as any)?.active || 350}+`}
              </div>
              <div className="text-neutral-600">Active Members</div>
            </ScrollAnimated>
            <ScrollAnimated animation="slide-up" delay={3} className="text-center hover-lift">
              <div className="flex justify-center mb-3">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <div className="text-4xl font-bold text-primary mb-2">
                {statsLoading ? '25+' : `${(serverStats as any)?.staff || 25}+`}
              </div>
              <div className="text-neutral-600">Staff Members</div>
            </ScrollAnimated>
            <ScrollAnimated animation="slide-up" delay={4} className="text-center hover-lift">
              <div className="flex justify-center mb-3">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <div className="text-4xl font-bold text-primary mb-2">{serverAge}</div>
              <div className="text-neutral-600">Server Age</div>
            </ScrollAnimated>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
