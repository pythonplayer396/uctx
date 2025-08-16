import { Crown, Shield, Settings, Users, HelpCircle } from "lucide-react";
import ScrollAnimated from "@/components/scroll-animated";
import { useStaffData, getDiscordAvatarUrl } from "@/hooks/use-discord-data";

const Staffs = () => {
  const { data: staffData, isLoading } = useStaffData();

  const roleIcons = {
    'Owner': Crown,
    'Co Owner': Crown,
    'Main Admin': Shield,
    'Developer': Settings,
    'Admin': Shield,
    'Manager': Users,
    'Trial Admin': Shield,
    'Moderator': Shield,
    'Helper': HelpCircle,
    'Assistant Helper': HelpCircle,
  };

  const roleColors = {
    'Owner': 'text-yellow-600 bg-yellow-50',
    'Co Owner': 'text-yellow-600 bg-yellow-50',
    'Main Admin': 'text-red-600 bg-red-50',
    'Developer': 'text-purple-600 bg-purple-50',
    'Admin': 'text-blue-600 bg-blue-50',
    'Manager': 'text-green-600 bg-green-50',
    'Trial Admin': 'text-orange-600 bg-orange-50',
    'Moderator': 'text-indigo-600 bg-indigo-50',
    'Helper': 'text-teal-600 bg-teal-50',
    'Assistant Helper': 'text-cyan-600 bg-cyan-50',
  };

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollAnimated animation="slide-down">
            <h1 className="text-4xl font-bold text-neutral-900 mb-6">Fakepixel Giveaways Staff</h1>
          </ScrollAnimated>
          <ScrollAnimated animation="slide-down" delay={1}>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Meet our dedicated staff team who work tirelessly to bring you the best giveaway
              experience. Our hierarchical structure ensures smooth operations and fair management.
            </p>
          </ScrollAnimated>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-neutral-600">Loading staff members...</p>
          </div>
        ) : staffData?.byRole ? (
          <div className="space-y-12">
            {Object.entries(staffData.byRole).map(([roleName, members], roleIndex) => {
              if (!members || members.length === 0) return null;
              
              const IconComponent = roleIcons[roleName as keyof typeof roleIcons];
              const colorClasses = roleColors[roleName as keyof typeof roleColors];
              
              return (
                <ScrollAnimated 
                  key={roleName}
                  animation="slide-up" 
                  delay={roleIndex + 1}
                  className="bg-white rounded-2xl p-8 shadow-sm border border-neutral-200"
                >
                  <div className="mb-8">
                    <div className="flex items-center justify-center mb-4">
                      {IconComponent && <IconComponent className={`w-8 h-8 ${colorClasses.split(' ')[0]} mr-3`} />}
                      <h2 className="text-2xl font-bold text-neutral-900">{roleName}</h2>
                      <span className={`ml-4 px-3 py-1 rounded-full text-sm font-medium ${colorClasses}`}>
                        {members.length} member{members.length !== 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {members.map((member: any, memberIndex: number) => (
                      <ScrollAnimated
                        key={member.id}
                        animation="slide-up"
                        delay={memberIndex + 1}
                        className="bg-neutral-50 rounded-xl p-6 text-center hover-lift"
                      >
                        <div className="w-20 h-20 rounded-full mx-auto mb-4 overflow-hidden">
                          <img
                            src={getDiscordAvatarUrl(member.discordId, member.avatar)}
                            alt={member.username}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = `https://cdn.discordapp.com/embed/avatars/${parseInt(member.discordId) % 5}.png`;
                            }}
                          />
                        </div>
                        <h4 className="font-semibold text-neutral-900 mb-1">
                          {member.globalName || member.username}
                        </h4>
                        <p className={`text-sm mb-2 px-2 py-1 rounded-full ${colorClasses}`}>
                          {roleName}
                        </p>
                        <p className="text-neutral-600 text-xs">
                          @{member.username}
                        </p>
                      </ScrollAnimated>
                    ))}
                  </div>
                </ScrollAnimated>
              );
            })}
          </div>
        ) : (
          <ScrollAnimated animation="slide-up" className="bg-neutral-50 rounded-2xl p-12 text-center">
            <Settings className="w-16 h-16 text-neutral-400 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold text-neutral-700 mb-4">
              Loading Staff Information
            </h3>
            <p className="text-neutral-500 mb-8 max-w-2xl mx-auto">
              We're fetching the latest staff information from our Discord server. 
              Please make sure you're connected to see our amazing team!
            </p>
          </ScrollAnimated>
        )}
      </div>
    </section>
  );
};

export default Staffs;