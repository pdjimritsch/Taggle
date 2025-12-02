namespace Taggle.Systems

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
