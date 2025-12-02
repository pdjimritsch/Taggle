/*
* Convert this VB.NET function to C#
*
* Public Function CalculateWaterUsage(previousReading As Double, currentReading As Double) As Double 
     If currentReading < previousReading Then
        Return 0
     End If
     Return currentReading – previousReading
* End Function
*/
public double CalculateWaterUsage(double previousReading, double currentReading)
{
    return (currentReading < previousReading) ? 0 : currentReading - previousReading;
}
