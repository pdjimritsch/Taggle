/** Imported types */
import { TimeInterval } from '../types/declarations';

export class TimeSpan {
  public static Zero: TimeSpan = new TimeSpan(0, 0, 0, 0, 0);
  public readonly NanosecondsPerTick = 100;
  public readonly TicksPerMicrosecond = 10;
  public readonly TicksPerMillisecond = 10000;
  public readonly TicksPerSecond = 10000000;
  public readonly TicksPerMinute = 600000000;
  public readonly TicksPerHour = 36000000000;
  private _nanoseconds = 0;
  private _microseconds = 0;
  private _milliseconds = 0;
  private _seconds = 0;
  private _minutes = 0;
  private _hours = 0;
  private _days = 0;
  constructor(days: number, hours: number, minutes: number, seconds: number, milliseconds: number, microseconds = 0, nanoseconds = 0) {
    this._days = days;
    this._hours = hours;
    this._minutes = minutes;
    this._seconds = seconds;
    this._milliseconds = milliseconds;
    this._microseconds = microseconds;
    this._nanoseconds = nanoseconds;
  }
  /** Properties */
  public get Days(): number {
    return this._days;
  }
  public get Hours(): number {
    return this._hours;
  }
  public get Minutes(): number {
    return this._minutes;
  }
  public get Seconds() : number {
    return this._seconds;
  }
  public get Milliseconds(): number {
    return this._milliseconds;
  }
  public get Microseconds(): number {
    return this._microseconds;
  }
  public get Nanoseconds() : number {
    return this._nanoseconds;
  }

  /** Static Functions */

  /**
   *
   * @param dt
   * @returns
   */
  public static DaysFromDate(dt: Date): number {
    return TimeSpan.DaysInMonthAndYear(dt.getMonth(), dt.getFullYear());
  }

  /**
   *
   * @param month
   * @param year
   * @returns
   */
  public static DaysInMonthAndYear(month: number, year: number): number {
    if (month > 11 || month < 0) return 0;
    if (month === 0 || month === 2 || month === 4 ||
      month === 6 || month === 7 || month === 9 || month === 11) {
      return 31;
    }
    if (month === 3 || month === 5 || month === 8 || month === 10) {
      return 30;
    }
    if (month === 1 && (year % 4 === 0) && (year % 100) !== 0) {
      return 29;
    }
    return 28;
  }

  /**
   *
   * @param milliseconds
   */
  public static Delay(milliseconds: number, callback?: () => void): void {
    const dt = new Date();
    const expiry = dt.getTime() + milliseconds;
    while ((new Date()).getTime() <= expiry);
    if (callback !== undefined && callback !== null) {
      callback();
    }
  }

  /**
   * Returns the number of milliseconds between the two dates
   * @param first
   * @param last
   */
  public static Difference(first: Date, last: Date): number {
    return last.getTime() - first.getTime();
  }

  /**
   *
   * @param value
   * @param compareTo
   * @returns
   */
  public static Equals(value: TimeSpan, compareTo: TimeSpan): boolean {
    if (value.Nanoseconds !== compareTo.Nanoseconds) return false;
    if (value.Microseconds !== compareTo.Microseconds) return false;
    if (value.Milliseconds !== compareTo.Milliseconds) return false;
    if (value.Seconds !== compareTo.Seconds) return false;
    if (value.Minutes !== compareTo.Minutes) return false;
    if (value.Hours !== compareTo.Hours) return false;
    return (value.Days === compareTo.Days);
  }

  /**
   *
   * @param dt
   * @returns
   */
  public static FromDate(dt: Date): number {
    return dt.getTime();
  }

  /**
   * @description
   *  => Creates a timespan object from the specified
   *     number of days.
   * @param days => Prescribed number of days
   * @returns => TimeSpan object.
   */
  public static FromDays(days: number): TimeSpan {
    if (days <= 0) return TimeSpan.Zero;
    return new TimeSpan(days, 0, 0, 0, 0, 0, 0);
  }


  /**
   * @description
   *  => Creates a timespan object from the specified
   *     number of hours.
   * @param hours => Prescribed number of hours
   * @returns => TimeSpan object.
   */
  public static FromHours(hours: number): TimeSpan {
    if (hours <= 0) return TimeSpan.Zero;
    const days = Math.round(hours / 24);
    hours %= 24;
    return new TimeSpan(days, hours, 0, 0, 0, 0, 0);
  }

  /**
   * @description
   *  => Creates a timespan object from the specified
   *     number of microseconds.
   * @param microseconds => Prescribed number of days
   * @returns => TimeSpan object.
   */
  public static FromMicroseconds(microseconds: number): TimeSpan {
    if (microseconds < 0) return TimeSpan.Zero;
    let milliseconds = Math.round(microseconds / 1000);
    microseconds = Math.round(microseconds % 1000);
    let seconds = Math.round(milliseconds / 1000);
    milliseconds %= 1000;
    let minutes = Math.round(seconds / 60);
    seconds %= 60;
    let hours = Math.round(minutes / 60);
    minutes %= 60;
    const days = Math.round(hours / 24);
    hours %= 24;
    return new TimeSpan(days, hours, minutes, seconds, milliseconds, microseconds);

  }

  /**
   * @description
   *  => Creates a timespan object from the specified
   *     number of days.
   * @param days => Prescribed number of milliseconds
   * @returns => TimeSpan object.
   */
  public static FromMilliseconds(milliseconds: number): TimeSpan {
    if (milliseconds <= 0) return TimeSpan.Zero;
    let seconds = Math.round(milliseconds / 1000);
    milliseconds %= 1000;
    let minutes = Math.round(seconds / 60);
    seconds %= 60;
    let hours = Math.round(minutes / 60);
    minutes %= 60;
    const days = Math.round(hours / 24);
    hours %= 24;
    return new TimeSpan(days, hours, minutes, seconds, milliseconds);
  }

  /**
   * @description
   *  => Creates a timespan object from the specified
   *     number of minutes.
   * @param minutes => Prescribed number of minutes
   * @returns => TimeSpan object.
   */
  public static FromMinutes(minutes: number): TimeSpan {
    if (minutes <= 0) return TimeSpan.Zero;
    let hours = Math.round(minutes / 60);
    minutes %= 60;
    const days = Math.round(hours / 24);
    hours %= 24;
    return new TimeSpan(days, hours, minutes, 0, 0, 0, 0);
  }

  /**
   * @description
   *  => Creates a timespan object from the specified
   *     number of nanoseconds.
   * @param days => Prescribed number of nanoseconds
   * @returns => TimeSpan object.
   */
  public static FromNanoseconds(nanoseconds: number): TimeSpan {
    if (nanoseconds < 0) return TimeSpan.Zero;
    let microseconds = Math.round(nanoseconds / 1000);
    nanoseconds = Math.round(nanoseconds % 1000);
    let milliseconds = Math.round(microseconds / 1000);
    microseconds = Math.round(microseconds % 1000);
    let seconds = Math.round(milliseconds / 1000);
    milliseconds %= 1000;
    let minutes = Math.round(seconds / 60);
    seconds %= 60;
    let hours = Math.round(minutes / 60);
    minutes %= 60;
    const days = Math.round(hours / 24);
    hours %= 24;
    return new TimeSpan(days, hours, minutes, seconds, milliseconds, microseconds, nanoseconds);

  }

  /**
   * @description
   *  => Creates a timespan object from the specified
   *     number of seconds.
   * @param days => Prescribed number of seconds
   * @returns => TimeSpan object.
   */
  public static FromSeconds(seconds: number): TimeSpan {
    if (seconds < 0) return TimeSpan.Zero;
    let minutes = Math.round(seconds / 60);
    seconds = Math.round(seconds % 60);
    let hours = Math.round(minutes / 60);
    minutes %= 60;
    const days = Math.round(hours / 24);
    hours %= 24;
    return new TimeSpan(days, hours, minutes, seconds, 0, 0, 0);
  }

  /**
   *
   * @param dt
   * @param span
   * @returns
   */
  public static GetDate(dt: Date, span: TimeSpan): Date {
    let value = dt.getTime();
    value += span.Milliseconds;
    value += (span.Seconds * 1000);
    value += (span.Minutes * 1000 * 60);
    value += (span.Hours * 1000 * 60 * 60);
    value += (span.Days * 1000 * 60 * 60 * 24);
    return new Date(value);
  }

  /**
   *
   * @param span
   * @param interval
   * @returns
   */
  public static GetIntervalExpiry(
    span?: TimeSpan | undefined | null,
    interval?: TimeInterval | undefined | null): string {
    /** seconds, minutes, hours and days are acknowledged only */
    if (span !== undefined && span !== null) {
      const days = span.Days;
      const hours = span.Hours;
      const minutes = span.Minutes;
      const seconds = span.Seconds;
      if (interval !== undefined && interval !== null) {
        if (interval === 'y' || interval === 'mnth') {
          return `${days}d`;
        } else if (interval === 'w') {
          return `${Math.round(days / 7) + 1}w`;
        } else if (interval === 'd') {
          return `${days}d`;
        } else if (interval === 'h') {
          return `${days * 24 + hours}h`;
        } else if (interval === 'm') {
          return `${(days * 24 * 60) + (hours * 60) + minutes}m`;
        } else if (interval === 's') {
          return `${(days * 24 * 60 * 60) + (hours * 60 * 60) + (minutes * 60) + seconds}s`;
        }
      }
    }
    return '1h';
  }

  /**
   * @description
   *    => Gets the difference between 2 Date objects.
   * @param first => Date object
   * @param last => Date object.
   * @returns
   *    => Returns the time span reference between the two dates.
   */
  public static GetTimeSpanFromDates(first: Date, last: Date) : TimeSpan {

    let milliseconds = TimeSpan.Difference(first, last);
    if (milliseconds < 0) {
      return TimeSpan.Zero;
    }

    let seconds = Math.round(milliseconds / 1000);
    milliseconds %= 1000;

    let minutes = Math.round(seconds / 60);
    seconds %= 60;

    let hours = Math.round(minutes / 60);
    minutes %= 60;

    const days = Math.round(hours / 24);
    hours %= 24;

    return new TimeSpan(days, hours, minutes, seconds, milliseconds);
  }

  /**
   * @description
   *    =>  Casts the TimeSpan object into the
   *        equivalent number of days.
   * @param span
   *    => TimeSpan object.
   * @returns
   *    => Number of days contained with the
   *       TimeSpan object.
   */
  public static ToDays(span: TimeSpan): number {
    if (TimeSpan.Equals(TimeSpan.Zero, span)) {
      return 0;
    }
    let days = span.Days;
    days += (span.Hours / 24);
    days += (span.Minutes / (60 * 24));
    days += (span.Seconds / (60 * 60 * 24));
    days += (span.Milliseconds / (1000 * 60 * 60 * 24));
    days += (span.Microseconds / (1000 * 1000 * 60 * 60 * 24));
    days += (span.Nanoseconds / (1000 * 1000 * 1000 * 60 * 60 * 24));
    return days;
  }


  /**
   * @description
   *    =>  Casts the TimeSpan object into the
   *        equivalent number of minutes.
   * @param span
   *    => TimeSpan object.
   * @returns
   *    => Number of minutes contained with the
   *       TimeSpan object.
   */
  public static ToHours(span: TimeSpan): number {
    let hours = span.Days * 24;
    hours += span.Hours;
    hours += (span.Minutes / 60);
    hours += (span.Seconds / (60 * 60));
    hours += (span.Milliseconds / (1000 * 60 * 60));
    hours += (span.Microseconds / (1000 * 1000 * 60 * 60));
    hours += (span.Nanoseconds / (1000 * 1000 * 1000 * 60 * 60));
    return hours;
  }


  /**
   * @description
   *    =>  Casts the TimeSpan object into the
   *        equivalent number of microseconds.
   * @param span
   *    => TimeSpan object.
   * @returns
   *    => Number of microseconds contained with the
   *       TimeSpan object.
   */
  public static ToMicroseconds(span: TimeSpan): number {
    if (TimeSpan.Equals(TimeSpan.Zero, span)) {
      return 0;
    }
    let value = span.Microseconds;
    value += (span.Milliseconds * 1000);
    value += (span.Seconds * 1000 * 1000);
    value += (span.Minutes * 1000 * 1000 * 60);
    value += (span.Hours * 1000 * 1000 * 60 * 60);
    value += (span.Days * 1000 * 1000 * 60 * 60 * 24);
    return value;
  }

  /**
   * @description
   *    =>  Casts the TimeSpan object into the
   *        equivalent number of milliseconds.
   * @param span
   *    => TimeSpan object.
   * @returns
   *    => Number of milliseconds contained with the
   *       TimeSpan object.
   */
  public static ToMilliseconds(span: TimeSpan): number {
    if (TimeSpan.Equals(TimeSpan.Zero, span)) {
      return 0;
    }
    let value = span.Milliseconds;
    value += (span.Seconds * 1000);
    value += (span.Minutes * 1000 * 60);
    value += (span.Hours * 1000 * 60 * 60);
    value += (span.Days * 1000 * 60 * 60 * 24);
    return value;
  }

  /**
   * @description
   *    =>  Casts the TimeSpan object into the
   *        equivalent number of minutes.
   * @param span
   *    => TimeSpan object.
   * @returns
   *    => Number of minutes contained with the
   *       TimeSpan object.
   */
  public static ToMinutes(span: TimeSpan): number {
    if (TimeSpan.Equals(TimeSpan.Zero, span)) {
      return 0;
    }
    let value = span.Nanoseconds / (1000 * 1000 * 1000 * 60);
    value += span.Microseconds / (1000 * 1000 * 60);
    value += span.Milliseconds / (1000 * 60);
    value += span.Seconds / 60;
    value += span.Minutes;
    value += (span.Hours * 60);
    value += (span.Days * 60 * 24);
    return value;
  }

  /**
   * @description
   *    =>  Casts the TimeSpan object into the
   *        equivalent number of nanoseconds.
   * @param span
   *    => TimeSpan object.
   * @returns
   *    => Number of nanoseconds contained with the
   *       TimeSpan object.
   */
  public static ToNanoseconds(span: TimeSpan): number {
    if (TimeSpan.Equals(TimeSpan.Zero, span)) {
      return 0;
    }
    let value = span.Nanoseconds;
    value += (span.Microseconds * 1000);
    value += (span.Milliseconds * 1000 * 1000);
    value += (span.Seconds * 1000 * 1000 * 1000);
    value += (span.Minutes * 1000 * 1000 * 1000 * 60);
    value += (span.Hours * 1000 * 1000 * 1000 * 60 * 60);
    value += (span.Days * 1000 * 1000 * 1000 * 60 * 60 * 24);
    return value;
  }

  /**
   * @description
   *    =>  Casts the TimeSpan object into the
   *        equivalent number of seconds.
   * @param span
   *    => TimeSpan object.
   * @returns
   *    => Number of seconds contained with the
   *       TimeSpan object.
   */
  public static ToSeconds(span: TimeSpan): number {
    if (TimeSpan.Equals(TimeSpan.Zero, span)) {
      return 0;
    }
    let value = span.Nanoseconds / (1000 * 1000 * 1000);
    value += span.Microseconds / (1000 * 1000);
    value += span.Milliseconds / 1000;
    value += span.Seconds;
    value += (span.Minutes * 60);
    value += (span.Hours * 60 * 60);
    value += (span.Days * 60 * 60 * 24);
    return value;
  }


  /** Functions */

  /**
   *
   * @param days
   * @param hours
   * @param minutes
   * @param seconds
   * @param milliseconds
   * @param microseconds
   * @param nanoseconds
   * @returns
   */
  public add(days: number, hours: number, minutes: number, seconds: number, milliseconds: number, microseconds: number, nanoseconds: number): TimeSpan {
    this._days += days;
    this._hours += hours;
    this._minutes += minutes;
    this._seconds += seconds;
    this._milliseconds += milliseconds;
    this._microseconds += microseconds;
    this._nanoseconds += nanoseconds;
    //TODO:
    if (this._milliseconds < 0) {
      this._seconds += Math.round(this._milliseconds / 1000) - 1;
      this._milliseconds = (this._milliseconds % 1000) + 1000;
    }
    if (this._seconds < 0) {
      this._minutes += Math.round(this._seconds / 60) - 1;
      this._seconds = (this._seconds % 60) + 60;
    }
    if (this._minutes < 0) {
      this._hours += Math.round(this._minutes / 60) - 1;
      this._minutes = (this._minutes % 60) + 60;
    }
    if (this._hours < 0) {
      this._days += Math.round(this._hours / 24) - 1;
      this._hours = (this._hours % 24) + 24;
    }
    if (this._days < 0) {
      this._days = this._hours = this._minutes = this._seconds = this._milliseconds = 0;
    }
    return this;
  }

  public substract(days: number, hours: number, minutes: number, seconds: number, milliseconds: number, microseconds = 0, nanoseconds = 0): TimeSpan {
    this._days -= days;
    this._hours -= hours;
    this._minutes -= minutes;
    this._seconds -= seconds;
    this._milliseconds -= milliseconds;
    this._microseconds -= microseconds;
    this._nanoseconds -= nanoseconds;
    //TODO
    if (this._milliseconds < 0) {
      this._seconds += Math.round(this._milliseconds / 1000) - 1;
      this._milliseconds = (this._milliseconds % 1000) + 1000;
    }
    if (this._seconds < 0) {
      this._minutes += Math.round(this._seconds / 60) - 1;
      this._seconds = (this._seconds % 60) + 60;
    }
    if (this._minutes < 0) {
      this._hours += Math.round(this._minutes / 60) - 1;
      this._minutes = (this._minutes % 60) + 60;
    }
    if (this._hours < 0) {
      this._days += Math.round(this._hours / 24) - 1;
      this._hours = (this._hours % 24) + 24;
    }
    if (this._days < 0) {
      this._days = this._hours = this._minutes = this._seconds = this._milliseconds = 0;
    }
    return this;
  }

}
