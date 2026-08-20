define({
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_i79fe08a04d2405f81afb8b7f30e31d7: function AS_Button_i79fe08a04d2405f81afb8b7f30e31d7(eventobject) {
        var self = this;
        gblSpaceObject.rule = "Split Equally";
        self.createSpace.call(this);
    },
    AS_Button_adf97243dfd846b08c6cc06fa3789231: function AS_Button_adf97243dfd846b08c6cc06fa3789231(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmDashboard"
        });
        ntf.navigate();
    }
});