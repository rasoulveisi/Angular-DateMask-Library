import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[dateMask]',
  standalone: true
})
export class DateMaskDirective {
  private static readonly COMPLETE_DATE_LENGTH = 10;
  private static readonly MAX_DIGITS = 8;
  private static readonly MIN_YEAR = 1900;
  private static readonly MAX_YEAR = 2099;

  @HostListener('input', ['$event']) public onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const rawValue = input.value;
    const cursorEnd = input.selectionEnd ?? rawValue.length;
    const digitsBeforeCursor = this.countDigits(rawValue.slice(0, cursorEnd));
    const digitsOnly = this.extractDigits(rawValue);

    const maskedValue = this.maskValue(digitsOnly);
    input.value = maskedValue;
    input.setCustomValidity(this.getValidationMessage(maskedValue));
    input.setSelectionRange(this.getCursorFromDigits(digitsBeforeCursor), this.getCursorFromDigits(digitsBeforeCursor));
  }

  private countDigits(value: string): number {
    return value.replace(/\D/g, '').length;
  }

  private extractDigits(value: string): string {
    return value.replace(/\D/g, '').slice(0, DateMaskDirective.MAX_DIGITS);
  }

  private maskValue(digits: string): string {
    const day = digits.slice(0, 2);
    const month = digits.slice(2, 4);
    const year = digits.slice(4, 8);

    if (digits.length <= 2) {
      return day;
    }

    if (digits.length <= 4) {
      return `${day}-${month}`;
    }

    return `${day}-${month}-${year}`;
  }

  private getCursorFromDigits(digits: number): number {
    let maskedCursor = digits;

    if (digits > 2) {
      maskedCursor++;
    }

    if (digits > 4) {
      maskedCursor++;
    }

    return Math.min(maskedCursor, DateMaskDirective.COMPLETE_DATE_LENGTH);
  }

  private getValidationMessage(value: string): string {
    if (value.length !== DateMaskDirective.COMPLETE_DATE_LENGTH) {
      return '';
    }

    if (!/^\d{2}-\d{2}-\d{4}$/.test(value)) {
      return 'Date must use DD-MM-YYYY format.';
    }

    const [dayText, monthText, yearText] = value.split('-');
    const day = Number(dayText);
    const month = Number(monthText);
    const year = Number(yearText);

    if (year < DateMaskDirective.MIN_YEAR || year > DateMaskDirective.MAX_YEAR) {
      return `Year must be between ${DateMaskDirective.MIN_YEAR} and ${DateMaskDirective.MAX_YEAR}.`;
    }

    const parsed = new Date(year, month - 1, day);
    const parsedValue = `${String(parsed.getDate()).padStart(2, '0')}-${String(parsed.getMonth() + 1).padStart(2, '0')}-${parsed.getFullYear()}`;
    return parsedValue === value ? '' : 'Date is not a valid calendar date.';
  }
}
