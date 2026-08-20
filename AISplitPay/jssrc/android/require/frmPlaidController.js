define("userfrmPlaidController", {
    //Type your controller code here 
    onNavigate: function(params) {
        this.view.btnLinkWithPlaid.onClick = this.plaidFlow;
    },
    plaidFlow: function() {
        var ntf = new voltmx.mvc.Navigation("frmLogin");
        ntf.navigate();
        alert("You’ve successfully signed up with AI SplitPay! Please proceed to log in.");
    }
});
define("frmPlaidControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
});
define("frmPlaidController", ["userfrmPlaidController", "frmPlaidControllerActions"], function() {
    var controller = require("userfrmPlaidController");
    var controllerActions = ["frmPlaidControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
