define("userfrmCreateSpaceStep2Controller", {
    //Type your controller code here 
});
define("frmCreateSpaceStep2ControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_c8a16b827e46466b8377c58ae65de3fa: function AS_Button_c8a16b827e46466b8377c58ae65de3fa(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmCreateSpaceStep3"
        });
        ntf.navigate();
    },
    AS_Button_ie09ad22d8df4e56908cf94f2def9a97: function AS_Button_ie09ad22d8df4e56908cf94f2def9a97(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmDashboard"
        });
        ntf.navigate();
    }
});
define("frmCreateSpaceStep2Controller", ["userfrmCreateSpaceStep2Controller", "frmCreateSpaceStep2ControllerActions"], function() {
    var controller = require("userfrmCreateSpaceStep2Controller");
    var controllerActions = ["frmCreateSpaceStep2ControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
