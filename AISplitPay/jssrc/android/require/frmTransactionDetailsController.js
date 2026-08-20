define("userfrmTransactionDetailsController", {
    //Type your controller code here 
    onNavigate: function(params) {
        let viewObj = this.view;
        this.view.preShow = this.onPreShow(viewObj);
    },
    onPreShow: function(viewObj) {
        this.view.lblMerchant.text = gblSelectedTransObject.lblMerchant;
        this.view.imgTrans.src = gblSelectedTransObject.imgTransaction.src;
        this.view.lblDate.text = gblSelectedTransObject.lblDate;
        this.view.lblAmount.text = gblSelectedTransObject.lblAmount;
        let memebersList = gblSelectedSpaceObject.membersList.split(",");
        let splitAmount = (parseInt(gblSelectedTransObject.lblAmount.substring(1).trim()) / memebersList.length).toFixed(2);
        //     let splitAmount = (parseFloat(gblSelectedTransObject.lblAmount.replace(/[^0-9.]/g, '')) / gblSelectedSpaceObject.membersList.length).toFixed(2);
        let transUsers = [];
        for (let index = 0; index < memebersList.length; index++) {
            transUsers.push({
                "imgUser": {
                    "src": "konymp_user_image_1.png"
                },
                "lblHeader": {
                    "text": memebersList[index]
                },
                "lblAmount": {
                    "text": "$" + splitAmount
                }
            });
        }
        this.view.segTransactionDetails.removeAll();
        this.view.segTransactionDetails.setData(transUsers);
    },
});
define("frmTransactionDetailsControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_c40a5454035547368d5ee3835fee5d47: function AS_Button_c40a5454035547368d5ee3835fee5d47(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmSpaceDetails"
        });
        ntf.navigate();
    }
});
define("frmTransactionDetailsController", ["userfrmTransactionDetailsController", "frmTransactionDetailsControllerActions"], function() {
    var controller = require("userfrmTransactionDetailsController");
    var controllerActions = ["frmTransactionDetailsControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
