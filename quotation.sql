USE Samartha;
GO




-- Quotations table
CREATE TABLE Quotations (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    QuotationNo NVARCHAR(50),
    Date DATE,
    Currency NVARCHAR(10),
    Enquiry NVARCHAR(50),
    Ref NVARCHAR(50),
    ProjectNumber NVARCHAR(50),
    Customer NVARCHAR(100),
    Phone NVARCHAR(20),
    Attn NVARCHAR(50),
    Email NVARCHAR(100),
    Designation NVARCHAR(50),
    Terms NVARCHAR(MAX),
    TotalNetPrice DECIMAL(18,2),
    Total DECIMAL(18,2),
    Packing DECIMAL(18,2),
    CFR DECIMAL(18,2),
    FOB DECIMAL(18,2),
    CIF DECIMAL(18,2),
    Remark NVARCHAR(MAX),
    FollowupNo NVARCHAR(50),
    NewChange BIT,
    NoFollowupRequired BIT
);

-- Quotation items table
CREATE TABLE QuotationItems (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    QuotationId INT FOREIGN KEY REFERENCES Quotations(Id),
    SrNo INT,
    OrderNo NVARCHAR(50),
    Details NVARCHAR(MAX),
    Quantity INT,
    RealisticQty INT,
    Rate DECIMAL(18,2),
    NetPrice DECIMAL(18,2),
    Amount DECIMAL(18,2),
    CGST DECIMAL(5,2),
    SGST DECIMAL(5,2),
    IGST DECIMAL(5,2)
);


SELECT * FROM Quotations;
SELECT * FROM QuotationItems;


