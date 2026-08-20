define("userfrmDashboardController", {
    //Type your controller code here 
});
define("frmDashboardControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_f79300b45a384f3a8d70a40073594888: function AS_Button_f79300b45a384f3a8d70a40073594888(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmCreateSpaceStep1"
        });
        ntf.navigate();
    },
    AS_FlexContainer_i814f8f6ee22416aa6887880aadf6c57: function AS_FlexContainer_i814f8f6ee22416aa6887880aadf6c57(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmSpaceDetails"
        });
        ntf.navigate();
    },
    AS_FlexContainer_e1149b3275da4aa38af532e0222f994e: function AS_FlexContainer_e1149b3275da4aa38af532e0222f994e(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmSpaceDetails"
        });
        ntf.navigate();
    },
    AS_FlexContainer_fadc16edba4b48c1a6e266bffcf8c2b7: function AS_FlexContainer_fadc16edba4b48c1a6e266bffcf8c2b7(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmSpaceDetails"
        });
        ntf.navigate();
    }
});
define("frmDashboardController", ["userfrmDashboardController", "frmDashboardControllerActions"], function() {
    var controller = require("userfrmDashboardController");
    var controllerActions = ["frmDashboardControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
