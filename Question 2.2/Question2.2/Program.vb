Imports System

Module Program
    Sub Main(args As String())
        Dim entry As New HydroMeter
        entry.MeterSerial = "Meter1"
        entry.CurrentReading = 1000
        entry.ReadingDate = Date.Now
        Dim response = Database.GetList(entry.MeterSerial, Nothing, entry.ReadingDate)
        If Not (response.Item1 Is Nothing) AndAlso response.Item1.Rows.Count > 0 Then
            Console.WriteLine($"The meter log for {entry.ToString()} has been retrieved.")
            'Rem => Convert the SQL derived data table into IEnumerable collection
            'Rem => Requires knowledge between data column names to the HydroMeter properties
        ElseIf (response.Item2 Is Nothing) Then
            Console.WriteLine($"The meter reading for {entry.ToString()} encountered ar error: {response.Item2.Message}")
        End If
    End Sub
End Module
