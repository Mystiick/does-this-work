import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,                 // we use NgModule
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  // ---------- INPUTS (yellow cells) ----------
  listPrice      = 90000;
  offerPrice     = 100000;
  down25Pct       = 0;          // user can override the 25 %
  financing      = 100000;
  extraDown      = 0;
  interestRate   = 0.0075;      // 0.75 %  (monthly rate)
  months         = 180;
  extraPayments  = 0;

  // ---------- DERIVED ----------
  get totalDownPayment(): number {
    const base = this.offerPrice * 0.25;
    return (this.down25Pct || base) + this.extraDown;
  }

  get loanAmount(): number {
    return this.financing - this.totalDownPayment;
  }

  get monthlyMort(): number {
    const r = this.interestRate;
    const n = this.months;
    const p = this.loanAmount;
    if (r === 0) return p / n;
    return (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }

  get principal(): number {
    return this.loanAmount;
  }

  get interest(): number {
    return this.monthlyMort * this.months - this.principal;
  }

  get costOfLoan(): number {
    return this.principal + this.interest;
  }

  get totalMonthlyPayments(): number {
    return this.monthlyMort + this.extraPayments;
  }
}
