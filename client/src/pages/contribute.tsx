import { Edit, Users, Gift, Heart, Plus, Trash2, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollAnimated from "@/components/scroll-animated";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useState } from "react";
import { useAuthStatus } from "@/hooks/use-discord-data";

const Contribute = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingContribution, setEditingContribution] = useState<any>(null);
  const queryClient = useQueryClient();
  
  const { data: authStatus } = useAuthStatus();
  const canEdit = authStatus?.user?.permissions?.includes('edit') || authStatus?.user?.permissions?.includes('all');

  // Fetch contributions
  const { data: contributions = [], isLoading } = useQuery({
    queryKey: ['/api/contributions'],
  });

  // Default contributions for display
  const defaultContributions = [
    {
      id: "default-1",
      title: "Discord Nitro Giveaway",
      description: "Help us reach 2000 members and we'll host a massive Discord Nitro giveaway for the community!",
      category: "Community Goal",
      createdAt: "2025-01-15T00:00:00Z",
    },
    {
      id: "default-2",
      title: "Invite Friends & Win",
      description: "Invite your friends to join our Discord server! The more active invites, the bigger the prizes in our weekly draws.",
      category: "Referral",
      createdAt: "2025-01-10T00:00:00Z",
    },
    {
      id: "default-3",
      title: "Content Creation Contest",
      description: "Create amazing content about Fakepixel Giveaways and win exclusive prizes! Share your creativity with the community.",
      category: "Contest",
      createdAt: "2025-01-05T00:00:00Z",
    },
  ];

  const displayContributions = contributions.length > 0 ? contributions : defaultContributions;

  // Create contribution mutation
  const createContributionMutation = useMutation({
    mutationFn: (newContribution: any) => apiRequest('/api/contributions', {
      method: 'POST',
      body: JSON.stringify(newContribution),
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/contributions'] });
      setShowAddForm(false);
    },
  });

  // Update mutation
  const updateContributionMutation = useMutation({
    mutationFn: ({ id, ...contribution }: any) => apiRequest(`/api/contributions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(contribution),
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/contributions'] });
      setEditingContribution(null);
    },
  });

  // Delete mutation
  const deleteContributionMutation = useMutation({
    mutationFn: (id: string) => apiRequest(`/api/contributions/${id}`, {
      method: 'DELETE',
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/contributions'] });
    },
  });

  const getIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'community goal': return Users;
      case 'referral': return Heart;
      case 'contest': return Gift;
      case 'prize': return Gift;
      default: return Gift;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const contributionData = {
      title: formData.get('title'),
      description: formData.get('description'),
      category: formData.get('category'),
    };

    if (editingContribution) {
      updateContributionMutation.mutate({ ...contributionData, id: editingContribution.id });
    } else {
      createContributionMutation.mutate(contributionData);
    }
  };

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollAnimated animation="slide-down">
            <h1 className="text-4xl font-bold text-neutral-900 mb-6">Contribute to Fakepixel</h1>
          </ScrollAnimated>
          <ScrollAnimated animation="slide-down" delay={1}>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Join our amazing community and help us grow! Here are various ways you can contribute 
              and be part of the Fakepixel Giveaways experience.
            </p>
          </ScrollAnimated>
          {canEdit && (
            <ScrollAnimated animation="slide-up" delay={2} className="mt-8">
              <Button 
                onClick={() => setShowAddForm(true)}
                className="px-6 py-3 hover-lift"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Contribution
              </Button>
            </ScrollAnimated>
          )}
        </div>

        {/* Add/Edit Form */}
        {(showAddForm || editingContribution) && canEdit && (
          <ScrollAnimated animation="slide-down" className="mb-12 bg-white rounded-xl p-8 shadow-sm border border-neutral-200">
            <h3 className="text-xl font-semibold mb-6">
              {editingContribution ? 'Edit Contribution' : 'Add New Contribution'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Title
                </label>
                <input
                  name="title"
                  type="text"
                  required
                  defaultValue={editingContribution?.title || ''}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  required
                  rows={4}
                  defaultValue={editingContribution?.description || ''}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Category
                </label>
                <select
                  name="category"
                  required
                  defaultValue={editingContribution?.category || ''}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Select category</option>
                  <option value="Community Goal">Community Goal</option>
                  <option value="Referral">Referral</option>
                  <option value="Contest">Contest</option>
                  <option value="Prize">Prize Contribution</option>
                </select>
              </div>
              <div className="flex space-x-4">
                <Button 
                  type="submit" 
                  disabled={createContributionMutation.isPending || updateContributionMutation.isPending}
                >
                  {editingContribution ? 'Update' : 'Add'} Contribution
                </Button>
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingContribution(null);
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </ScrollAnimated>
        )}

        {/* Contributions Grid */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-neutral-600">Loading contribution opportunities...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayContributions.map((contribution: any, index: number) => {
              const IconComponent = getIcon(contribution.category);
              const isDefault = typeof contribution.id === 'string' && contribution.id.startsWith('default-');
              
              return (
                <ScrollAnimated 
                  key={contribution.id}
                  animation="slide-up" 
                  delay={Math.min(index + 1, 6)}
                  className="bg-white rounded-xl p-8 shadow-sm border border-neutral-200 hover-lift relative"
                >
                  {canEdit && !isDefault && (
                    <div className="absolute top-4 right-4 flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setEditingContribution(contribution)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteContributionMutation.mutate(contribution.id)}
                        disabled={deleteContributionMutation.isPending}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                  
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  
                  <h4 className="font-semibold text-neutral-900 mb-3 text-center">{contribution.title}</h4>
                  <p className="text-neutral-600 text-sm mb-4 text-center">{contribution.description}</p>
                  
                  <div className="text-center space-y-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                      {contribution.category}
                    </span>
                    <div className="flex items-center justify-center text-xs text-neutral-500">
                      <Calendar className="w-3 h-3 mr-1" />
                      {formatDate(contribution.createdAt)}
                    </div>
                  </div>
                </ScrollAnimated>
              );
            })}
          </div>
        )}

        {/* Discord Server CTA */}
        <ScrollAnimated animation="slide-up" className="mt-16 bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-neutral-900 mb-4">
            Ready to Contribute?
          </h3>
          <p className="text-neutral-600 mb-6 max-w-2xl mx-auto">
            Join our Discord server to participate in giveaways, contests, and community events. 
            Be part of the Fakepixel family!
          </p>
          <Button size="lg" className="hover-lift" asChild>
            <a href="https://discord.gg/We6pY3TARP" target="_blank" rel="noopener noreferrer">
              <Gift className="w-5 h-5 mr-2" />
              Join Discord Server
            </a>
          </Button>
        </ScrollAnimated>

        {/* Login prompt for non-authenticated users */}
        {!authStatus?.authenticated && canEdit && (
          <ScrollAnimated animation="slide-up" className="text-center mt-12 bg-neutral-50 rounded-xl p-8">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4">
              Want to manage contributions?
            </h3>
            <p className="text-neutral-600 mb-6">
              Login with Discord to access admin features if you're a staff member.
            </p>
            <Button asChild>
              <a href="/auth/discord">Login with Discord</a>
            </Button>
          </ScrollAnimated>
        )}
      </div>
    </section>
  );
};

export default Contribute;