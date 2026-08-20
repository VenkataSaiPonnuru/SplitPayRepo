define("userflxMembersController", {
    //Type your controller code here 
});
define("flxMembersControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
});
define("flxMembersController", ["userflxMembersController", "flxMembersControllerActions"], function() {
    var controller = require("userflxMembersController");
    var controllerActions = ["flxMembersControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
