CREATE PROCEDURE [sp_GetPropertyHighConsumption] 
WITH EXECUTE AS SELF
AS
BEGIN

    /* 
    * Customers columns: PropertyId, Year, Month are provided 
    * as NON-CLUSTERED UNIQUE INDEX : IDX_Customers_Usage.
    *
    * Please note that the Customers database table is provided as an example repository.
    * PropertyId => BIGINT NOT NULL
    * MeterSerial => NVARCHAR(60) NOT NULL
    * RecordedDate => DATETIME2(7) NOT NULL
    * Usage => DECIMAL(6, 2) NOT NULL
    */

    WITH Investigator ( CurrentYear, AvgUse ) AS
    (
        SELECT YEAR([RecordedDate]) AS [CurrentYear], AVG(Usage) AS AvgUse
        FROM [dbo].[Customers]
        WHERE ((@Year IS NULL) OR ( @Year IS NOT NULL AND YEAR(RecordedDate) = @Year ))
        GROUP BY YEAR(RecordedDate), Usage
    )
    SELECT  C.PropertyId,
            C.Property, 
            C.MeterSerial, 
            MONTH(C.RecordedDate) [ReportedYear], 
            MONTH(C.RecordedDate) [ReportedMonth], 
            C.[Usage]
    FROM [dbo].[Customers] C
    WHERE ( C.[Usage] >= ( Investigator.AvgUse * 3 ));

END;