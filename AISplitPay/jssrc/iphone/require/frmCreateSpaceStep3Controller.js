define("userfrmCreateSpaceStep3Controller", {
    //Type your controller code here 
});
define("frmCreateSpaceStep3ControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_i79fe08a04d2405f81afb8b7f30e31d7: function AS_Button_i79fe08a04d2405f81afb8b7f30e31d7(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmDashboard"
        });
        ntf.navigate();
    },
    AS_Button_adf97243dfd846b08c6cc06fa3789231: function AS_Button_adf97243dfd846b08c6cc06fa3789231(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmDashboard"
        });
        ntf.navigate();
    }
});
define("frmCreateSpaceStep3Controller", ["userfrmCreateSpaceStep3Controller", "frmCreateSpaceStep3ControllerActions"], function() {
    var controller = require("userfrmCreateSpaceStep3Controller");
    var controllerActions = ["frmCreateSpaceStep3ControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
