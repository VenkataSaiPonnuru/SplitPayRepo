define("userfrmSuccessController", {
    //Type your controller code here 
});
define("frmSuccessControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_b9f33f2a5c9c447295834426c9f43f97: function AS_Button_b9f33f2a5c9c447295834426c9f43f97(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmSpaceDetails"
        });
        ntf.navigate();
    }
});
define("frmSuccessController", ["userfrmSuccessController", "frmSuccessControllerActions"], function() {
    var controller = require("userfrmSuccessController");
    var controllerActions = ["frmSuccessControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
