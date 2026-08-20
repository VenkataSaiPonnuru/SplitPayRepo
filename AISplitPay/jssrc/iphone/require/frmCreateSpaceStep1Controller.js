define("userfrmCreateSpaceStep1Controller", {
    //Type your controller code here 
});
define("frmCreateSpaceStep1ControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_b9b4e121c0a1411da164f4e11e2517ea: function AS_Button_b9b4e121c0a1411da164f4e11e2517ea(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmCreateSpaceStep2"
        });
        ntf.navigate();
    },
    AS_Button_dffb25f56f89411e8422a7e9ba39f476: function AS_Button_dffb25f56f89411e8422a7e9ba39f476(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmDashboard"
        });
        ntf.navigate();
    }
});
define("frmCreateSpaceStep1Controller", ["userfrmCreateSpaceStep1Controller", "frmCreateSpaceStep1ControllerActions"], function() {
    var controller = require("userfrmCreateSpaceStep1Controller");
    var controllerActions = ["frmCreateSpaceStep1ControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
