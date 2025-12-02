CREATE PROCEDURE [sp_CalculateMonthlyConsumption] 
(
    @PropertyId BIGINT NOT NULL,
    @Year INT NOT NULL,
    @Month INT NOT NULL
)
WITH EXECUTE AS SELF
AS BEGIN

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

    SELECT Property, MeterSerial, 
            MIN([RecordedDate]) AS [Start Date], 
            MAX([RecordedDate]) AS [End Date], 
            SUM(Usage)
    FROM [dbo].[Customers]
    WHERE ( PropertyId = @PropertyId ) AND ( YEAR(RecordedDate) = @Year ) AND ( MONTH(RecordedDate) = @Month )
    GROUP BY Property, MeterSerial, RecordedDate, Usage

END;