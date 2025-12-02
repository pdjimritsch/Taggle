using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.ComponentModel;
using System.Linq;

namespace Taggle.Systems;

using Abstraction

public partial class HydroMeterData : IHydroMeterData
{
    #region Members

    /// <summary>
    /// 
    /// </summary>
    readonly List<HydroMeter> _collection;

    /// <summary>
    /// 
    /// </summary>
    static object _lock = new object();

    /// <summary>
    /// 
    /// </summary>
    static bool _lockTaken = false;

    #endregion

    #region Constructors

    /// <summary>
    /// </summary>
    public HydroMeterData() : base()
    {
        _meters = [];
    }

    #endregion

    #region Properties

    /// <summary>
    /// </summary>
    public List<HydroMeter> Collection => _collection;

    #endregion

    #region Functions

    /// <summary>
    /// Added the recording to the memory based collection
    /// </summary>
    /// <param name="meter">Meter recording</param>
    public (bool, Exception?) Add(HydroMeter? meter)
    {
        (bool, Exception?) response = (false, null);

        try
        {
            Monitor.Enter(_lock, ref _lockTaken);

            var count = _collection.Count;

            if (meter != null)
            {
                _collection.Add(meter);
            }

            response = (_collection.Count > count, null);

            Monitor.Exit(_lock);
        }
        catch (Exception violation)
        {
            response = (false, violation };
        }

        return response;
    }

    /// <summary>
    /// Added the recordings to the memory based collection
    /// </summary>
    /// <param name="collection">Meter recordings</param>
    public (bool, Exception?) AddRange(IEnumerable<HydroMeter> collection)
    {
        (bool, Exception?) response = (false, null);

        try
        {
            Monitor.Enter(_lock, ref _lockTaken);

            var count = _collection.Count;

            if (collection != null && collection.Any())
            {
                _collection.AddRange(collection);
            }

            response = (_collection.Count > count, null);

            Monitor.Exit(_lock);
        }
        catch (Exception violation)
        {
            response = (false, violation };
        }

        return response;
    }

    /// <summary>
    /// Clears the recordings from the memory based collection
    /// </summary>
    public Exception? Clear()
    {
        Exception? response = default;

        try
        {
            Monitor.Enter(_lock, ref _lockTaken);

            _collection.Clear();

            Monitor.Exit(_lock);
        }
        catch (Exception violation)
        {
            response = violation;
        }
    }

    /// <summary>
    /// Clears the recordings from the memory based collection
    /// </summary>
    public (bool, Exception?) Remove(HydroMeter? meter)
    {
        (bool, Exception?) response = (false, default);

        try
        {
            Monitor.Enter(_lock, ref _lockTaken);

            count = _collection.Count;

            if (meter != null && _collection.Any())
            {
                _collection.Remove(meter);
            }

            if (_collection.Any())
            {
                response = (_collection.Count < count, default);
            }
            else
            {
                response = (true, default);
            }

            Monitor.Exit(_lock);
        }
        catch (Exception violation)
        {
            response = (false, violation);
        }

        return response;
    }

    #endregion
}