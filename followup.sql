USE Samartha;
GO


CREATE TABLE Accounts (
    account_id INT IDENTITY(1,1) PRIMARY KEY,
    account_name VARCHAR(255) NOT NULL
);


INSERT INTO Accounts (account_name)
VALUES ('Financial');

INSERT INTO Accounts (account_name)
VALUES ('Bank');

SELECT *FROM Accounts;


CREATE TABLE Followups (
    followup_id INT IDENTITY(1,1) PRIMARY KEY,
    followup_date DATE NOT NULL,
    account_id INT NOT NULL, -- This links to Accounts
    attn VARCHAR(255),
    notes TEXT,
    next_followup_date DATE,
    no_followup_required BIT DEFAULT 0,
    FOREIGN KEY (account_id) REFERENCES Accounts(account_id)
);


SELECT *FROM Followups;