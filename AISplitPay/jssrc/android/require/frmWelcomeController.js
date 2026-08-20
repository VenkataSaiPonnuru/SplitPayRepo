define("userfrmWelcomeController", {
    //Type your controller code here 
});
define("frmWelcomeControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
});
define("frmWelcomeController", ["userfrmWelcomeController", "frmWelcomeControllerActions"], function() {
    var controller = require("userfrmWelcomeController");
    var controllerActions = ["frmWelcomeControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
