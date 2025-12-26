USE Samartha;
GO



SELECT *FROM Quotations;

SELECT *FROM QuotationItems;



CREATE TABLE Customers (
    CustomerID INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL,
    Phone NVARCHAR(20),
    Email NVARCHAR(100)
);

INSERT INTO Customers (Name, Phone, Email)
VALUES 
('Samartha', '1234567890', 'Samartha34@gmail.com'),
('Swamini', '9876543210', 'Swamini34@gmail.com');

SELECT *FROM Customers;




CREATE TABLE Attns (
    AttnID INT IDENTITY(1,1) PRIMARY KEY,
    CustomerID INT NOT NULL,
    AttnName NVARCHAR(100) NOT NULL,
    Designation NVARCHAR(50),
    Email NVARCHAR(100),
    FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID)
);

INSERT INTO Attns (CustomerID, AttnName, Designation, Email)
VALUES
(1, 'Samidnya', 'Manager', 'Swmidnya34@gmail.com'),
(2, 'Swamini', 'Assistant', 'Swami12@gmail.com');

SELECT *FROM Attns;


