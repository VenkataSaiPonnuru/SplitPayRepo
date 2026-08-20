define({ 

  //Type your controller code here 

  onNavigate: function(params){
    let viewObj = this.view;
    this.view.preShow = this.onPreShow(viewObj);
	this.view.segTransactions.onRowClick = function(){
      gblSelectedTransObject = viewObj.segTransactions.selectedRowItems[0];
      var ntf = new voltmx.mvc.Navigation("frmTransactionDetails");
      ntf.navigate();
    }
  },

  onPreShow: function(viewObj){
    this.view.headerTitleLabel.text = gblSelectedSpaceObject.lblSpaceName.text;
    //TODO:RAVI
    //Card details 
    //Transaction details
    //Card limits
    this.view.lblCardNumber.text = maskCardNumber(generateRandom16DigitNumber());
    this.view.lblEXp.text = "EXP 12/29";
    this.view.lblCVV.text = "***"
    this.view.lblAvailableCredit.text = "$ 10000";
    
    this.getTransactions(viewObj);
  },
  
  getTransactions: function(viewObj){
    voltmx.print("AISplitPay Log ---------> getTransactions() ############# ");
    let splitPayDBObjService = voltmx.sdk.getCurrentInstance().getObjectService("SplitPayStorageObjSvc", {access: "online"});
    let transObject = new voltmx.sdk.dto.DataObject("Transactions");
    transObject.odataUrl = "$filter=(SoftDeleteFlag ne true or SoftDeleteFlag eq null) and space_id eq '" + gblSelectedSpaceObject.spaceId + "'";

    var options = {
      dataObject: transObject
    };

    splitPayDBObjService.fetch(options,function(response) {
      voltmx.print("GET Success: " + JSON.stringify(response));
      let transactions = response.records;
      let transData = [];
      if (transactions && transactions.length > 0) {
        for(let trans of transactions){
            transData.push({
              "spaceId" : gblSelectedSpaceObject.spaceId,
              "transId" : trans.transaction_id,
              "lblMerchant": trans.merchant,
              "imgTransaction": {"src": (trans.transIcon === null || trans.transIcon === undefined || trans.transIcon === "") ? "team.png" : trans.transIcon},
              "lblAmount": trans.amount,
              "lblDate": trans.date
            });
        }//for
        viewObj.segTransactions.widgetDataMap = {
          "spaceId" : "spaceId",
          "transId" : "transId",
          "lblMerchant" : "lblMerchant",
          "imgTransaction": "rule",
          "imgTransaction" : "imgTransaction",
          "lblAmount" : "lblAmount",
          "lblDate" : "lblDate"
        };
        viewObj.segTransactions.removeAll();
        if(transData.length > 0){
          viewObj.segTransactions.setData(transData);
          viewObj.segTransactions.setVisibility(true);
//           viewObj.flxNoTrans.setVisibility(false);  
        }else{
          viewObj.segTransactions.setVisibility(false);
//           viewObj.flxNoTrans.setVisibility(true);
        }
      }
      else {
        viewObj.segTransactions.setVisibility(false);
//         viewObj.flxNoTrans.setVisibility(true);
      }
      voltmx.application.dismissLoadingScreen();
    },function(error) {
      voltmx.print("GET Failed: " + JSON.stringify(error));
      viewObj.segTransactions.setVisibility(false);
//       viewObj.flxNoTrans.setVisibility(true);
      voltmx.application.dismissLoadingScreen();
    });
  }

});