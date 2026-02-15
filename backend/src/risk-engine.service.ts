import { Injectable } from '@nestjs/common';
import type { SecuritySignals } from './security-check.service';

export interface RiskInput {
  security: SecuritySignals;
  aiFakeProbability?: number; // 0–1 from model-service
  behavioralFlagsScore?: number; // 0–1 from AI analysis
}

export interface RiskResult {
  riskScore: number; // 0–1
  finalRiskLevel: 'SAFE' | 'SUSPICIOUS' | 'HIGH_RISK';
}

@Injectable()
export class RiskEngineService {
  compute(input: RiskInput): RiskResult {
    const { security, aiFakeProbability = 0, behavioralFlagsScore = 0 } = input;

    // Domain age: younger domains are riskier.
    let domain_age_score = 0.5;
    if (typeof security.domainAgeDays === 'number') {
      if (security.domainAgeDays < 30) domain_age_score = 1.0;
      else if (security.domainAgeDays < 180) domain_age_score = 0.7;
      else if (security.domainAgeDays < 365) domain_age_score = 0.5;
      else if (security.domainAgeDays < 365 * 3) domain_age_score = 0.3;
      else domain_age_score = 0.1;
    }

    const malware_score = typeof security.malwareScore === 'number'
      ? security.malwareScore
      : 0;

    let ip_reputation = typeof security.ipReputationScore === 'number'
      ? security.ipReputationScore
      : 0.3;

    // SafeBrowsing flag bumps risk significantly
    if (security.safeBrowsingFlagged) {
      ip_reputation = Math.max(ip_reputation, 0.8);
    }

    const ai_fake_probability = Math.max(
      0,
      Math.min(1, aiFakeProbability),
    );

    const behavioral_flags_score = Math.max(
      0,
      Math.min(1, behavioralFlagsScore),
    );

    const risk_score =
      domain_age_score * 0.15 +
      malware_score * 0.25 +
      ip_reputation * 0.15 +
      ai_fake_probability * 0.25 +
      behavioral_flags_score * 0.20;

    let finalRiskLevel: RiskResult['finalRiskLevel'];
    if (risk_score >= 0.75) finalRiskLevel = 'HIGH_RISK';
    else if (risk_score >= 0.4) finalRiskLevel = 'SUSPICIOUS';
    else finalRiskLevel = 'SAFE';

    return { riskScore: risk_score, finalRiskLevel };
  }
}

