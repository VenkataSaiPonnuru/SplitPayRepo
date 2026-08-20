define({
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_Button_b512946fb53945e1af7ad3607fb1b992: function AS_Button_b512946fb53945e1af7ad3607fb1b992(eventobject) {
        var self = this;
        return self.inviteMemebers.call(this);
    },
    AS_Button_ef2e46cf91034f2c93815d53b4c0a066: function AS_Button_ef2e46cf91034f2c93815d53b4c0a066(eventobject) {
        var self = this;
        var ntf = new voltmx.mvc.Navigation({
            "appName": "AISplitPay",
            "friendlyName": "frmSpaceDetails"
        });
        ntf.navigate();
    },
    AS_Form_ibaf33a6b4854952a4f8ceb409c05701: function AS_Form_ibaf33a6b4854952a4f8ceb409c05701(eventobject) {
        var self = this;
        return self.onPreShow.call(this);
    },
    AS_Segment_c813879fde874bfbb6dd1f2a13a06aa9: function AS_Segment_c813879fde874bfbb6dd1f2a13a06aa9(eventobject, sectionNumber, rowNumber) {
        var self = this;
        return self.onClickSegRow.call(this, null);
    }
});