define("userfrmAcceptInvitationController", {
    //Type your controller code here 
});
define("frmAcceptInvitationControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_ef5c05c19b0f4c438c9d7919a31f1449: function AS_Button_ef5c05c19b0f4c438c9d7919a31f1449(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmSignUp"
        });
        ntf.navigate();
    },
    AS_FlexContainer_a9637b460c6747599941543b3638a91d: function AS_FlexContainer_a9637b460c6747599941543b3638a91d(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmLogin"
        });
        ntf.navigate();
    }
});
define("frmAcceptInvitationController", ["userfrmAcceptInvitationController", "frmAcceptInvitationControllerActions"], function() {
    var controller = require("userfrmAcceptInvitationController");
    var controllerActions = ["frmAcceptInvitationControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
