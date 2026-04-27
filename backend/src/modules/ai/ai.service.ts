import { Injectable, Inject } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Groq from 'groq-sdk';
import { SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_CLIENT } from '../supabase/supabase.module';
import { AnalyticsService } from '../analytics/analytics.service';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

@Injectable()
export class AiService {
  private readonly groq: Groq;

  constructor(
    config: ConfigService,
    @Inject(SUPABASE_CLIENT) private readonly supabase: SupabaseClient,
    private readonly analytics: AnalyticsService,
  ) {
    this.groq = new Groq({ apiKey: config.getOrThrow('GROQ_API_KEY') });
  }

  async chat(userId: string, userMessage: string): Promise<string> {
    // Historique des 20 derniers messages
    const { data: history } = await this.supabase
      .from('chat_messages')
      .select('role, content')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(20);

    const messages: ChatMessage[] = (history ?? []).reverse();

    // Contexte portefeuille
    const kpis = await this.analytics.getKPIs(userId).catch(() => null);
    const contextStr = kpis
      ? `
Portfolio summary:
- Net P&L: €${kpis.netPnL.toFixed(2)} (${kpis.pnlPercent.toFixed(2)}%)
- Total invested: €${kpis.totalInvested.toFixed(2)}
- Total buy volume: €${kpis.totalBuyAmount.toFixed(2)}
- Total sell volume: €${kpis.totalSellAmount.toFixed(2)}
- Interest earned: €${kpis.totalInterestEarned.toFixed(2)}
- Dividends: €${kpis.totalDividendsEarned.toFixed(2)}
- Risk score: ${kpis.riskScore.overall}/100 (${kpis.riskScore.label})
- Assets held: ${kpis.assetAllocation.map((a) => `${a.name} (${a.percent.toFixed(0)}%)`).join(', ')}
- Identified risks: ${kpis.riskScore.breakdown.join('; ')}
- Good decisions: ${kpis.decisions.good.map((d) => d.label).join(', ')}
- Issues: ${kpis.decisions.bad.map((d) => d.label).join(', ')}
`
      : 'No portfolio data available yet.';

    const systemPrompt = `You are a friendly and expert investment advisor for Trade Republic users. You answer in the same language as the user (French or English). You have full access to the user's portfolio data and provide:

1. Personalised analysis of their investment decisions
2. Risk assessment and warnings
3. Concrete improvement suggestions
4. Tax considerations (French PFU 30% flat tax)
5. Market context when relevant

Always be specific, cite actual figures from their portfolio, and be honest about risks without being alarmist. Never provide generic advice — always reference their actual numbers.

${contextStr}`;

    messages.push({ role: 'user', content: userMessage });

    const response = await this.groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile', // gratuit et très capable
      max_tokens: 1024,
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages,
      ],
    });

    const assistantMessage = response.choices[0]?.message?.content ?? '';

    // Persiste les messages
    await this.supabase.from('chat_messages').insert([
      { user_id: userId, role: 'user', content: userMessage },
      { user_id: userId, role: 'assistant', content: assistantMessage },
    ]);

    return assistantMessage;
  }

  async clearHistory(userId: string) {
    await this.supabase.from('chat_messages').delete().eq('user_id', userId);
    return { cleared: true };
  }
}