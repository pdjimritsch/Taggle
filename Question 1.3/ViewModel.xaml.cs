using System.Collections.ObjectModel;
using System.Collections.Specialized;
using System.ComponentModel;
using System.Threading;
using System.Threading.Tasks;

using Microsoft.Maui.Controls;
using System.Windows.Input;

using Microsoft.Extensions.Logging;

namespace Taggle.Systems;

using Abstraction;

public partial class ViewModel : INotifyPropertyChanged
{
    #region Backing Store Fields

    /// <summary>
    /// </summary>
    private ObservableCollection<HydroMeter> _collection;

    /// <summary>
    /// </summary>
    private bool _refreshing;

    /// <summary>
    /// </summary>
    private ICommand _updateCommand;

    /// <summary>
    /// </summary 
    ILogger? _logger;

    /// <summary>
    /// </summary>
    private readonly IHydroMeterData? _data;

    #endregion

    public ViewModel(IHydroMeterData? data) : base()
    {
        using ILoggerFactory factory = LoggerFactory.Create(builder => builder.AddConsole());

        _logger = factory.CreateLogger(nameof(ViewModel));

        _data = data;

        if (_data != null)
        {
            _collection = new ObservableCollection(_data.Collection);
        }

        _collection.CollectionChanged += OnCollectionChanged;

        _refreshing = true;

        _updateCommand = new Command(ExecuteUpdate);
    }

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
    /// </summary>
    public bool IsRefreshing
    {
        get => _refreshing;
        set
        {
            if (_refreshing ^ value) 
            {
                _refreshing = value;
                NotifyPropertyChanged(nameof(IsRefreshing));
            }
        }
    }

    /// <summary>
    /// </summary>
    public ObservableCollection<HydroMeter> Collection
    {
        get => _collection;
        set
        {
            if (_collection != value)
            {
                _collection = value;
                NotifyPropertyChanged(nameof(Collection));
            }
        }
    }

    /// <summary>
    /// </summary>
    public ICommand UpdateCommand
    {
        get => _updateCommand;
        set 
        {
            if (_updateCommand != value)
            {
                _updateCommand = value;
                NotifyPropertyChanged(nameof(UpdateCommand));
            }
        }
    }

    #endregion

    #region Internal Functions

    /// <summary>
    /// </summary>
    void ExecuteUpdate()
    {
        Task.Factory.StartNew(() => 
        { 
            Thread.Sleep(1000);
            Device.BeginInvokeOnMainThread(() => { 
                if (_data != null)
                {
                    _collection = new ObservableCollection(_data.Collection);
                }
                IsRefreshing = false;
            });

        });
    }

    void OnCollectionChanged(object sender, NotifyCollectionChangedEventArgs e)
    {
        switch (e.Action)
        {
            case NotifyCollectionChangedAction.Add:
                _logger.LogInformation($"Added item(s) at index {e.NewStartingIndex}.");
                break;
            case NotifyCollectionChangedAction.Remove:
                _logger.LogInformation($"Removed item(s) from index {e.OldStartingIndex}.");
                break;
            case NotifyCollectionChangedAction.Replace:
                _logger.LogInformation($"Replaced item(s) at index {e.NewStartingIndex}.");
                break;
            case NotifyCollectionChangedAction.Move:
                _logger.LogInformation($"Moved item(s) from index {e.OldStartingIndex} to {e.NewStartingIndex}.");
                break;
            case NotifyCollectionChangedAction.Reset:
                _logger.LogInformation("Collection was reset.");
                break;
        }        
    }

    #endregion
}