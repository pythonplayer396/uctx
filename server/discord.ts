import axios from 'axios';
import { DiscordUser, InsertDiscordUser, ROLE_HIERARCHY } from '@shared/schema';

const DISCORD_API_BASE = 'https://discord.com/api/v10';
const CLIENT_ID = '1401262869752057966';
const CLIENT_SECRET = process.env.DISCORD_CLIENT_SECRET;
const REDIRECT_URI = process.env.NODE_ENV === 'production' 
  ? 'https://4aada8ff-0152-4959-95cb-723d7dd8edd0-00-3pd4jju4md6r6.picard.replit.dev/callback'
  : 'http://localhost:5000/callback';

const GUILD_ID = '1246460084470468628'; // Fakepixel Giveaways Discord server ID

interface DiscordTokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
}

interface DiscordUserData {
  id: string;
  username: string;
  discriminator: string;
  global_name: string | null;
  avatar: string | null;
  email: string | null;
}

interface DiscordGuildMember {
  user: DiscordUserData;
  roles: string[];
  joined_at: string;
}

interface DiscordGuild {
  id: string;
  name: string;
  member_count: number;
  approximate_member_count: number;
  approximate_presence_count: number;
}

export class DiscordAPI {
  private static instance: DiscordAPI;

  static getInstance(): DiscordAPI {
    if (!DiscordAPI.instance) {
      DiscordAPI.instance = new DiscordAPI();
    }
    return DiscordAPI.instance;
  }

  async exchangeCodeForToken(code: string): Promise<DiscordTokenResponse> {
    const params = new URLSearchParams({
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET!,
      grant_type: 'authorization_code',
      code,
      redirect_uri: REDIRECT_URI,
    });

    const response = await axios.post(`${DISCORD_API_BASE}/oauth2/token`, params, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    return response.data;
  }

  async getDiscordUser(accessToken: string): Promise<DiscordUserData> {
    const response = await axios.get(`${DISCORD_API_BASE}/users/@me`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    return response.data;
  }

  async getGuildMember(accessToken: string, userId: string): Promise<DiscordGuildMember | null> {
    try {
      const response = await axios.get(`${DISCORD_API_BASE}/users/@me/guilds/${GUILD_ID}/member`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      return response.data;
    } catch (error: any) {
      // User might not be in the server
      if (error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  }

  async getGuildInfo(): Promise<DiscordGuild> {
    // This requires a bot token for server info
    // For now, we'll return mock data but this should be replaced with bot token API calls
    return {
      id: GUILD_ID,
      name: 'Fakepixel Giveaways',
      member_count: 1250, // This should be fetched from Discord API with bot token
      approximate_member_count: 1250,
      approximate_presence_count: 350, // Active members
    };
  }

  async getServerMembers(): Promise<{ total: number; active: number; staff: number }> {
    // This requires bot token to fetch real data
    // For now returning mock data - should be replaced with actual Discord API calls
    const guildInfo = await this.getGuildInfo();
    
    return {
      total: guildInfo.member_count,
      active: guildInfo.approximate_presence_count,
      staff: 25, // Count of users with staff roles
    };
  }

  convertDiscordUserToInsert(discordUser: DiscordUserData, tokens: DiscordTokenResponse, guildMember: DiscordGuildMember | null): InsertDiscordUser {
    const userRoles = guildMember?.roles || [];
    const isStaff = this.isUserStaff(userRoles);

    return {
      discordId: discordUser.id,
      username: discordUser.username,
      discriminator: discordUser.discriminator,
      globalName: discordUser.global_name,
      avatar: discordUser.avatar,
      email: discordUser.email,
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token,
      roles: userRoles,
      isStaff,
    };
  }

  isUserStaff(roles: string[]): boolean {
    return roles.some(roleId => roleId in ROLE_HIERARCHY);
  }

  getUserPermissions(roles: string[]): string[] {
    const permissions = new Set<string>();
    
    for (const roleId of roles) {
      const role = ROLE_HIERARCHY[roleId as keyof typeof ROLE_HIERARCHY];
      if (role) {
        role.permissions.forEach(permission => permissions.add(permission));
      }
    }
    
    return Array.from(permissions);
  }

  getStaffByRole(staffMembers: DiscordUser[]): Record<string, DiscordUser[]> {
    const staffByRole: Record<string, DiscordUser[]> = {};
    
    // Initialize all roles
    Object.values(ROLE_HIERARCHY).forEach(role => {
      staffByRole[role.name] = [];
    });
    
    staffMembers.forEach(member => {
      const roles = member.roles || [];
      let highestRole = null;
      let lowestHierarchy = Infinity;
      
      // Find the highest role (lowest hierarchy number)
      for (const roleId of roles) {
        const role = ROLE_HIERARCHY[roleId as keyof typeof ROLE_HIERARCHY];
        if (role && role.hierarchy < lowestHierarchy) {
          lowestHierarchy = role.hierarchy;
          highestRole = role.name;
        }
      }
      
      if (highestRole) {
        staffByRole[highestRole].push(member);
      }
    });
    
    return staffByRole;
  }
}

export const discordAPI = DiscordAPI.getInstance();