import { Component, computed, input, output } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Stock } from '../../models/stock';
import { ChangePipe } from '../../pipes/change-pipe';
import { CompactNumberPipe } from '../../pipes/compact-number-pipe';
import { RelativeNumberPipe } from '../../pipes/relative-number';
import { HighLightPipe } from '../../pipes/highlight.pipe';
import { AppFlash } from '../../directives/appflash.directive';

@Component({
  imports: [
    CurrencyPipe,
    DatePipe,
    ChangePipe,
    CompactNumberPipe,
    RelativeNumberPipe,
    HighLightPipe,
    AppFlash,
  ],
  selector: 'app-stock-row',
  styleUrl: './stock-row.scss',
  templateUrl: './stock-row.html',
})
export class StockRow {
  stockInput = input.required<Stock>();
  isStockPresent = input.required<boolean>();
  searchedTerm = input.required<string>();
  now = input.required<number>();

  // Named after what the user did; the parent decides what it means.
  watchToggled = output<string>();

  isUp = computed(() => this.stockInput().price > this.stockInput().previousClose);
  isDown = computed(() => this.stockInput().price < this.stockInput().previousClose);

  toggleWatch() {
    this.watchToggled.emit(this.stockInput().symbol);
  }
}
