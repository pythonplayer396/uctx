import { CheckCircle, Zap, Users, Gift, Plus, Edit, Trash2, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollAnimated from "@/components/scroll-animated";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useState } from "react";
import { useAuthStatus } from "@/hooks/use-discord-data";

const Updates = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingUpdate, setEditingUpdate] = useState<any>(null);
  const queryClient = useQueryClient();
  
  const { data: authStatus } = useAuthStatus();
  const canEdit = authStatus?.user?.permissions?.includes('edit') || authStatus?.user?.permissions?.includes('all');

  // Fetch updates
  const { data: updates = [], isLoading } = useQuery({
    queryKey: ['/api/updates'],
  });

  // Default updates for display when no real updates exist
  const defaultUpdates = [
    {
      id: "default-1",
      title: "Fakepixel Giveaways Launch",
      description: "Welcome to Fakepixel Giveaways! We're excited to bring you amazing prizes and community events.",
      category: "Announcement",
      createdAt: "2025-01-15T00:00:00Z",
      icon: Gift,
    },
    {
      id: "default-2", 
      title: "Discord Community Growing",
      description: "Our Discord community is rapidly growing with over 1000+ members! Thank you for being part of our journey.",
      category: "Growth",
      createdAt: "2025-01-10T00:00:00Z",
      icon: Users,
    },
    {
      id: "default-3",
      title: "New Giveaway System Live",
      description: "Our improved giveaway system is now live with better fairness algorithms and more prize categories!",
      category: "Feature",
      createdAt: "2025-01-05T00:00:00Z",
      icon: Zap,
    },
  ];

  const displayUpdates = updates.length > 0 ? updates : defaultUpdates;

  // Create update mutation
  const createUpdateMutation = useMutation({
    mutationFn: (newUpdate: any) => apiRequest('/api/updates', {
      method: 'POST',
      body: JSON.stringify(newUpdate),
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/updates'] });
      setShowAddForm(false);
    },
  });

  // Update mutation
  const updateUpdateMutation = useMutation({
    mutationFn: ({ id, ...update }: any) => apiRequest(`/api/updates/${id}`, {
      method: 'PUT',
      body: JSON.stringify(update),
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/updates'] });
      setEditingUpdate(null);
    },
  });

  // Delete mutation
  const deleteUpdateMutation = useMutation({
    mutationFn: (id: string) => apiRequest(`/api/updates/${id}`, {
      method: 'DELETE',
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/updates'] });
    },
  });

  const getIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'announcement': return Gift;
      case 'feature': return Zap;
      case 'growth': return Users;
      case 'achievement': return CheckCircle;
      default: return CheckCircle;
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
    const updateData = {
      title: formData.get('title'),
      description: formData.get('description'),
      category: formData.get('category'),
    };

    if (editingUpdate) {
      updateUpdateMutation.mutate({ ...updateData, id: editingUpdate.id });
    } else {
      createUpdateMutation.mutate(updateData);
    }
  };

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollAnimated animation="slide-down">
            <h1 className="text-4xl font-bold text-neutral-900 mb-6">Fakepixel Updates</h1>
          </ScrollAnimated>
          <ScrollAnimated animation="slide-down" delay={1}>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Stay informed about the latest developments, new features, and exciting announcements 
              from the Fakepixel Giveaways community.
            </p>
          </ScrollAnimated>
          {canEdit && (
            <ScrollAnimated animation="slide-up" delay={2} className="mt-8">
              <Button 
                onClick={() => setShowAddForm(true)}
                className="px-6 py-3 hover-lift"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Update
              </Button>
            </ScrollAnimated>
          )}
        </div>

        {/* Add/Edit Form */}
        {(showAddForm || editingUpdate) && canEdit && (
          <ScrollAnimated animation="slide-down" className="mb-12 bg-white rounded-xl p-8 shadow-sm border border-neutral-200">
            <h3 className="text-xl font-semibold mb-6">
              {editingUpdate ? 'Edit Update' : 'Add New Update'}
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
                  defaultValue={editingUpdate?.title || ''}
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
                  defaultValue={editingUpdate?.description || ''}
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
                  defaultValue={editingUpdate?.category || ''}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Select category</option>
                  <option value="Announcement">Announcement</option>
                  <option value="Feature">Feature</option>
                  <option value="Growth">Growth</option>
                  <option value="Achievement">Achievement</option>
                </select>
              </div>
              <div className="flex space-x-4">
                <Button 
                  type="submit" 
                  disabled={createUpdateMutation.isPending || updateUpdateMutation.isPending}
                >
                  {editingUpdate ? 'Update' : 'Add'} Update
                </Button>
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingUpdate(null);
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </ScrollAnimated>
        )}

        {/* Updates List */}
        <div className="max-w-4xl mx-auto">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-neutral-600">Loading updates...</p>
            </div>
          ) : (
            <div className="space-y-8">
              {displayUpdates.map((update: any, index: number) => {
                const IconComponent = update.icon || getIcon(update.category);
                const isDefault = typeof update.id === 'string' && update.id.startsWith('default-');
                
                return (
                  <ScrollAnimated 
                    key={update.id}
                    animation="slide-up" 
                    delay={Math.min(index + 1, 6)}
                    className="bg-white rounded-xl p-8 shadow-sm border border-neutral-200 hover-lift"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                            <IconComponent className="w-6 h-6 text-primary" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="text-lg font-semibold text-neutral-900">{update.title}</h3>
                            <span className="text-sm text-neutral-500 flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              {formatDate(update.createdAt)}
                            </span>
                          </div>
                          <p className="text-neutral-600 mb-4">{update.description}</p>
                          <div className="flex items-center space-x-4">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                              {update.category}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      {canEdit && !isDefault && (
                        <div className="flex space-x-2 ml-4">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setEditingUpdate(update)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => deleteUpdateMutation.mutate(update.id)}
                            disabled={deleteUpdateMutation.isPending}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </ScrollAnimated>
                );
              })}
            </div>
          )}

          {/* Login prompt for non-authenticated users */}
          {!authStatus?.authenticated && (
            <ScrollAnimated animation="slide-up" className="text-center mt-12 bg-neutral-50 rounded-xl p-8">
              <h3 className="text-lg font-semibold text-neutral-900 mb-4">
                Want to manage updates?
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
      </div>
    </section>
  );
};

export default Updates;