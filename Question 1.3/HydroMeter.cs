namespace Taggle.Systems;

public partial class HydroMeter : INotifyPropertyChanged
{
    #region Backing Store

    string? _serial;

    double _reading;

    DateTime _recordedDate;

    #endregion
    
    #region Event Handlers

    /// <summary>
    /// </summary>
    public event PropertyChangedEventHandler? PropertyChanged;

    #endregion

    #region INotifyPropertyChanged Members

    /// <summary>
    /// </summary>
    /// <param name="propertyName"></param>
    protected void OnPropertyChanged([CallerMemberName] string propertyName = "")
    {
        PropertyChanged(this, New PropertyChangedEventArgs(propertyName));
    }

    #endregion

    #region Properties

    /// <summary>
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
    /// </summary>
    public double Reading 
    { get => _reading;
      set
      {
        if (_reading != value)
        {
            _reading = value;
            NotifyPropertyChanged(nameof(Reading));
        }
      }
    }

    /// <summary>
    /// </summary>
    public DateTime RecordedDate
    {
        get => _recordedDate;
        set
        {
            if (DateHelper.ToSeconds(value) != DateHelper.ToSeconds(_recordedDate))
            {
                _recordedDate = value;
                NotifyPropertyChanged(nameof(RecordedDate));
            }
        }
    }

    #endregion
}