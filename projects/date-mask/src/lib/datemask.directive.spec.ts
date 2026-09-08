import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DateMaskDirective } from './datemask.directive';

@Component({
    selector: 'app-date-mask-host',
    imports: [DateMaskDirective],
    template: '<input type="text" dateMask />'
})
class DateMaskHostComponent {}

describe('DateMaskDirective', () => {
  let input: HTMLInputElement;

  const setInput = (value: string, cursor = value.length): void => {
    input.value = value;
    input.setSelectionRange(cursor, cursor);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DateMaskHostComponent],
    }).compileComponents();

    const fixture = TestBed.createComponent(DateMaskHostComponent);
    fixture.detectChanges();
    input = fixture.nativeElement.querySelector('input');
  });

  it('formats digits as the user types', () => {
    const sequence = ['3', '1', '1', '2', '2', '0', '2', '5'];
    sequence.forEach((digit) => {
      setInput(`${input.value.replace(/\D/g, '')}${digit}`);
    });

    expect(input.value).toBe('31-12-2025');
    expect(input.selectionStart).toBe(10);
  });

  it('normalizes pasted content by removing non-digit separators', () => {
    setInput('31/12/2025', 10);

    expect(input.value).toBe('31-12-2025');
    expect(input.validity.customError).toBeFalse();
  });

  it('supports replacing selected text', () => {
    setInput('31-11-2025', 10);
    input.setSelectionRange(3, 5);
    setInput('31-12-2025', 5);

    expect(input.value).toBe('31-12-2025');
    expect(input.selectionStart).toBe(5);
  });

  it('keeps caret near edited area after removing a separator', () => {
    setInput('31-12-2025', 10);
    setInput('3112-2025', 2);

    expect(input.value).toBe('31-12-2025');
    expect(input.selectionStart).toBe(2);
  });

  it('flags an invalid calendar day as invalid instead of clearing the value', () => {
    setInput('31-02-2025', 10);

    expect(input.value).toBe('31-02-2025');
    expect(input.validity.customError).toBeTrue();
  });

  it('accepts leap years and rejects non-leap years', () => {
    setInput('29-02-2000', 10);
    expect(input.value).toBe('29-02-2000');
    expect(input.validity.customError).toBeFalse();

    setInput('29-02-1901', 10);
    expect(input.value).toBe('29-02-1901');
    expect(input.validity.customError).toBeTrue();
  });
});
