define("userflxMainController", {
    //Type your controller code here 
});
define("flxMainControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_a3e41ccf1cb44b45935ee8a52885da89: function AS_Button_a3e41ccf1cb44b45935ee8a52885da89(eventobject, context) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmLogin"
        });
        ntf.navigate();
    }
});
define("flxMainController", ["userflxMainController", "flxMainControllerActions"], function() {
    var controller = require("userflxMainController");
    var controllerActions = ["flxMainControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
