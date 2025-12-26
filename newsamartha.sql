USE samartha;
GO

-- Run in SSMS (SQL Server)
CREATE TABLE Menus (
    id INT IDENTITY(1,1) PRIMARY KEY,
    title NVARCHAR(200) NOT NULL,
    parent_id INT NULL,           -- NULL => top-level menu
    [order] INT DEFAULT 0,        -- ordering within same level
    route NVARCHAR(500) NULL,     -- path to navigate to, if any
    icon NVARCHAR(200) NULL,      -- icon name or css class (optional)
    is_visible BIT DEFAULT 1,
    created_at DATETIME2 DEFAULT SYSUTCDATETIME()
);

-- FK (optional)
ALTER TABLE Menus
ADD CONSTRAINT FK_Menus_Parent FOREIGN KEY (parent_id) REFERENCES Menus(id);


-- Top-level menus
INSERT INTO Menus (title, parent_id, [order], route) VALUES
('Sales Information system', NULL, 1, '/sales'),
('Sales', NULL, 2, '/sales/simple'),
('Purchase', NULL, 3, '/purchase'),
('Job work', NULL, 4, '/job-work'),
('Store', NULL, 5, '/store'),
('Accounts', NULL, 6, '/accounts'),
('Faulty/Warranty Units', NULL, 7, '/faulty-warranty'),
('Export (CXML/ASCII)', NULL, 8, '/export'),
('MIS', NULL, 9, '/mis'),
('Utility', NULL, 10, '/utility'),
('Exit', NULL, 11, '/exit');

-- Submenus under "Sales Information system" (assume its id = 1)
-- Replace parent_id = 1 with the actual id for your "Sales Information system"
INSERT INTO Menus (title, parent_id, [order], route) VALUES
('Quotation', 1, 1, '/sales/quotation'),
('Visit Report Entry', 1, 2, '/sales/visit-report'),
('Followup / Telephone Entry', 1, 3, '/sales/followup-telephone'),
('Application Report Entry', 1, 4, '/sales/application-report'),
('Project Followup Entry', 1, 5, '/sales/project-followup'),
('Payment Followup Entry', 1, 6, '/sales/payment-followup'),
('Credit Limits / Targets Entry', 1, 7, '/sales/credit-limits'),
('Year wise Target Entry', 1, 8, '/sales/yearwise-target'),
('Office / Travel / Leave Entry', 1, 9, '/sales/office-travel-leave'),
('Customer Master Entry', 1, 10, '/sales/customer-master'),
('Item Master Entry', 1, 11, '/sales/item-master'),
('Salesman Master Entry', 1, 12, '/sales/salesman-master'),
('Technical Support Entry', 1, 13, '/sales/technical-support'),
('Video Sales Call Entry', 1, 14, '/sales/video-sales-call');


INSERT INTO Menus (title, parent_id, [order], route)
VALUES ('wildcard search', 1, 15, '/sales/wildcartsearch');

INSERT INTO Menus (title, parent_id, [order], route)
VALUES ('Customer Activity Report', 1, 16, '/sales/Customer Activity Report'),
('Visit Report-Customerwise', 1, 17, '/sales/Visit Report-Customerwise'),
('Technical Support Report-Customerwise', 1, 18, '/sales/Technical Support Report-Customerwise'),
('Payment Followup Report', 1, 19, '/sales/wildcartsearch'),
('Followup/Telephone Report-Customerwise', 1, 20, '/sales/Followup/Telephone Report-Customerwise'),
('Sales Report', 1, 21, '/sales/Sales Report'),
('Outstading Report', 1, 22, '/sales/Outstading Report'),
('Potential Report', 1, 23, '/sales/Potential Report'),
('Quotation Report', 1, 24, '/sales/Quotation Report'),
('Order Confirmation', 1, 25, '/sales/Order Confirmation');


--delete query
DELETE FROM Menus
WHERE title = 'Order Confirmation'
  AND parent_id = 2
  AND [order] = 1
  AND route = '/sales/simple/Ordewr Confirmation';

  --submenu of sales
  INSERT INTO Menus (title, parent_id, [order], route)
  VALUES('Order Confirmation', 2, 1, '/sales/simple/Order Confirmation'),
  ('Order Confirmation For Service Invoice Without Inward', 2, 2, '/sales/simple/Order Confirmation For Service Invoice Without Inward'),
   ('Delivery Challan', 2, 3, '/sales/simple/Delivery Challan'),
   ('Delivery Challan Sales', 2, 4, '/sales/simple/Order Confirmation'),
    ('Invoice', 2, 5, '/sales/simple/Invoice'),
     ('Set Article Invoice', 2, 6, '/sales/simple/Set Article Invoice'),
      ('Service Invoice Without Inward', 2, 7, '/sales/simple/Service Invoice Without Inward'),
       ('Sales Return', 2, 8, '/sales/simple/Sales Return'),
        ('Sales Return For Discounted Amount', 2, 9, '/sales/simple/Sales Return For Discounted Amount'),
         ('Dispatch Labels Printing', 2, 10, '/sales/simple/Dispatch Labels Printing'),
          ('Packing List', 2, 11, '/sales/simple/Packing List'),
           ('Packing Summary', 2, 12, '/sales/simple/Packing Summary'),
            ('Dispatch Entry', 2, 13, '/sales/simple/Dispatch Entry'),
             ('Invoice Print One by one', 2, 14, '/sales/simple/Invoice Print One by one'),
              ('Sales Return Print One by one', 2, 15, '/sales/simple/Sales Return Print One by one'),
               ('Scan BarCode', 2, 16, '/sales/simple/Scan BarCode'),
                ('Update QR Code', 2, 17, '/sales/simple/Update QR Code');

                 INSERT INTO Menus (title, parent_id, [order], route)
                  VALUES('Report', 2, 18, '/sales/simple/Report'),
                   ('Other Repport', 2, 19, '/sales/simple/Other Repport');


  -- Sub-submenus of sales under "Report" (id = 55)
INSERT INTO Menus (title, parent_id, [order], route)
VALUES 
('Registers', 55, 1, '/sales/simple/Report/Registers'),
('Stock Reports', 55, 2, '/sales/simple/Report/Stock Reports'),
('Warranty Certificate Report', 55, 3, '/sales/simple/Report/Warranty Certificate Report'),
('Warranty Certificate Report One by one', 55, 4, '/sales/simple/Report/Warranty Certificate Report One by one'),
('Delivery Challan Register', 55, 5, '/sales/simple/Report/Delivery Challan Register'),
('E Way Bill System', 55, 6, '/sales/simple/Report/E Way Bill System'),
('Invoice CSV Report', 55, 7, '/sales/simple/Report/Invoice CSV Report');

-- Sub-submenus of sales under "Other Repport" (id = 56)
INSERT INTO Menus (title, parent_id, [order], route)
VALUES 
('Pending DC Report', 56, 1, '/sales/simple/Other-Report/Pending DC Report'),
('Reorder Level Report', 56, 2, '/sales/simple/Other-Report/Reorder Level Report'),
('COD Invoices Report', 56, 3, '/sales/simple/Other-Report/COD Invoices Report'),
('Branch Addition Report', 56, 4, '/sales/simple/Other-Report/Branch Addition Report'),
('Payment Followup Report', 56, 5, '/sales/simple/Other-Report/Payment Followup Report'),
('Order Confirmation', 56, 6, '/sales/simple/Other-Report/Order Confirmation'),
('OC Quantity', 56, 7, '/sales/simple/Other-Report/OC Quantity');



--sub menu of purches
INSERT INTO Menus (title, parent_id, [order], route)
  VALUES('Purches Entry(Import)', 3, 1, '/purchase/Purches Entry(Import)'),
  ('Purches Entry (Dometic)', 3, 2, '/purchase/Purches Entry (Dometic)'),
  ('GRN Entry (Branch)', 3, 3, '/purchase/GRN Entry (Branch)'),
  ('GRN Entry For Sales DC (Branch)', 3, 4, '/purchase/GRN Entry For Sales DC (Branch)'),
  ('Supplier Master', 3, 5, '/purchase/Supplier Master'),
  ('Purches Duty Master', 3, 6, '/purchase/Purches Duty Master'),
  ('Basic Duties Percentage Master', 3, 7, '/purchase/Basic Duties Percentage Master'),
  ('CV Duties Percentage Master', 3, 8, '/purchase/CV Duties Percentage Master'),
  ('Report', 3, 9, '/purchase/Report');


  --sub-sub menu of purches

  INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('Purchase Registers', 79, 1, '/purchase/Report/Purchase Registers'),
 ('Purchase Registers (HSN Wise)', 79, 2, '/purchase/Report/Purchase Registers (HSN Wise)'),
 ('Purchase Registers -Domestic', 79, 3, '/purchase/Report/Purchase Registers -Domestic'),
 ('Purchase Cost of Invoices', 79, 4, '/purchase/Report/Purchase Cost of Invoices');


 --sub menu of job work
  INSERT INTO Menus (title, parent_id, [order], route)
  VALUES('Assembly Master', 3, 1, '/job-work/Assembly Master'),
  ('Delivery Challan Job Work', 3, 2, '/job-work/Delivery Challan Job Work'),
  ('GRN Job Work Entry', 3, 3, '/job-work/GRN Job Work Entry'),
  ('Report', 3, 4, '/job-work/Report');

  UPDATE Menus
SET parent_id = 4
WHERE title IN (
    'Assembly Master',
    'Delivery Challan Job Work',
    'GRN Job Work Entry',
    'Report'
);
UPDATE Menus
SET parent_id = 2
WHERE parent_id = 4 AND route LIKE '/sales%';

UPDATE Menus
SET parent_id = 3
WHERE parent_id = 4 AND route LIKE '/purchase%';

--sub-submenus of job work
 INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('Job Work Outward Register', 87, 1, '/job-work/Report/Job Work Outward Register'),
  ('Job Work Inward Register', 87, 2, '/job-work/Report/Job Work Inward Register');


  --sub menu of store
  INSERT INTO Menus (title, parent_id, [order], route)
  VALUES('Inward Entry', 5, 1, '/store/Inward Entry'),
  ('Outward Entry', 5, 2, '/store/Outward Entry'),
  ('Yearwise Opening', 5, 3, '/store/Yearwise Opening'),
  ('Stock Report', 5, 4, '/store/Stock Report');

  --sub-sub menu of store
   INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('Stock Report-Details', 93, 1, '/store/Stock Report/Stock Report-Details'),
  ('Stock Report-Summary', 93, 2, '/store/Stock Report/Stock Report-Summary');


  --sub menu of accounts
   INSERT INTO Menus (title, parent_id, [order], route)
  VALUES('Receipts', 6, 1, '/accounts/Receipts'),
  ('Payments', 6, 2, '/accounts/Payments'),
  ('Debit Note', 6, 3, '/accounts/Debit Note'),
  ('Credit Note', 6, 4, '/accounts/Credit Note'),
  ('Journal Voucher', 6, 5, '/accounts/Journal Voucher'),
  ('Contra Voucher', 6, 6, '/accounts/Contra Voucher'),
  ('Recepit Clear Entry', 6, 7, '/accounts/Recepit Clear Entry'),
  ('Landed Price Lock Entry', 6, 8, '/accounts/Landed Price Lock Entry'),
  ('Received Amount Entry', 6, 9, '/accounts/Received Amount Entry'),
  ('Balance Confirmation', 6, 10, '/accounts/Balance Confirmation'),
  ('Payment Contacts', 6, 11, '/accounts/Payment Contacts'),
  ('Payment Followup Letter Generation', 6, 12, '/accounts/Payment Followup Letter Generation'),
  ('Vouchers Print', 6, 13, '/accounts/Vouchers Print'),
  ('Tax Challan Entry', 6, 14, '/accounts/Tax Challan Entry'),
  ('Group Master', 6, 15, '/accounts/Group Master'),
  ('Sub Group Master', 6, 16, '/accounts/Sub Group Master'),
  ('Account Master', 6, 17, '/accounts/Account Master'),
  ('Primary Cost Center Master', 6, 18, '/accounts/Primary Cost Center Master'),
  ('Secondary Cost Center Master', 6, 19, '/accounts/Secondary Cost Center Master'),
   ('Credit Limits/Targets', 6, 20, '/accounts/Credit Limits/Targets'),
    ('Germany Group Account Master', 6, 21, '/accounts/Germany Group Account Master'),
    ('Germany Group Master', 6, 22, '/accounts/Germany Group Master'),
    ('Tagetik', 6, 23, '/accounts/Tagetik'),
    ('Ledges/Books', 6, 24, '/accounts/Ledges/Books'),
    ('Cost Centerwise Report', 6, 25, '/accounts/Cost Centerwise Report'),
    ('Other Report', 6, 26, '/accounts/Other Report'),
    ('Profit And Loss', 6, 27, '/accounts/Profit And Loss'),
    ('Balance Sheet', 6, 28, '/accounts/Balance Sheet'),
    ('Calender Year Report', 6, 29, '/accounts/Calender Year Report');
 

 --sub-submenu of accounts/balance confirmation
  INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('Balance Confirmation Entry', 105, 1, '/accounts/Balance Confirmation/Balance Confirmation Entry'),
  ('Balance Confirmation Creation', 105, 2, '/accounts/Balance Confirmation/Balance Confirmation Creation'),
  ('Balance Confirmation Letter Print', 105, 3, '/accounts/Balance Confirmation/Balance Confirmation Letter Print');

  --sub-sub menus of accounts/tagetik
   INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('Tagetik IC Values', 118, 1, '/accounts/Tagetik/Tagetik IC Values'),
  ('List of Accounts-Tagetik', 118, 2, '/accounts/Tagetik/List of Accounts-Tagetik'),
('Tagetik Gross values Report', 118, 3, '/accounts/Tagetik/Tagetik Gross values Report'),
('Purchase Cost Entry', 118, 4, '/accounts/Tagetik/Purchase Cost Entry');

--sub-sub menu of accounts/ledgers
INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('General Ledger', 119, 1, '/accounts/Ledges/Books/General Ledger'),
   ('Sub Ledger', 119, 2, '/accounts/Ledges/Books/Sub Ledger'),
    ('General Ledger-Sub Group wise', 119, 3, '/accounts/Ledges/Books/General Ledger-Sub Group wise'),
    ('General Ledger-Group wise', 119, 4, '/accounts/Ledges/Books/General Ledger-Group wise'),
    ('Cash Book', 119, 5, '/accounts/Ledges/Books/Cash Book'),
    ('Bank Book', 119, 6, '/accounts/Ledges/Books/Bank Book'),
    ('Jouneral Register', 119, 7, '/accounts/Ledges/Books/Jouneral Register'),
    ('Sunday Debitory List', 119, 8, '/accounts/Ledges/Books/Sunday Debitory List'),
    ('Sunday Creditor List', 119, 9, '/accounts/Ledges/Books/Sunday Creditor List'),
    ('Trial Balance', 119, 10, '/accounts/Ledges/Books/Trial Balance');

    --sub-sub menu of accounts/cost centerwise report
    INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('Cost Center Report', 120, 1, '/accounts/Cost Centerwise Report/Cost Center Report'),
  ('Costcenterwise Ledger ', 120, 2, '/accounts/Cost Centerwise Report/Costcenterwise Ledger'),
  ('Ledgerwise Cost Center ', 120, 3, '/accounts/Cost Centerwise Report/Ledgerwise Cost Center ');

  --sub-sub menu of accounts/other report
  INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('Invoice wise Outstanding', 121, 1, '/accounts/Other Report/Invoice wise Outstanding'),
  ('Debtors Balance Comparison', 121, 2, '/accounts/Other Report/Debtors Balance Comparison'),
  ('Calender wise Stock Report', 121, 3, '/accounts/Other Report/Calender wise Stock Report'),
  ('Sample/Warranty Sales', 121, 4, '/accounts/Other Report/Sample/Warranty Sales'),
  ('Stock Report-Details', 121, 5, '/accounts/Other Report/Stock Report-Details');

  --sub-sub menu of accounts/profit and loss
   INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('Details', 122, 1, '/accounts/Profit And Loss/Details'),
  ('Group', 122, 2, '/accounts/Profit And Loss/Group'),
  ('Profit and Loss A/c (Vertical)', 122, 3, '/accounts/Profit And Loss/Profit and Loss A/c (Vertical'),
  ('Profit and Loss A/c (Schedules)', 122, 4, '/accounts/Profit And Loss/Profit and Loss A/c (Schedules)');

  --sub-sub menu of accounts/balance sheet
   INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('Group', 123, 1, '/accounts/Balance Sheet/Group'),
  ('Balance Sheet', 123, 2, '/accounts/Balance Sheet/Balance Sheet'),
  ('Balance Sheet(Shedules)', 123, 3, '/accounts/Balance Sheet/Balance Sheet(Shedules)'),
  ('Groupwise Balance Sheet', 123, 4, '/accounts/Balance Sheet/Groupwise Balance Sheet'),
  ('Branch Wise Performance Report', 123, 5, '/accounts/Balance Sheet/Branch Wise Performance Report');

  --sub-sub menu of accounts/calendar year 
     INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('Trail Balance', 124, 1, '/accounts/Calender Year Report/Trail Balance'),
  ('Profit and Loss-Details', 124, 2, '/accounts/Calender Year Report/Profit and Loss-Details'),
  ('Profit and Loss-Group', 124, 3, '/accounts/Calender Year Report/Profit and Loss-Group'),
  ('Balance Sheet', 124, 4, '/accounts/Calender Year Report/Balance Sheet');


  --sub menu of Faulty/warranty Units
  INSERT INTO Menus (title, parent_id, [order], route)
  VALUES('Faulty Units', 7, 1, '/faulty-warranty/Faulty Units'),
  ('Warranty Units', 7, 2, '/faulty-warranty/Warranty Units'),
  ('Reports', 7, 3, '/faulty-warranty/Reports');
  --sub-submenu of faulty units
   INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('Inward From Customer', 163, 1, '/faulty-warranty/Faulty Units/Inward From Customer'),
  ('Outward to Parent Company', 163, 2, '/faulty-warranty/Faulty Units/Outward to Parent Company');

  --sub-sub menu of warranty units
    INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('Inward From Parent Company', 164, 1, '/faulty-warranty/Warranty Units/Inward From Parent Company'),
  ('Outward to Customer', 164, 2, '/faulty-warranty/Warranty Units/Outward to Customer');

  --sub-sub menu of reports
    INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('Customerwise Replacement', 165, 1, '/faulty-warranty/Reports/Customerwise Replacement'),
  ('Itemwise Replacement', 165, 2, '/faulty-warranty/Reports/Itemwise Replacement'),
  ('Warranty Certificate Reports', 165, 3, '/faulty-warranty/Reports/Warranty Certificate Reports'),
  ('Warranty Certificate Reports One by one', 165, 4, '/faulty-warranty/Reports/Warranty Certificate Reports One by one');

  --sub menu of Exports
   INSERT INTO Menus (title, parent_id, [order], route)
  VALUES('XML File Creation', 8, 1, '/export/XML File Creation'),
  ('ASC File Creation', 8, 2, '/export/ASC File Creation'),
  ('ASC Format File', 8, 3, '/export/ASC Format File');

  --sub-sub menu export/XML
    INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('XML File For Invoice', 174, 1, '/export/XML File Creation/XML File For Invoice'),
  ('XML File For General Ledger', 174, 2, '/export/XML File Creation/XML File For General Ledger'),
  ('XML File For Trial Balance with Opening', 174, 3, '/export/XML File Creation/XML File For Trial Balance with Opening'),
  ('XML File For Trail Balance without Opening', 174, 4, '/export/XML File Creation/XML File For Trail Balance without Opening');

  --sub-sub menu of Exports/ASC File Creation
  INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('ASC File For Invoices', 175, 1, '/export/ASC File Creation/ASC File For Invoice'),
  ('ASC File For General Ledger', 175, 2, '/export/ASC File Creation/ASC File For General Ledger'),
  ('ASC File For Cost Center', 175, 3, '/export/ASC File Creation/ASC File For Cost Center'),
  ('ASC File For Stock', 175, 4, '/export/ASC File Creation/ASC File For Stock');

  --sun-sub menu of ASC Formats print
  INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('General Ledger ASC Format Print', 176, 1, '/export/ASC Format File/General Ledger ASC Format Print'),
  ('Cost Center ASC Format Print', 176, 2, '/export/ASC Format File/Cost Center ASC Format Print'),
  ('Invoice ASC Format Print', 176, 3, '/export/ASC Format File/Invoice ASC Format Print'),
  ('Stock Value For ASC Format Print', 176, 4, '/export/ASC Format File/Stock Value For ASC Format Print');


  --sub menu of MIS
  INSERT INTO Menus (title, parent_id, [order], route)
  VALUES('Age wise Debtors List', 9, 1, '/mis/Age wise Debtors List'),
  ('Age wise Invetory Report', 9, 2, '/mis/Age wise Inventory Report'),
  ('Rs-Day Report', 9, 3, '/mis/Rs-Day Report'),
  ('Salesmans Sales Comparison', 9, 4, '/mis/Salesmans Sales Comparison'),
  ('Customers Sales Comparison', 9, 5, '/mis/Customers Sales Comparison'),
  ('MIS Inventory Report ', 9, 6, '/mis/MIS Inventory Report'),
  ('Itemwise Profitability', 9, 7, '/mis/Itemwise Profitability'),
  ('Product Groupwise Profitability', 9, 8, '/mis/Product Groupwise Profitability'),
  ('Customerwise Profiability', 9, 9, '/mis/Customerwise Profiability'),
  ('Salesmanwise Profitability', 9, 10, '/mis/Salesmanwise Profitability'),
  ('Customer-Itemwise Profitability', 9, 11, '/mis/Customer-Itemwise Profitability'),
  ('Itemwise-Customerwise Profitability', 9, 12, '/mis/Itemwise-Customerwise Profitability'),
  ('Industrywise Profitability', 9, 13, '/mis/Industrywise Profitability'),
  ('Customerwise-Product Groupwise Sales', 9, 14, '/mis/Customerwise-Product Groupwise Sales'),
  ('Salesman-Product Groupwise Sales', 9, 15, '/mis/Salesman-Product Groupwise Sales'),
  ('Cash Flows Statement', 9, 16, '/mis/Cash Flows Statement'),
  ('Visit Analysis Report', 9, 17, '/mis/Visit Analysis Report'),
  ('Visit Analysis Productwise Report', 9, 18, '/mis/Visit Analysis Productwise Report'),
  ('Sales Readymen Report', 9, 19, '/mis/Sales Readymen Report'),
  ('MD Report', 9, 20, '/mis/MD Report'),
  ('Bank Receipt Register', 9, 21, '/mis/Bank Receipt Register'),
  ('Cost Centerwise Profit and Loss', 9, 22, '/mis/Cost Centerwise Profit and Loss'),
  ('Log File Report', 9, 23, '/mis/Log File Report'),
  ('Visit Report For Analysis', 9, 24, '/mis/Visit Report For Analysis'),
  ('Customer Transfer Report', 9, 25, '/mis/Customer Transfer Report'),
  ('Audit Trail Report', 9, 26, '/mis/Audit Trail Report'),
  ('Customer List', 9, 27, '/mis/Customer List');

  --sub-sub menu of MIS/Log File report
    INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('Potential Change Log', 1192, 1, '/mis/Log File Report/Potential Change Log'),
  ('Customer Transfer Log', 1192, 2, '/mis/Log File Report/Customer Transfer Log');


  --sub menu of utility
  INSERT INTO Menus (title, parent_id, [order], route)
  VALUES('Masters', 10, 1, '/utility/Masters');

  --sub-sub menu of master

   INSERT INTO Menus (title, parent_id, [order], route)
  VALUES ('State master', 1199, 2, '/utility/Masters/State Master'),
   ('City Master', 1199, 3, '/utility/Masters/State Master'),
    ('Industrial Area', 1199, 4, '/utility/Masters/State Master'),
     ('Country Master', 1199, 5, '/utility/Masters/State Master'),
     ('Industry Type Master', 1199, 6, '/utility/Masters/State Master'),
     ('Customer Type Master', 1199, 7, '/utility/Masters/State Master'),
     ('Level Master', 1199, 8, '/utility/Masters/State Master'),
     ('Competitor Master', 1199, 9, '/utility/Masters/State Master'),
     ('Mastert ID', 1199, 10, '/utility/Masters/State Master'),
     ('Product Group Master', 1199, 11, '/utility/Masters/State Master'),
     ('Covering Letter', 1199, 12, '/utility/Masters/State Master'),
     ('Terms And Conditions', 1199, 13, '/utility/Masters/State Master'),
     ('Payment Followup Letter Master', 1199, 14, '/utility/Masters/State Master'),
     ('Balance Confirmation Letter Master', 1199, 15, '/utility/Masters/State Master');
     

     --correct sub menu of utility--
   INSERT INTO Menus (title, parent_id, [order], route)
     VALUES('Create Excel Files For Emails', 10, 2, '/utility/Create Excel Files For Emails'),
     ('Import Items', 10, 3, '/utility/Import Items'),
     ('Label Printing- Mail List', 10, 4, '/utility/Label Printing- Mail List'),
('Label Printing- Calender', 10, 5, '/utility/Label Printing- Calender'),
('Email Ids- Mail List', 10, 6, '/utility/Email Ids- Mail List'),
('Email Id- Calender', 10, 7, '/utility/Email Id- Calender'),
('Company Information', 10, 8, '/utility/Company Information'),
('Company Information- Trade Partners', 10, 9, '/utility/Company Information- Trade Partners'),
('Year end Processing', 10, 10, '/utility/Year end Processing'),
('Change Password', 10, 11, '/utility/Change Password'),
('User Log Report', 10, 12, '/utility/User Log Report'),
('User Wise Entries', 10, 13, '/utility/User Wise Entries'),
('New Year Creation', 10, 14, '/utility/New Year Creation'),
('Mailing Data', 10, 15, '/utility/Mailing Data'),
('Product Infocus Defination', 10, 16, '/utility/Product Infocus Defination'),
('Invoice For ASCII Report', 10, 17, '/utility/Invoice For ASCII Report'),
('Customer Transfer Utility ', 10, 18, '/utility/Customer Transfer Utility '),
('Customer View Utility', 10, 19, '/utility/Customer View Utility'),
('Customer Invoice Locking', 10, 20, '/utility/Customer Invoice Locking'),
('Salesman Signatures', 10, 21, '/utility/Salesman Signatures'),
('Calender View of Visits', 10, 22, '/utility/Calender View of Visits'),
('Calender View of Followups', 10, 23, '/utility/Calender View of Followups'),
('Lock Removed History', 10, 24, '/utility/Lock Removed History'),
('Contract Rate- Customers', 10, 25, '/utility/Contract Rate- Customers'),
('Quotation Currency- Item', 10, 26, '/utility/Quotation Currency- Item'),
('Product In focus- Import', 10, 27, '/utility/Product In focus- Import'),
('Customer Basket', 10, 28, '/utility/Customer Basket'),
 ('Update QR Code', 10, 29, '/utility/Update QR Code');
 




SELECT * FROM Menus;