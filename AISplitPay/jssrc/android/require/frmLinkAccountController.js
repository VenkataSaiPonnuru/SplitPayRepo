define("userfrmLinkAccountController", {
    //Type your controller code here 
});
define("frmLinkAccountControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_f18ab3b7a7af4f529331a62cb5caae3d: function AS_Button_f18ab3b7a7af4f529331a62cb5caae3d(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmPlaid"
        });
        ntf.navigate();
    },
    AS_Button_ce45b4b53bd549a985f7a9ea47c5f665: function AS_Button_ce45b4b53bd549a985f7a9ea47c5f665(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmLogin"
        });
        ntf.navigate();
    }
});
define("frmLinkAccountController", ["userfrmLinkAccountController", "frmLinkAccountControllerActions"], function() {
    var controller = require("userfrmLinkAccountController");
    var controllerActions = ["frmLinkAccountControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
