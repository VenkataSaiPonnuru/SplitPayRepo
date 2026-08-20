define("userfrmSpaceManagementController", {
    //Type your controller code here 
    onPreShow: function() {
        let scopeObj = this;
        this.view.lblSpaceName.text = gblSelectedSpaceObject.lblSpaceName.text;
        this.view.imgUser.src = gblSelectedSpaceObject.imgSettings.src;
        this.view.lblRuleData = gblSelectedSpaceObject.rule;
        let segData = [];
        let memebersList = gblSelectedSpaceObject.membersList.split(",");
        for (let index = 0; index < memebersList.length; index++) {
            segData.push({
                "imgUser": {
                    "src": "konymp_user_image_1.png"
                },
                "lblHeader": {
                    "text": memebersList[index]
                },
                "imgSelect": {
                    "src": "remove.png"
                }
            });
        }
        this.view.segMembers.removeAll();
        this.view.segMembers.setData(segData);
    },
    onClickSegRow: function(eventObj) {
        let selectedIndex = this.view.segMembers.selectedRowIndex;
        let selectedItems = this.view.segMembers.selectedRowItems[0];
        let selectedMember = selectedItems.lblHeader.text;
        gblSelectedSpaceObject.membersList = gblSelectedSpaceObject.membersList.split(",") // convert string → array
            .filter(member => member.trim() !== selectedMember) // remove match
            .join(",");
        deleteMemberFromSpaceFromInvitation(selectedMember, gblSelectedSpaceObject.spaceId, gblSelectedSpaceObject.membersList);
        let segData = [];
        let memebersList = gblSelectedSpaceObject.membersList.split(",");
        for (let index = 0; index < memebersList.length; index++) {
            segData.push({
                "imgUser": {
                    "src": "konymp_user_image_1.png"
                },
                "lblHeader": {
                    "text": memebersList[index]
                },
                "imgSelect": {
                    "src": "closeicon_3.png"
                }
            });
        }
        this.view.segMembers.removeAll();
        this.view.segMembers.setData(segData);
    },
    inviteMemebers: function() {
        let senderName = gblSelectedSpaceObject.created_by_email;
        let spaceName = gblSelectedSpaceObject.lblSpaceName.text;
        let inviteLink = "https://harlequin-caresse-89.tiiny.site";
        let fullMessage = `You're invited! *${senderName}* is using AI SplitPay to make sharing expenses easier, and they want you to join the *"${spaceName}"* Space.

Join the group here:
${inviteLink}`;
        let encodedMessage = encodeURIComponent(fullMessage);
        var url = "whatsapp://send?text=" + encodedMessage;
        try {
            voltmx.application.openURL(url);
        } catch (err) {
            // Handle error, e.g., WhatsApp is not installed
            alert("Could not open WhatsApp. Please ensure it is installed on your device.");
            voltmx.print("Error opening WhatsApp URL: " + JSON.stringify(err));
        }
    }
});
define("frmSpaceManagementControllerActions", {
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
define("frmSpaceManagementController", ["userfrmSpaceManagementController", "frmSpaceManagementControllerActions"], function() {
    var controller = require("userfrmSpaceManagementController");
    var controllerActions = ["frmSpaceManagementControllerActions"];
    return voltmx.visualizer.mixinControllerActions(controller, controllerActions);
});
