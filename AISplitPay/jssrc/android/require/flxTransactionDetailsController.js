define("userflxTransactionDetailsController", {
    //Type your controller code here 
});
define("flxTransactionDetailsControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
});
define("flxTransactionDetailsController", ["userflxTransactionDetailsController", "flxTransactionDetailsControllerActions"], function() {
    var controller = require("userflxTransactionDetailsController");
    var controllerActions = ["flxTransactionDetailsControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
