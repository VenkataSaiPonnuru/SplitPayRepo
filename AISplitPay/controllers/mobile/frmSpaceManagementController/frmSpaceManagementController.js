define({ 

  //Type your controller code here 

  onPreShow: function(){
    let scopeObj = this;
    this.view.lblSpaceName.text = gblSelectedSpaceObject.lblSpaceName.text;
    this.view.imgUser.src = gblSelectedSpaceObject.imgSettings.src;
    this.view.lblRuleData = gblSelectedSpaceObject.rule;

    let segData = [];
    let memebersList = gblSelectedSpaceObject.membersList.split(",");
    for(let index=0; index<memebersList.length; index++){
      segData.push({
        "imgUser": {"src": "konymp_user_image_1.png"},
        "lblHeader": {"text": memebersList[index]},
        "imgSelect": {"src": "remove.png"}
      });
    }
    this.view.segMembers.removeAll();
    this.view.segMembers.setData(segData);

  },

  onClickSegRow: function(eventObj){
    let selectedIndex = this.view.segMembers.selectedRowIndex;
    let selectedItems = this.view.segMembers.selectedRowItems[0];
    let selectedMember = selectedItems.lblHeader.text;
    gblSelectedSpaceObject.membersList = gblSelectedSpaceObject.membersList
      .split(",")                // convert string → array
      .filter(member => member.trim() !== selectedMember) // remove match
      .join(",");
    deleteMemberFromSpaceFromInvitation(selectedMember, gblSelectedSpaceObject.spaceId, gblSelectedSpaceObject.membersList);

    let segData = [];
    let memebersList = gblSelectedSpaceObject.membersList.split(",");
    for(let index=0; index<memebersList.length; index++){
      segData.push({
        "imgUser": {"src": "konymp_user_image_1.png"},
        "lblHeader": {"text": memebersList[index]},
        "imgSelect": {"src": "closeicon_3.png"}
      });
    }
    this.view.segMembers.removeAll();
    this.view.segMembers.setData(segData);
  },

  inviteMemebers: function(){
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