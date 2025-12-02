Imports System.Data
Imports Microsoft.Data.SqlClient

Public Module Database

    Public Class Settings
        Public Shared ConnectionString As String = ""
        REM The stored procedure name represents an data processing endpoint within SQL Server
        Public Shared StoredProc As String = "sp_GetMeterReadings"
    End Class

    Public Function GetList(ByVal serial As String,
                            Optional ByVal startDate As Nullable(Of Date) = Nothing,
                            Optional ByVal endDate As Nullable(Of Date) = Nothing) As (DataTable, Exception)

        Dim response As (DataTable, Exception) = (Nothing, Nothing)

        If Not String.IsNullOrEmpty(serial) Then
            Try

                Using connection As IDbConnection = New SqlConnection(Settings.ConnectionString)

                    connection.Open()

                    If connection.State = ConnectionState.Open Then

                        Using commander As IDbCommand = New SqlCommand(Settings.StoredProc, connection)

                            Dim param1 = New SqlParameter("@serial", SqlDbType.NVarChar)
                            param1.Direction = ParameterDirection.Input
                            param1.IsNullable = False
                            param1.Value = serial

                            Dim param2 = New SqlParameter("@start_date", SqlDbType.DateTime2)
                            param2.Direction = ParameterDirection.Input
                            param2.IsNullable = True
                            param2.Value = startDate

                            Dim param3 = New SqlParameter("@end_date", SqlDbType.DateTime2)
                            param3.Direction = ParameterDirection.Input
                            param3.IsNullable = True
                            param3.Value = endDate

                            commander.Parameters.Add(param1)
                            commander.Parameters.Add(param2)
                            commander.Parameters.Add(param3)

                            Dim reader = TryCast(commander.ExecuteReader(CommandBehavior.SingleResult), SqlDataReader)

                            If Not (reader Is Nothing) AndAlso reader.HasRows Then
                                response = (reader.GetSchemaTable(), Nothing)
                            End If

                        End Using

                        connection.Close()

                    End If

                End Using

            Catch ex As Exception

                response = (Nothing, ex)

            End Try

        End If

        Return response

    End Function


End Module

