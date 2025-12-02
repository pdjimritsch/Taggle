using System.Collections.Generic;

namespace Taggle.Systems.Abstraction;

public partial interface IHydoMeterData
{
    #region Properties

    List<HydroMeter> Collection { get; }

    #endregion

    #region Functions

    /// <summary>
    /// Added the recording to the memory based collection
    /// </summary>
    /// <param name="meter">Meter recording</param>
    (bool, Exception?) Add(HydroMeter? meter);

    /// <summary>
    /// Added the recordings to the memory based collection
    /// </summary>
    /// <param name="collection">Meter recordings</param>
    (bool, Exception?) AddRange(IEnumerable<HydroMeter> collection);

    /// <summary>
    /// Clears the recordings from the memory based collection
    /// </summary>
    Exception? Clear();

    /// <summary>
    /// Clears the recordings from the memory based collection
    /// </summary>
    (bool, Exception?) Remove(HydroMeter? meter);

    #endregion

}