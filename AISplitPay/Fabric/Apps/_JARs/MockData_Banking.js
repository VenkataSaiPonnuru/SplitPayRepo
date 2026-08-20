function getAccountBalance(){
    var body = new com.konylabs.middleware.dataobject.Param();
    body.setName('body');
    var response = [
          {
            "accountId": "79413",
            "useableBalance": "18,085.16",
            "lockedAmount": "500.00",
            "productId": "Savings",
            "clearedBalance": "18,585.16",
            "accountName": "Rolf Gerling",
            "ledgerBalance": "18,585.16",
            "workingBalance": "18,585.16",
            "currencyId": "USD"
        },
        {
            "accountId": "81647",
            "useableBalance": "75,017.48",
            "productId": "Checking",
            "clearedBalance": "75,017.48",
            "accountName": "Rolf Gerling",
            "ledgerBalance": "75,017.48",
            "workingBalance": "75,017.48",
            "currencyId": "USD",
            "limitReferenceId": "100.04"
        },
        {
            "accountId": "79863",
            "useableBalance": "5,080.28",
            "productId": "Credit",
            "clearedBalance": "5,080.28",
            "accountName": "Rolf Gerling",
            "ledgerBalance": "5,080.28",
            "workingBalance": "5,080.28",
            "currencyId": "USD",
            "limitReferenceId": "100.03"
        }
    ];

    body.setValue(JSON.stringify(response));
    result.setParam(body);
}

function getTransactions(){
    var body = new com.konylabs.middleware.dataobject.Param();
    body.setName('body');
    var response = [
        {
            "statementAmount": -100,
            "accountId": "79685",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT191072YWKK",
            "narrative": "AA Loan Repayment To Loan: 86398",
            "statementId": "187437734483673.000001",
            "bookingDate": "2019-04-17",
            "currencyId": "USD"
        },
        {
            "statementAmount": -3000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19107QSPBH",
            "narrative": "Standing Order Chris Samuel",
            "statementId": "187436597181184.100002",
            "bookingDate": "2019-04-17",
            "currencyId": "USD"
        },
        {
            "statementAmount": 30000,
            "accountId": "79685",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "AAACT19107P28P0943",
            "narrative": "Credit Arrangement Account Settle via Instructions",
            "statementId": "187435797883396.270001",
            "bookingDate": "2019-04-17",
            "currencyId": "USD"
        },
        {
            "statementAmount": -1500,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "MFTRAD1910733144",
            "narrative": "Securities Purchase Subscription of MF units for FIDELITY EQUTIY FUND - GROWTH",
            "statementId": "187433989584230.000002",
            "bookingDate": "2019-04-17",
            "currencyId": "USD"
        },
        {
            "statementAmount": -500,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "TT191071T31C",
            "narrative": "Cash Withdrawal(Local Ccy) By cheque No: 120008",
            "statementId": "187433531381648.020001",
            "bookingDate": "2019-04-17",
            "currencyId": "USD"
        },
        {
            "statementAmount": -750,
            "accountId": "79685",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19107XNSK0",
            "narrative": "Standing Order",
            "statementId": "187432487481186.020002",
            "bookingDate": "2019-04-17",
            "currencyId": "USD"
        },
        {
            "statementAmount": 750,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19107XNSK0",
            "narrative": "Standing Order 100336",
            "statementId": "187432487481186.020001",
            "bookingDate": "2019-04-17",
            "currencyId": "USD"
        },
        {
            "statementAmount": 362.87,
            "accountId": "79502",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19107VCH68",
            "narrative": "Transfer In From Acc.No. - 79413",
            "statementId": "187432296884420.010002",
            "bookingDate": "2019-04-17",
            "currencyId": "GBP"
        },
        {
            "statementAmount": -500,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19107VCH68",
            "narrative": "Transfer Out To Acc.No.- 79502",
            "statementId": "187432296884420.010001",
            "bookingDate": "2019-04-17",
            "currencyId": "USD"
        },
        {
            "statementAmount": -750,
            "accountId": "79685",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT191065YPK4",
            "narrative": "Standing Order",
            "statementId": "187432783379686.020002",
            "bookingDate": "2019-04-16",
            "currencyId": "USD"
        },
        {
            "statementAmount": 750,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT191065YPK4",
            "narrative": "Standing Order 100336",
            "statementId": "187432783379686.020001",
            "bookingDate": "2019-04-16",
            "currencyId": "USD"
        },
        {
            "statementAmount": -3000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT191061VSWD",
            "narrative": "Standing Order Chris Samuel",
            "statementId": "187430234179685.040002",
            "bookingDate": "2019-04-16",
            "currencyId": "USD"
        },
        {
            "statementAmount": -3000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19102YB25Q",
            "narrative": "Standing Order Chris Samuel",
            "statementId": "187435697877717.030002",
            "bookingDate": "2019-04-12",
            "currencyId": "USD"
        },
        {
            "statementAmount": -3000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT191013FK3Z",
            "narrative": "Standing Order Chris Samuel",
            "statementId": "187433965077284.010002",
            "bookingDate": "2019-04-11",
            "currencyId": "USD"
        },
        {
            "statementAmount": -2.28,
            "accountId": "81647",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "AAACT19098J223XGJ0",
            "narrative": "Debit Arrangement Tax Capitalise Schedule CUSTOMER = 100336 DEAL AMT = 22.76 DEAL CCY = USD TAX CODE = 6 TAX",
            "statementId": "187434420377105.000003",
            "bookingDate": "2019-04-08",
            "currencyId": "USD"
        },
        {
            "statementAmount": 22.76,
            "accountId": "81647",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "AAACT19098J223XGJ0",
            "narrative": "Interest - Capitalise Credit Interest Capitalise Schedule",
            "statementId": "187434420377105.000002",
            "bookingDate": "2019-04-08",
            "currencyId": "USD"
        },
        {
            "statementAmount": -3,
            "accountId": "81647",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "AAACT19098J223XGJ0",
            "narrative": "Charge - Capitalise Management Fees Capitalise Schedule",
            "statementId": "187434420377105.000001",
            "bookingDate": "2019-04-08",
            "currencyId": "USD"
        },
        {
            "statementAmount": -3000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19098F0LHX",
            "narrative": "Standing Order Chris Samuel",
            "statementId": "187432003875483.040002",
            "bookingDate": "2019-04-08",
            "currencyId": "USD"
        },
        {
            "statementAmount": -3000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19094M1580",
            "narrative": "Standing Order Chris Samuel",
            "statementId": "187436675574424.010002",
            "bookingDate": "2019-04-04",
            "currencyId": "USD"
        },
        {
            "statementAmount": -2000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "TT19094FFGNW",
            "narrative": "Transfer Debit FUND TRANSFER",
            "statementId": "187434775075139.020002",
            "bookingDate": "2019-04-04",
            "currencyId": "USD"
        },
        {
            "statementAmount": -1000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "TT19093W1K82",
            "narrative": "Transfer Debit FUND TRANSFER",
            "statementId": "187433819374139.000001",
            "bookingDate": "2019-04-03",
            "currencyId": "USD"
        },
        {
            "statementAmount": -3000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19093M0JZT",
            "narrative": "Standing Order Chris Samuel",
            "statementId": "187430158672760.010002",
            "bookingDate": "2019-04-03",
            "currencyId": "USD"
        },
        {
            "statementAmount": -7500,
            "accountId": "79685",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "BNK19091JHLKLG0C",
            "narrative": "Internal Transfer Cust Debit Book with charges",
            "statementId": "187438948171691.020001",
            "bookingDate": "2019-04-01",
            "currencyId": "USD"
        },
        {
            "statementAmount": 11000,
            "accountId": "79685",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "AAACT19091XN0TX4D8",
            "narrative": "Credit Arrangement Account Settle via Instructions",
            "statementId": "187437881271952.060001",
            "bookingDate": "2019-04-01",
            "currencyId": "USD"
        },
        {
            "statementAmount": -3000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19091X60PD",
            "narrative": "Standing Order Chris Samuel",
            "statementId": "187437828271349.000002",
            "bookingDate": "2019-04-01",
            "currencyId": "USD"
        },
        {
            "statementAmount": -40000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "AAACT19091MVBX88QP",
            "narrative": "Debit Arrangement Account Settle via Instructions",
            "statementId": "187435461271606.420001",
            "bookingDate": "2019-04-01",
            "currencyId": "USD"
        },
        {
            "statementAmount": -1000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "TT19091BJW7M",
            "narrative": "Transfer Debit FUND TRANSFER",
            "statementId": "187434177972323.020001",
            "bookingDate": "2019-04-01",
            "currencyId": "USD"
        },
        {
            "statementAmount": 5000,
            "accountId": "79863",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "BNK19091LLLMMGHK",
            "narrative": "Internal Transfer Cust Credit Book with charges",
            "statementId": "187433950871691.020002",
            "bookingDate": "2019-04-01",
            "currencyId": "EUR"
        },
        {
            "statementAmount": -5914.84,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "BNK19091LLLMMGHK",
            "narrative": "Internal Transfer Cust Debit Book with charges",
            "statementId": "187433950871691.020001",
            "bookingDate": "2019-04-01",
            "currencyId": "USD"
        },
        {
            "statementAmount": -3000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19088D0PX3",
            "narrative": "Standing Order Chris Samuel",
            "statementId": "187432725570917.010002",
            "bookingDate": "2019-03-29",
            "currencyId": "USD"
        },
        {
            "statementAmount": 80000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "AAACT1908754SK1Q2X",
            "narrative": "Credit Arrangement Account Settle via Instructions",
            "statementId": "187439947069733.090001",
            "bookingDate": "2019-03-28",
            "currencyId": "USD"
        },
        {
           "statementAmount": -3000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19087R2Q8V",
            "narrative": "Standing Order Chris Samuel",
            "statementId": "187436613369004.010002",
            "bookingDate": "2019-03-28",
            "currencyId": "USD"
        },
        {
            "statementAmount": -1000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT1908747H95",
            "narrative": "Outward Cheque - Dr FUND TRANSFER",
            "statementId": "187433713969985.030002",
            "bookingDate": "2019-03-28",
            "currencyId": "USD"
        },
        {
            "statementAmount": -100,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "VISA.2347894125896346",
            "narrative": "Debit Card Charges",
            "statementId": "187431260769563.030001",
            "bookingDate": "2019-03-28",
            "currencyId": "USD"
        },
        {
            "statementAmount": -3000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19086JYRDW",
            "narrative": "Standing Order Chris Samuel",
            "statementId": "187435652568705.040002",
            "bookingDate": "2019-03-27",
            "currencyId": "USD"
        },
        {
            "statementAmount": -500,
            "accountId": "79685",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "AAACT19085KZDTLS29",
            "narrative": "Debit Arrangement Account Settle via Instructions",
            "statementId": "187434947067475.360001",
            "bookingDate": "2019-03-26",
            "currencyId": "USD"
        },
        {
            "statementAmount": -100,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "PS.79413",
            "narrative": "Commission Paid CCY = USD AMOUNT = -100",
            "statementId": "187434699368232.020001",
            "bookingDate": "2019-03-26",
            "currencyId": "USD"
        },
        {
            "statementAmount": -3000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19085TQRZQ",
           "narrative": "Standing Order Chris Samuel",
            "statementId": "187434533566010.010002",
            "bookingDate": "2019-03-26",
            "currencyId": "USD"
        },
        {
            "statementAmount": -100,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT190856G7JD",
            "narrative": "Outward Cheque - Dr FUND TRANSFER",
            "statementId": "187432793268336.000002",
            "bookingDate": "2019-03-26",
            "currencyId": "USD"
        },
        {
            "statementAmount": 2000,
            "accountId": "79685",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT190797R2RK",
            "narrative": "Transfer In From Acc.No. - 79267",
            "statementId": "187439916663596.000002",
            "bookingDate": "2019-03-20",
            "currencyId": "USD"
        },
        {
            "statementAmount": 2000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19079X0RKQ",
            "narrative": "Transfer In From Acc.No. - 79267",
            "statementId": "187439544463642.030002",
            "bookingDate": "2019-03-20",
            "currencyId": "USD"
        },
        {
            "statementAmount": 50000,
            "accountId": "79685",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT190793PVZT",
            "narrative": "AA Loan Repayment To Loan: 79685",
            "statementId": "187439533863318.030001",
            "bookingDate": "2019-03-20",
            "currencyId": "USD"
        },
        {
            "statementAmount": -50,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "TT19079K748D",
            "narrative": "Commission Paid",
            "statementId": "187439171763808.040002",
            "bookingDate": "2019-03-20",
            "currencyId": "USD"
        },
        {
            "statementAmount": 50000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "TT19079K748D",
            "narrative": "Deposit Cash (Local Currency)",
            "statementId": "187439171763808.040001",
            "bookingDate": "2019-03-20",
            "currencyId": "USD"
        },
        {
            "statementAmount": -49000,
            "accountId": "79685",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19079TQN55",
            "narrative": "Transfer Out To Acc.No.- 79413",
            "statementId": "187438961063822.030002",
            "bookingDate": "2019-03-20",
            "currencyId": "USD"
        },
        {
            "statementAmount": 49000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19079TQN55",
            "narrative": "Transfer In From Acc.No. - 79685",
            "statementId": "187438961063822.030001",
            "bookingDate": "2019-03-20",
            "currencyId": "USD"
        },
        {
            "statementAmount": 100000,
            "accountId": "79685",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19079Z9PW6",
            "narrative": "Transfer In From Acc.No. - 21067",
            "statementId": "187437380864265.000002",
            "bookingDate": "2019-03-20",
            "currencyId": "USD"
        },
        {
            "statementAmount": 75000,
            "accountId": "79685",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19079L7VL2",
            "narrative": "AA Loan Repayment To Loan: 79685",
            "statementId": "187436705863284.030001",
            "bookingDate": "2019-03-20",
            "currencyId": "USD"
        },
        {
            "statementAmount": -55000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "AAACT19079PS24J14Z",
            "narrative": "Debit Arrangement Account Settle via Instructions",
            "statementId": "187435991264148.420001",
            "bookingDate": "2019-03-20",
            "currencyId": "USD"
        },
        {
            "statementAmount": 500,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT190796RG8L",
            "narrative": "Transfer In From Acc.No. - 80144",
            "statementId": "187434910163854.000001",
            "bookingDate": "2019-03-20",
            "currencyId": "USD"
        },
        {
            "statementAmount": -500,
            "accountId": "81647",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19079CYZ51",
            "narrative": "AA Loan Repayment To Loan: 81833",
            "statementId": "187433557265021.030001",
            "bookingDate": "2019-03-20",
            "currencyId": "USD"
        },
        {
            "statementAmount": 10000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "TT19079D5MYC",
            "narrative": "Transfer Credit FUND TRANSFER",
            "statementId": "187433153365378.040002",
            "bookingDate": "2019-03-20",
            "currencyId": "USD"
        },
        {
            "statementAmount": 350,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19079MR6G9",
            "narrative": "Transfer In From Acc.No. - 79359",
            "statementId": "187431824363858.040002",
            "bookingDate": "2019-03-20",
            "currencyId": "USD"
        },
        {
            "statementAmount": 75000,
            "accountId": "81647",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "FT19079ZRBTT",
            "narrative": "AA Loan Repayment To Loan: 81647",
            "statementId": "187431722364312.000001",
            "bookingDate": "2019-03-20",
            "currencyId": "USD"
        },
        {
            "statementAmount": -30000,
            "accountId": "79413",
            "companyId": "601613",
            "accountName": "Rolf Gerling",
            "transactionReference": "AAACT190790MK7QB16",
            "narrative": "Debit Arrangement Account Settle via Instructions",
            "statementId": "187430173563952.120001",
            "bookingDate": "2019-03-20",
            "currencyId": "USD"
        }
    ];

    body.setValue(JSON.stringify(response));
    result.setParam(body);
}
