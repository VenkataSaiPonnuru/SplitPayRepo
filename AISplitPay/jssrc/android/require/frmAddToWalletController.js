define("userfrmAddToWalletController", {
    //Type your controller code here 
    navigateToCardSuccess: function() {
        voltmx.application.openURL("https://www.android.com/payapp/");
        voltmx.timer.schedule("successTimer", function() {
            var ntf = new voltmx.mvc.Navigation("frmSuccess");
            ntf.navigate();
        }, 3, false);
    }
});
define("frmAddToWalletControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_c69bf077d8c94e4da8dcd661ab007d4e: function AS_Button_c69bf077d8c94e4da8dcd661ab007d4e(eventobject) {
        var self = this;
        return self.navigateToCardSuccess.call(this);
    },
    AS_Button_e3c922f2d8634d209623bc5e36ed42ca: function AS_Button_e3c922f2d8634d209623bc5e36ed42ca(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmSpaceDetails"
        });
        ntf.navigate();
    }
});
define("frmAddToWalletController", ["userfrmAddToWalletController", "frmAddToWalletControllerActions"], function() {
    var controller = require("userfrmAddToWalletController");
    var controllerActions = ["frmAddToWalletControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
