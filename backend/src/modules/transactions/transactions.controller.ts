import { Controller, Get, Delete, Param, Query, Inject, BadRequestException } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_CLIENT } from '../supabase/supabase.module';

@Controller('transactions')
export class TransactionsController {
  constructor(
    @Inject(SUPABASE_CLIENT) private readonly supabase: SupabaseClient,
  ) {}

  @Delete('statements/:id')
  async deleteStatement(@Param('id') id: string, @Query('userId') userId: string) {
    if (!userId) throw new BadRequestException('userId is required');

    // Transactions with CASCADE delete enabled in Supabase will be automatically deleted.
    // If not enabled, we manually delete them first.
    await this.supabase.from('transactions').delete().eq('statement_id', id).eq('user_id', userId);
    
    const { data, error } = await this.supabase
      .from('statements')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);
      
    if (error) throw new BadRequestException(error.message);

    // Note: Re-calculating holdings after deleting a statement 
    // requires a more complex logic, but deleting the statement is the priority.
    
    return { success: true, message: 'Statement and associated transactions deleted' };
  }

  @Delete('statements')
  async deleteAllStatements(@Query('userId') userId: string) {
    if (!userId) throw new BadRequestException('userId is required');

    // Wipe transactions first
    await this.supabase.from('transactions').delete().eq('user_id', userId);
    
    // Wipe statements
    const { error: stmtError } = await this.supabase.from('statements').delete().eq('user_id', userId);
    if (stmtError) throw new BadRequestException(stmtError.message);
    
    // Wipe holdings to completely reset user data
    const { error: holdError } = await this.supabase.from('holdings').delete().eq('user_id', userId);
    if (holdError) throw new BadRequestException(holdError.message);

    return { success: true, message: 'All statements, transactions and holdings reset' };
  }

  @Get()
  async list(
    @Query('userId') userId: string,
    @Query('statementId') statementId?: string,
    @Query('type') type?: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('limit') limit = '100',
    @Query('offset') offset = '0',
  ) {
    let query = this.supabase
      .from('transactions')
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .order('date', { ascending: false })
      .range(parseInt(offset), parseInt(offset) + parseInt(limit) - 1);

    if (statementId) query = query.eq('statement_id', statementId);
    if (type) query = query.eq('type', type);
    if (from) query = query.gte('date', from);
    if (to) query = query.lte('date', to);

    const { data, count, error } = await query;
    if (error) throw error;
    return { data, total: count };
  }

  @Get('statements')
  async listStatements(@Query('userId') userId: string) {
    const { data, error } = await this.supabase
      .from('statements')
      .select('*')
      .eq('user_id', userId)
      .order('period_start', { ascending: false });
    if (error) throw error;
    return data;
  }

  @Get('holdings')
  async holdings(@Query('userId') userId: string) {
    const { data, error } = await this.supabase
      .from('holdings')
      .select('*')
      .eq('user_id', userId)
      .gt('quantity', 0)
      .order('total_invested', { ascending: false });
    if (error) throw error;
    return data;
  }
}
