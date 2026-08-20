define("userfrmSpaceDetailsController", {
    //Type your controller code here 
    onNavigate: function(params) {
        let viewObj = this.view;
        this.view.preShow = this.onPreShow(viewObj);
        this.view.segTransactions.onRowClick = function() {
            gblSelectedTransObject = viewObj.segTransactions.selectedRowItems[0];
            var ntf = new voltmx.mvc.Navigation("frmTransactionDetails");
            ntf.navigate();
        }
    },
    onPreShow: function(viewObj) {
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
    getTransactions: function(viewObj) {
        voltmx.print("AISplitPay Log ---------> getTransactions() ############# ");
        let splitPayDBObjService = voltmx.sdk.getCurrentInstance().getObjectService("SplitPayStorageObjSvc", {
            access: "online"
        });
        let transObject = new voltmx.sdk.dto.DataObject("Transactions");
        transObject.odataUrl = "$filter=(SoftDeleteFlag ne true or SoftDeleteFlag eq null) and space_id eq '" + gblSelectedSpaceObject.spaceId + "'";
        var options = {
            dataObject: transObject
        };
        splitPayDBObjService.fetch(options, function(response) {
            voltmx.print("GET Success: " + JSON.stringify(response));
            let transactions = response.records;
            let transData = [];
            if (transactions && transactions.length > 0) {
                for (let trans of transactions) {
                    transData.push({
                        "spaceId": gblSelectedSpaceObject.spaceId,
                        "transId": trans.transaction_id,
                        "lblMerchant": trans.merchant,
                        "imgTransaction": {
                            "src": (trans.transIcon === null || trans.transIcon === undefined || trans.transIcon === "") ? "team.png" : trans.transIcon
                        },
                        "lblAmount": trans.amount,
                        "lblDate": trans.date
                    });
                } //for
                viewObj.segTransactions.widgetDataMap = {
                    "spaceId": "spaceId",
                    "transId": "transId",
                    "lblMerchant": "lblMerchant",
                    "imgTransaction": "rule",
                    "imgTransaction": "imgTransaction",
                    "lblAmount": "lblAmount",
                    "lblDate": "lblDate"
                };
                viewObj.segTransactions.removeAll();
                if (transData.length > 0) {
                    viewObj.segTransactions.setData(transData);
                    viewObj.segTransactions.setVisibility(true);
                    //           viewObj.flxNoTrans.setVisibility(false);  
                } else {
                    viewObj.segTransactions.setVisibility(false);
                    //           viewObj.flxNoTrans.setVisibility(true);
                }
            } else {
                viewObj.segTransactions.setVisibility(false);
                //         viewObj.flxNoTrans.setVisibility(true);
            }
            voltmx.application.dismissLoadingScreen();
        }, function(error) {
            voltmx.print("GET Failed: " + JSON.stringify(error));
            viewObj.segTransactions.setVisibility(false);
            //       viewObj.flxNoTrans.setVisibility(true);
            voltmx.application.dismissLoadingScreen();
        });
    }
});
define("frmSpaceDetailsControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_gd632871743b43018b23fd51d4aabe8b: function AS_Button_gd632871743b43018b23fd51d4aabe8b(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmAddToWallet"
        });
        ntf.navigate();
    },
    AS_Button_cd19f2a022574f4dbc2f9313307e5dea: function AS_Button_cd19f2a022574f4dbc2f9313307e5dea(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmCardManagement"
        });
        ntf.navigate();
    },
    AS_Label_d85483507b1b4699b3080c36cc83379e: function AS_Label_d85483507b1b4699b3080c36cc83379e(eventobject, x, y) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmSpaceManagement"
        });
        ntf.navigate();
    },
    AS_Button_fa5b681c86b5471fa5f47acf0d88f47a: function AS_Button_fa5b681c86b5471fa5f47acf0d88f47a(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmDashboard"
        });
        ntf.navigate();
    },
    AS_Segment_c231d5666b4e4cdaaece99d8d70699e2: function AS_Segment_c231d5666b4e4cdaaece99d8d70699e2(eventobject, sectionNumber, rowNumber) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmTransactionDetails"
        });
        ntf.navigate();
    }
});
define("frmSpaceDetailsController", ["userfrmSpaceDetailsController", "frmSpaceDetailsControllerActions"], function() {
    var controller = require("userfrmSpaceDetailsController");
    var controllerActions = ["frmSpaceDetailsControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
