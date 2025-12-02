Imports System.ComponentModel
Imports System.Runtime.CompilerServices

Public Class DateHelper

#Region "Shared Functions"

    Public Shared Function ToMilliseconds(ByVal value As Date) As Long

        Dim utc = value.ToUniversalTime

        Dim offset = New DateTimeOffset(utc)

        Return offset.ToUnixTimeMilliseconds

    End Function

    Public Shared Function ToSeconds(ByVal value As Date) As Long

        Dim utc = value.ToUniversalTime

        Dim offset = New DateTimeOffset(utc)

        Return offset.ToUnixTimeSeconds

    End Function


#End Region


End Class
