export type UserMode = 'agent-pro' | 'ops-manager';

export type WaterwayId =
  | 'panama'
  | 'suez'
  | 'bosporus'
  | 'malacca'
  | 'cape'
  | 'kiel'
  | 'saint-lawrence'
  | 'all-7';

export interface PricingPlan {
  id: WaterwayId;
  name: string;
  flag: string;
  agentProPrice: number;
  opsManagerPrice: number;
  features: string[];
  comingSoon?: boolean;
  popular?: boolean;
}

export interface CheckoutSessionRequest {
  planId: WaterwayId;
  mode: UserMode;
  vesselCount?: number;
}
