Imports System.ComponentModel
Imports System.Runtime.CompilerServices
Imports System.Text.Json

Public Class HydroMeter
    Implements INotifyPropertyChanged

#Region "Shared Services"

    Public Shared Function Parse(ByVal content As String) As HydroMeter
        Dim response As HydroMeter = Nothing
        If Not String.IsNullOrEmpty(content) Then
            Try
                Dim options = New JsonSerializerOptions
                With options
                    .MaxDepth = Integer.MaxValue
                    .AllowTrailingCommas = False
                End With
                response = JsonSerializer.Deserialize(Of HydroMeter)(content, options)
            Catch
                response = Nothing
            End Try
        End If
        Return response
    End Function

#End Region

#Region "Fields"

    Private _currentReading As Double

    Private _accessedDate As Date = Date.Now

    Private _serial As String = Nothing

#End Region

#Region "Event Handlers"

    Public Event PropertyChanged As PropertyChangedEventHandler Implements INotifyPropertyChanged.PropertyChanged

#End Region

#Region "INotifyPropertyChanged Members"

    Protected Sub OnPropertyChanged(<CallerMemberName> Optional ByVal propertyName As String = "")
        RaiseEvent PropertyChanged(Me, New PropertyChangedEventArgs(propertyName))
    End Sub

#End Region

#Region "Properties"

    Public Property CurrentReading As Long
        Get
            Return _currentReading
        End Get
        Set(value As Long)
            If value <> _currentReading Then
                _currentReading = value
                OnPropertyChanged("CurrentReading")
            End If
        End Set
    End Property

    Public Property MeterSerial As String
        Get
            Return _serial
        End Get
        Set(value As String)
            If (_serial IsNot Nothing) And (value IsNot Nothing) And
                Not value.Equals(_serial, StringComparison.Ordinal) Then
                _serial = value
                OnPropertyChanged("MeterSerial")
            ElseIf (_serial IsNot Nothing) Xor (value IsNot Nothing) Then
                _serial = value
                OnPropertyChanged("MeterSerial")
            End If
        End Set
    End Property

    Public Property ReadingDate As Date
        Get
            Return _accessedDate
        End Get
        Set(value As Date)
            If Not (DateHelper.ToSeconds(value) = DateHelper.ToSeconds(_accessedDate)) Then
                _accessedDate = value
                OnPropertyChanged("ReadingDate")
            End If
        End Set
    End Property

#End Region

#Region "Overrides"

    Public Overrides Function GetHashCode() As Integer
        Return MyBase.GetHashCode()
    End Function

    Public Overrides Function Equals(obj As Object) As Boolean
        Dim response = True
        Dim value = TryCast(obj, HydroMeter)
        If Not (value Is Nothing) Then
            response = value.CurrentReading = CurrentReading
            If response Then
                response = DateHelper.ToSeconds(value.ReadingDate) = DateHelper.ToSeconds(ReadingDate)
            End If
            If response Then
                If Not String.IsNullOrEmpty(value.MeterSerial) AndAlso
                    Not String.IsNullOrEmpty(MeterSerial) Then
                    response = MeterSerial.Equals(value.MeterSerial, StringComparison.Ordinal)
                ElseIf String.IsNullOrEmpty(value.MeterSerial) Xor String.IsNullOrEmpty(MeterSerial) Then
                    response = False
                End If
            End If

        Else
            response = False
        End If
        Return response
    End Function

    Public Overrides Function ToString() As String
        Dim options = New JsonSerializerOptions
        With options
            .MaxDepth = Integer.MaxValue
            .AllowTrailingCommas = False
        End With
        Dim content = JsonSerializer.Serialize(Me, options)
        Return content
    End Function

#End Region

End Class
