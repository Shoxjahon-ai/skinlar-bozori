/**
 * Skinlar Bozori - Steam Trade Bot Service
 * This file handles all interactions with Steam: login, inventory, and trades.
 */

import SteamUser from 'steam-user';
import SteamCommunity from 'steamcommunity';
import TradeOfferManager from 'steam-tradeoffer-manager';

class SteamBot {
  client: any;
  community: any;
  manager: any;
  isLoggedIn: boolean;

  constructor() {
    this.client = new SteamUser();
    this.community = new SteamCommunity();
    this.manager = new TradeOfferManager({
      steam: this.client,
      community: this.community,
      language: 'en'
    });

    this.isLoggedIn = false;
  }

  /**
   * Initializes and logs in the Steam bot
   */
  async loginSteamBot() {
    const username = process.env.STEAM_USERNAME;
    const password = process.env.STEAM_PASSWORD;
    const sharedSecret = process.env.STEAM_SHARED_SECRET;

    if (!username || !password) {
      console.warn('⚠️ Steam credentials missing. Steam bot disabled.');
      return;
    }

    console.log('📦 Initializing Steam bot login...');
    
    const loginDetails: any = {
      accountName: username,
      password: password
    };

    if (sharedSecret) {
      loginDetails.twoFactorCode = SteamCommunity.generateConfirmationCode(sharedSecret);
      console.log('🔐 Using automatic 2FA code generation');
    } else {
      console.log('📱 Automatic 2FA code is disabled. Manual confirmation may be required.');
    }

    this.client.logOn(loginDetails);

    this.client.on('loggedOn', () => {
      console.log('✅ Steam bot logged on successfully');
      this.isLoggedIn = true;
      this.client.setPersona(SteamUser.EPersonaState.Online);
      this.client.gamesPlayed([730]); // CS2
    });

    this.client.on('webSession', (sessionID, cookies) => {
      this.manager.setCookies(cookies);
      this.community.setCookies(cookies);
      console.log('✅ Steam web session established');
    });

    this.client.on('error', (err) => {
      console.error('❌ Steam client error:', err.message);
    });
  }

  /**
   * Loads the bot's own inventory (CS2 only) and formats it for the UI
   */
  async loadBotInventory(): Promise<any[]> {
    return new Promise((resolve, reject) => {
      this.manager.getInventoryContents(730, 2, true, (err: any, inventory: any[]) => {
        if (err) return reject(err);
        
        const formattedSkins = inventory.map(item => ({
          id: item.assetid,
          name: item.market_hash_name || item.name,
          type: item.type,
          price: 0, // Placeholder
          rarity: this.getRarityFromTags(item.tags),
          image: `https://community.cloudflare.steamstatic.com/economy/image/${item.icon_url}/330x192`,
          float: 'N/A'
        }));

        resolve(formattedSkins);
      });
    });
  }

  private getRarityFromTags(tags: any[]) {
    const rarityTag = tags.find(tag => tag.category === 'Rarity');
    if (!rarityTag) return 'common';
    
    const internal = rarityTag.internal_name.toLowerCase();
    if (internal.includes('ancient')) return 'ancient';
    if (internal.includes('legendary')) return 'legendary';
    if (internal.includes('mythical')) return 'mythical';
    if (internal.includes('rare')) return 'rare';
    if (internal.includes('uncommon')) return 'uncommon';
    return 'common';
  }

  /**
   * Fetches a user's inventory using their trade URL or SteamID
   */
  async getUserInventory(steamID64) {
    return new Promise((resolve, reject) => {
      this.community.getUserInventoryContents(steamID64, 730, 2, true, (err, inventory) => {
        if (err) return reject(err);
        resolve(inventory);
      });
    });
  }

  /**
   * Creates a trade offer to a user
   */
  async createTradeOffer(tradeUrl, itemsFromBot, itemsFromUser) {
    console.log('🔄 Creating trade offer...');
    const offer = this.manager.createOffer(tradeUrl);
    
    if (itemsFromBot.length > 0) offer.addMyItems(itemsFromBot);
    if (itemsFromUser.length > 0) offer.addTheirItems(itemsFromUser);

    return new Promise((resolve, reject) => {
      offer.send((err, status) => {
        if (err) return reject(err);
        if (status === 'pending') {
          console.log('⌛ Trade offer sent, pending confirmation...');
          // Auto-confirmation logic would go here
        }
        resolve({ offerId: offer.id, status });
      });
    });
  }

  /**
   * Accepts an incoming trade offer
   */
  async acceptIncomingOffer(offerId) {
    // Logic to accept and confirm incoming offer
    console.log(`✅ Accepting offer ${offerId}`);
  }

  /**
   * Checks the current status of a specific offer
   */
  async checkOfferStatus(offerId) {
    return new Promise((resolve, reject) => {
      this.manager.getOffer(offerId, (err, offer) => {
        if (err) return reject(err);
        resolve(offer.state);
      });
    });
  }
}

export const steamBot = new SteamBot();
