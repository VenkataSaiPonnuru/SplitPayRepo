define({ 

 //Type your controller code here 

  onNavigate: function(params){
    this.view.btnCreateAccount.onClick = this.createAccount;
  },
  
  createAccount: function(){
    let email = this.view.tbxEmail.text;
    voltmx.print("AISplitPay Log ---------> createAccount() ############# ");
    let splitPayDBObjService = voltmx.sdk.getCurrentInstance().getObjectService("SplitPayStorageObjSvc", {access: "online"});
    let userRecord = {
      "name": this.view.tbxFullName.text,
      "email": email,
      "password": this.view.tbxPassword.text,
      "phone": this.view.tbxMobileNumber.text,
      "provider": null
    };
    let userObject = new voltmx.sdk.dto.DataObject("Members");
    userObject.setRecord(userRecord);
    let options = {
      "dataObject": userObject
    };
    splitPayDBObjService.create(options,
        function(response) {
            voltmx.print("User created successfully: " + JSON.stringify(response));
            //alert("User created successfully");
      		if(glbFromInvitePage === "true" && !glbIsUserAddedSpace) {
              addMemberToSpaceFromInvitation(email);
            }
            else {
              let ntf = new voltmx.mvc.Navigation("frmLinkAccount");
              ntf.navigate();
            }
        },
        function(error) {
      		voltmx.print("User creation failed: " + JSON.stringify(error));
      		if(error.opstatus === 20004)
              alert("This email already exists. Please try with different email.");
      		else
              alert("User creation failed! Please try again later.");
        }
    );
  },
       
  
  
 });