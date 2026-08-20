define("userflxContactsTemplateController", {
    //Type your controller code here 
});
define("flxContactsTemplateControllerActions", {
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
});
define("flxContactsTemplateController", ["userflxContactsTemplateController", "flxContactsTemplateControllerActions"], function() {
    var controller = require("userflxContactsTemplateController");
    var controllerActions = ["flxContactsTemplateControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
