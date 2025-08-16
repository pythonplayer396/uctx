import { Crown, Shield, Star, Zap, Users, Heart } from "lucide-react";
import ScrollAnimated from "@/components/scroll-animated";
import { useStaffData, getDiscordAvatarUrl } from "@/hooks/use-discord-data";

const BestStaffs = () => {
  const { data: staffData, isLoading } = useStaffData();

  // Get owners and top performers from Discord data
  const getOwnersAndTopStaff = () => {
    if (!staffData?.byRole) return { owners: [], topStaff: [] };
    
    const owners = [
      ...(staffData.byRole['Owner'] || []),
      ...(staffData.byRole['Co Owner'] || [])
    ];
    
    const topStaff = [
      ...(staffData.byRole['Main Admin'] || []),
      ...(staffData.byRole['Developer'] || []),
      ...(staffData.byRole['Admin'] || [])
    ].slice(0, 6); // Limit to top 6
    
    return { owners, topStaff };
  };

  const { owners, topStaff } = getOwnersAndTopStaff();

  const recognitionCriteria = [
    {
      title: "Leadership Excellence",
      description: "Consistently leading by example and inspiring the community",
      icon: Zap,
    },
    {
      title: "Community Building",
      description: "Creating positive experiences and fostering growth",
      icon: Users,
    },
    {
      title: "Innovation & Creativity",
      description: "Bringing fresh ideas and improving our giveaway systems",
      icon: Star,
    },
    {
      title: "Dedication & Commitment",
      description: "Showing unwavering commitment to our community values",
      icon: Heart,
    },
  ];

  const getRoleColor = (roles: string[]) => {
    if (roles.includes('1296065345424986183')) return 'from-yellow-400 to-yellow-600'; // Owner
    if (roles.includes('1336379731330994247')) return 'from-yellow-400 to-yellow-600'; // Co Owner
    if (roles.includes('1379147275346907297')) return 'from-red-400 to-red-600'; // Main Admin
    if (roles.includes('1383482472368439376')) return 'from-purple-400 to-purple-600'; // Developer
    if (roles.includes('1246460181110460417')) return 'from-blue-400 to-blue-600'; // Admin
    return 'from-primary to-primary';
  };

  const getRoleName = (roles: string[]) => {
    if (roles.includes('1296065345424986183')) return 'Owner';
    if (roles.includes('1336379731330994247')) return 'Co Owner';
    if (roles.includes('1379147275346907297')) return 'Main Admin';
    if (roles.includes('1383482472368439376')) return 'Developer';
    if (roles.includes('1246460181110460417')) return 'Admin';
    return 'Staff Member';
  };

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollAnimated animation="slide-down">
            <h1 className="text-4xl font-bold text-neutral-900 mb-6">
              Best Staff & Founders
            </h1>
          </ScrollAnimated>
          <ScrollAnimated animation="slide-down" delay={1}>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Recognizing our exceptional leaders and the visionary founders who built 
              Fakepixel Giveaways into the amazing community it is today.
            </p>
          </ScrollAnimated>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-neutral-600">Loading our amazing staff...</p>
          </div>
        ) : (
          <>
            {/* Founders Section */}
            {owners.length > 0 && (
              <div className="mb-20">
                <ScrollAnimated animation="slide-down">
                  <h2 className="text-3xl font-bold text-neutral-900 text-center mb-12">Our Founders</h2>
                </ScrollAnimated>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {owners.map((founder: any, index: number) => (
                    <ScrollAnimated
                      key={founder.id}
                      animation="slide-up"
                      delay={index + 1}
                      className="bg-white rounded-2xl p-8 shadow-sm border border-neutral-200 text-center hover-lift"
                    >
                      <div className={`w-32 h-32 bg-gradient-to-br ${getRoleColor(founder.roles)} rounded-full mx-auto mb-6 flex items-center justify-center p-1`}>
                        <div className="w-full h-full bg-white rounded-full overflow-hidden">
                          <img 
                            src={getDiscordAvatarUrl(founder.discordId, founder.avatar)}
                            alt={founder.username}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = `https://cdn.discordapp.com/embed/avatars/${parseInt(founder.discordId) % 5}.png`;
                            }}
                          />
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-neutral-900 mb-2">
                        {founder.globalName || founder.username}
                      </h3>
                      <p className="text-primary font-medium mb-4">{getRoleName(founder.roles)}</p>
                      <p className="text-neutral-600 text-sm leading-relaxed mb-4">
                        Visionary leader who founded Fakepixel Giveaways to create the ultimate 
                        Discord giveaway community experience.
                      </p>
                      <div className="flex items-center justify-center">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                          <Crown className="w-3 h-3 mr-1" />
                          Founder
                        </span>
                      </div>
                    </ScrollAnimated>
                  ))}
                </div>
              </div>
            )}

            {/* Best Performers Section */}
            {topStaff.length > 0 && (
              <div>
                <ScrollAnimated animation="slide-down">
                  <h2 className="text-3xl font-bold text-neutral-900 text-center mb-12">Top Staff Members</h2>
                </ScrollAnimated>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {topStaff.map((performer: any, index: number) => (
                    <ScrollAnimated
                      key={performer.id}
                      animation="slide-up"
                      delay={index + 1}
                      className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200 text-center hover-lift"
                    >
                      <div className={`w-20 h-20 bg-gradient-to-br ${getRoleColor(performer.roles)} rounded-full mx-auto mb-4 flex items-center justify-center p-1`}>
                        <div className="w-full h-full bg-white rounded-full overflow-hidden">
                          <img 
                            src={getDiscordAvatarUrl(performer.discordId, performer.avatar)}
                            alt={performer.username}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = `https://cdn.discordapp.com/embed/avatars/${parseInt(performer.discordId) % 5}.png`;
                            }}
                          />
                        </div>
                      </div>
                      <h4 className="font-semibold text-neutral-900 mb-1">
                        {performer.globalName || performer.username}
                      </h4>
                      <p className="text-primary text-sm mb-2">{getRoleName(performer.roles)}</p>
                      <p className="text-neutral-600 text-xs mb-3">Outstanding Service 2025</p>
                      <div className="flex items-center justify-center">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          <Star className="w-3 h-3 mr-1" />
                          Top Performer
                        </span>
                      </div>
                    </ScrollAnimated>
                  ))}
                </div>

                {/* Recognition Criteria */}
                <ScrollAnimated animation="slide-up" className="mt-16 bg-neutral-50 rounded-2xl p-8">
                  <h3 className="text-xl font-semibold text-neutral-900 text-center mb-6">
                    Recognition Criteria
                  </h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {recognitionCriteria.map((criteria, index) => {
                      const IconComponent = criteria.icon;
                      return (
                        <ScrollAnimated key={index} animation="slide-up" delay={index + 1} className="text-center hover-lift">
                          <div className="w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3 flex items-center justify-center">
                            <IconComponent className="w-6 h-6 text-primary" />
                          </div>
                          <h4 className="font-medium text-neutral-900 mb-2">{criteria.title}</h4>
                          <p className="text-neutral-600 text-sm">{criteria.description}</p>
                        </ScrollAnimated>
                      );
                    })}
                  </div>
                </ScrollAnimated>
              </div>
            )}

            {/* No data fallback */}
            {owners.length === 0 && topStaff.length === 0 && (
              <ScrollAnimated animation="slide-up" className="bg-neutral-50 rounded-2xl p-12 text-center">
                <Crown className="w-16 h-16 text-neutral-400 mx-auto mb-6" />
                <h3 className="text-2xl font-semibold text-neutral-700 mb-4">
                  Loading Staff Recognition
                </h3>
                <p className="text-neutral-500 mb-8 max-w-2xl mx-auto">
                  We're fetching information about our top performers and founders from Discord. 
                  Join our server to see our amazing leadership team!
                </p>
              </ScrollAnimated>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default BestStaffs;