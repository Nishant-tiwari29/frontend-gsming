import { ethers } from 'ethers';

// Contract ABI - Only the two functions we need
const CONTRACT_ABI = [
  "function updateRacerStats(uint256 racerId, uint256 speed, uint256 handling, uint256 aggression) external",
  "function updateFinalPrice(uint256 racerId, uint256 finalPrice) external"
];

const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000';

class BlockchainService {
  constructor() {
    this.provider = null;
    this.signer = null;
    this.contract = null;
  }

  async connectWallet() {
    if (typeof window.ethereum !== 'undefined') {
      try {
        // Request account access
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        
        // Create provider and signer
        this.provider = new ethers.BrowserProvider(window.ethereum);
        this.signer = await this.provider.getSigner();
        this.contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, this.signer);
        
        const address = await this.signer.getAddress();
        return { success: true, address };
      } catch (error) {
        console.error('Wallet connection failed:', error);
        return { success: false, error: error.message };
      }
    } else {
      return { success: false, error: 'MetaMask not installed' };
    }
  }

  async getWalletAddress() {
    if (this.signer) {
      return await this.signer.getAddress();
    }
    return null;
  }

  async updateRacerStats(racerId, newAttributes) {
    if (!this.contract) {
      throw new Error('Wallet not connected');
    }

    try {
      const { speed, handling, aggression } = newAttributes;
      const tx = await this.contract.updateRacerStats(
        racerId,
        speed,
        handling,
        aggression
      );
      
      const receipt = await tx.wait();
      return { success: true, txHash: receipt.hash };
    } catch (error) {
      console.error('Update stats failed:', error);
      throw error;
    }
  }

  async updateFinalPrice(racerId, finalBid) {
    if (!this.contract) {
      throw new Error('Wallet not connected');
    }

    try {
      const priceInWei = ethers.parseEther(finalBid.toString());
      const tx = await this.contract.updateFinalPrice(racerId, priceInWei);
      
      const receipt = await tx.wait();
      return { success: true, txHash: receipt.hash };
    } catch (error) {
      console.error('Update price failed:', error);
      throw error;
    }
  }

  async isConnected() {
    return this.signer !== null;
  }
}

export default new BlockchainService();

