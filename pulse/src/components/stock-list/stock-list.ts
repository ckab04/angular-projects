import { Component, DestroyRef, inject, signal, computed, effect } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MarketService } from '../../services/market.service';
import { Stock } from '../../models/stock';
import { StockRow } from '../stock-row/stock-row';

const WATCHLIST_KEY = 'pulse.watchlist';

function loadWatchList(): Set<string> {
  try {
    const raw = localStorage.getItem(WATCHLIST_KEY);
    if (!raw) return new Set();
    const saved: unknown[] = JSON.parse(raw);
    // Storage is outside our control (old formats, manual edits): keep only valid symbols.
    return new Set(saved.filter((item): item is string => typeof item === 'string'));
  } catch {
    return new Set();
  }
}

@Component({
  imports: [StockRow, CurrencyPipe],
  selector: 'app-stock-list',
  styleUrl: './stock-list.scss',
  templateUrl: './stock-list.html',
})
export class StockListComponent {
  private marketService = inject(MarketService);
  stocks: Stock[] = this.marketService.generateStocks();

  private readonly watchListState = signal<ReadonlySet<string>>(loadWatchList());
  readonly watchList = this.watchListState.asReadonly();
  term = signal('');
  // One clock for the whole table; each row gets it as an input.
  readonly now = signal(Date.now());

  watchedStock = computed(() => this.watchList().size);

  constructor() {
    const timer = setInterval(() => this.now.set(Date.now()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));

    effect(() => {
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify([...this.watchList()]));
    });
  }

  watchListValues = computed(() => {
    const watched = this.watchList();
    return this.stocks
      .filter((stock) => watched.has(stock.symbol))
      .reduce((sum, stock) => sum + stock.price, 0);
  });

  toggleWatch(symbol: string) {
    this.watchListState.update((current) => {
      const next = new Set(current);
      if (next.has(symbol)) {
        next.delete(symbol);
      } else {
        next.add(symbol);
      }
      return next;
    });
  }

  isInWatchList(stock: Stock): boolean {
    return this.watchList().has(stock.symbol);
  }

  onSearchInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.term.set(value);
  }
}
