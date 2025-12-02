/*
* Author: Paul Djimritsch
* Question: 1.2
*/

using System.ComponentModel;
using System.Runtime.CompilerServices;

public static partial class DateHelper
{
    /// <summary>
    /// Gets the number of milliseconds from <paramref name="value"/> 
    /// that had elapsed since the commencement of eon.
    /// </summary>
    /// <param name="value"></param>
    /// <returns>
    /// Number of milliseconds that had elapsed since the 
    /// commencement of eon.
    /// </returns>
    public static long ToMilliseconds(DateTime value)
    {
        var utc = value.ToUniversalTime();

        var offset = new DateTimeOffset(utc);

        return offset.ToUnixTimeMilliseconds();
    }

    /// <summary>
    /// Gets the number of seconds from <paramref name="value"/> 
    /// that had elapsed since the commencement of eon.
    /// </summary>
    /// <param name="value"></param>
    /// <returns>
    /// Number of seconds that had elapsed since the 
    /// commencement of eon.
    /// </returns>
    public static long ToSeconds(DateTime value)
    {
        var utc = value.ToUniversalTime();

        var offset = new DateTimeOffset(utc);

        return offset.ToUnixTimeSeconds();
    }

    #endregion
} 

public partial class HydroMeter : INotifyPropertyChanged
{
    #region Backing Store Fields

    private double _currentReading;

    private DateTime _accessedDate = DateTime.Now;

    private string? _serial;

    #endregion

    #region Event Handlers

    /// <summary>
    /// Event subscription for the subscriber.
    /// </summary>
    public event PropertyChangedEventHandler PropertyChanged;

    /// <summary>
    /// Informs the subscriber that the property <paramref name="propertyName" /> 
    /// value has been updated
    /// </summary>
    private void NotifyPropertyChanged([CallerMemberName] string propertyName = "")
    {
        if (PropertyChanged != null)
        {
            PropertyChanged(this, new PropertyChangedEventArgs(propertyName));
        }
    }

    #endregion

    #region Properties

    /// <summary>
    /// Gets or sets the current hydro meter reading. 
    /// </summary>
    public double CurrentReading 
    { 
        get => _currentReading;
        set
        {
            if (value != _currentReading)
            {
                _currentReading = value;
                NotifyPropertyChanged(nameof(CurrentReading));
            }
        }
    }

    /// <summary>
    /// Gets or sets the hydro meter serial identifier. 
    /// </summary>
    public string? MeterSerial
    {
        get => _serial;
        set
        {
            if (!string.IsNullOrEmpty(value) && !string.IsNullOrEmpty(_serial) &&
                !value.Equals(_serial, StringComparison.Ordinal))
            {
                _serial = value;
                NotifyPropertyChanged(nameof(MeterSerial));
            }
            else if (!string.IsNullOrEmpty(value) ^ !string.IsNullOrEmpty(_serial))
            {
                _serial = value;
                NotifyPropertyChanged(nameof(MeterSerial));
            }
        }
    }

    /// <summary>
    /// Gets or sets the date for hydro meter reading. 
    /// </summary>
    public DateTime ReadingDate
    {
        get => _accessedDate;
        set
        {
            if (DateHelper.ToSeconds(value) != DateHelper.ToSeconds(_accessedDate))
            {
                _accessedDate = value;
                NotifyPropertyChanged(nameof(ReadingDate));
            }
        }
    }

    #endregion
}