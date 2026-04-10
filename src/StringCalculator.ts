export class StringCalculator {
  add(numbers: string): number {
    if (!numbers || numbers.length === 0) return 0;

    let rawNumbers = numbers;
    let delimiter = ',';

    if (numbers.startsWith('//')) {
      const lines = numbers.split('\n');
      const delimiterLine = lines[0];
      delimiter = delimiterLine.slice(2);
      rawNumbers = lines.slice(1).join('\n');
    }

    const escapedDelimiter = delimiter.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const parts = rawNumbers.split(new RegExp(escapedDelimiter));
    const negatives: number[] = [];
    let sum = 0;

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i].trim();
      if (part === '') continue;

      const value = Number.parseInt(part, 10);
      if (value < 0) negatives.push(value);
      sum += value;
    }

    if (negatives.length > 0) {
      throw new Error(`Nombres negatifs interdits : ${negatives.join(', ')}`);
    }

    return sum;
  }
}