define("userfrmCardManagementController", {
    //Type your controller code here 
});
define("frmCardManagementControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_hc1c38a3ed9c42119847b76859ef9fdf: function AS_Button_hc1c38a3ed9c42119847b76859ef9fdf(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmSpaceDetails"
        });
        ntf.navigate();
    }
});
define("frmCardManagementController", ["userfrmCardManagementController", "frmCardManagementControllerActions"], function() {
    var controller = require("userfrmCardManagementController");
    var controllerActions = ["frmCardManagementControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
