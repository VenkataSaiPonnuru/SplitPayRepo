define("userflxSpaceController", {
    //Type your controller code here 
});
define("flxSpaceControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
});
define("flxSpaceController", ["userflxSpaceController", "flxSpaceControllerActions"], function() {
    var controller = require("userflxSpaceController");
    var controllerActions = ["flxSpaceControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
