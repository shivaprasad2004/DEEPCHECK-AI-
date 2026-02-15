import { Injectable, Logger } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';

interface SecuritySignals {
  domainAgeDays?: number;
  malwareScore?: number;
  ipReputationScore?: number;
  safeBrowsingFlagged?: boolean;
}

@Injectable()
export class SecurityCheckService {
  private readonly logger = new Logger(SecurityCheckService.name);
  private readonly http: AxiosInstance;

  constructor() {
    this.http = axios.create({
      timeout: 7000,
    });
  }

  async getDomainAgeDays(domain: string): Promise<number | undefined> {
    // Placeholder: in production, call a WHOIS API provider.
    // We return undefined if anything fails so the risk engine can degrade gracefully.
    try {
      const whoisApi = process.env.WHOIS_API_URL;
      const whoisKey = process.env.WHOIS_API_KEY;
      if (!whoisApi || !whoisKey) {
        return undefined;
      }
      const res = await this.http.get(whoisApi, {
        params: { domain, apiKey: whoisKey },
      });
      const createdAt = res.data?.createdDate || res.data?.created_at;
      if (!createdAt) return undefined;
      const created = new Date(createdAt);
      const diffMs = Date.now() - created.getTime();
      return Math.floor(diffMs / (1000 * 60 * 60 * 24));
    } catch (err: any) {
      this.logger.warn(`WHOIS lookup failed for ${domain}: ${err.message}`);
      return undefined;
    }
  }

  async checkVirusTotal(url: string): Promise<number | undefined> {
    try {
      const apiKey = process.env.VIRUSTOTAL_API_KEY;
      if (!apiKey) return undefined;

      const res = await this.http.post(
        'https://www.virustotal.com/api/v3/urls',
        new URLSearchParams({ url }).toString(),
        {
          headers: {
            'x-apikey': apiKey,
            'content-type': 'application/x-www-form-urlencoded',
          },
        },
      );

      const id = res.data?.data?.id;
      if (!id) return undefined;

      const analysisRes = await this.http.get(
        `https://www.virustotal.com/api/v3/analyses/${id}`,
        {
          headers: { 'x-apikey': apiKey },
        },
      );

      const stats = analysisRes.data?.data?.attributes?.stats;
      if (!stats) return undefined;

      const malicious = stats.malicious ?? 0;
      const suspicious = stats.suspicious ?? 0;
      const total =
        malicious + suspicious + (stats.harmless ?? 0) + (stats.undetected ?? 0);
      if (!total) return undefined;

      // 0–1 score where 1 = many engines flag as malicious
      return Math.min(1, (malicious + suspicious) / total);
    } catch (err: any) {
      this.logger.warn(`VirusTotal check failed for ${url}: ${err.message}`);
      return undefined;
    }
  }

  async checkSafeBrowsing(url: string): Promise<boolean | undefined> {
    try {
      const apiKey = process.env.GOOGLE_SAFE_BROWSING_KEY;
      if (!apiKey) return undefined;

      const endpoint = `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${apiKey}`;
      const body = {
        client: {
          clientId: 'deepcheck-ai',
          clientVersion: '1.0.0',
        },
        threatInfo: {
          threatTypes: [
            'MALWARE',
            'SOCIAL_ENGINEERING',
            'UNWANTED_SOFTWARE',
            'POTENTIALLY_HARMFUL_APPLICATION',
          ],
          platformTypes: ['ANY_PLATFORM'],
          threatEntryTypes: ['URL'],
          threatEntries: [{ url }],
        },
      };

      const res = await this.http.post(endpoint, body);
      const matches = res.data?.matches;
      return Array.isArray(matches) && matches.length > 0;
    } catch (err: any) {
      this.logger.warn(
        `SafeBrowsing check failed for ${url}: ${err.message}`,
      );
      return undefined;
    }
  }

  async getIpReputation(ip: string): Promise<number | undefined> {
    // Placeholder: integrate your IP reputation provider here.
    try {
      const ipApi = process.env.IP_REPUTATION_API_URL;
      const ipKey = process.env.IP_REPUTATION_API_KEY;
      if (!ipApi || !ipKey) return undefined;

      const res = await this.http.get(ipApi, {
        params: { ip, apiKey: ipKey },
      });
      const score = res.data?.score;
      if (typeof score !== 'number') return undefined;
      // Normalize 0–100 → 0–1 where 1 = worst reputation
      return Math.max(0, Math.min(1, score / 100));
    } catch (err: any) {
      this.logger.warn(`IP reputation lookup failed for ${ip}: ${err.message}`);
      return undefined;
    }
  }

  async collectSignals(url: string, domain: string, ip?: string): Promise<SecuritySignals> {
    const [domainAgeDays, malwareScore, safeBrowsingFlagged, ipReputationScore] =
      await Promise.all([
        this.getDomainAgeDays(domain),
        this.checkVirusTotal(url),
        this.checkSafeBrowsing(url),
        ip ? this.getIpReputation(ip) : Promise.resolve(undefined),
      ]);

    return {
      domainAgeDays,
      malwareScore,
      ipReputationScore,
      safeBrowsingFlagged,
    };
  }
}

export type { SecuritySignals };

