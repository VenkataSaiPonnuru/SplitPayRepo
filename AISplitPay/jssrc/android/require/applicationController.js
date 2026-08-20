define({
    /*
        This is an auto generated file and any modifications to it may result in corruption of the action sequence.
    */
    AS_AppEvents_f2e2c7ff2ce84f6b974110b7e2c47615: function AS_AppEvents_f2e2c7ff2ce84f6b974110b7e2c47615(eventobject) {
        var self = this;
        return appserviceHandler.call(this, eventobject);
    },
    appInit: function(params) {
        skinsInit();
        voltmx.mvc.registry.add("flxSampleRowTemplate", {
            "viewName": "flxSampleRowTemplate",
            "controllerName": "flxSampleRowTemplateController"
        });
        voltmx.mvc.registry.add("flxSectionHeaderTemplate", {
            "viewName": "flxSectionHeaderTemplate",
            "controllerName": "flxSectionHeaderTemplateController"
        });
        voltmx.mvc.registry.add("flxContactsTemplate", {
            "viewName": "flxContactsTemplate",
            "controllerName": "flxContactsTemplateController"
        });
        voltmx.mvc.registry.add("flxMembers", {
            "viewName": "flxMembers",
            "controllerName": "flxMembersController"
        });
        voltmx.mvc.registry.add("flxSpace", {
            "viewName": "flxSpace",
            "controllerName": "flxSpaceController"
        });
        voltmx.mvc.registry.add("flxTransactionDetails", {
            "viewName": "flxTransactionDetails",
            "controllerName": "flxTransactionDetailsController"
        });
        voltmx.mvc.registry.add("CopyflxContactsTemplate0ad3660095ad448", {
            "viewName": "CopyflxContactsTemplate0ad3660095ad448",
            "controllerName": "CopyflxContactsTemplate0ad3660095ad448Controller"
        });
        voltmx.mvc.registry.add("flxMain", {
            "viewName": "flxMain",
            "controllerName": "flxMainController"
        });
        voltmx.mvc.registry.add("frmAcceptInvitation", {
            "viewName": "frmAcceptInvitation",
            "controllerName": "frmAcceptInvitationController"
        });
        voltmx.mvc.registry.add("frmAddToWallet", {
            "viewName": "frmAddToWallet",
            "controllerName": "frmAddToWalletController"
        });
        voltmx.mvc.registry.add("frmCardManagement", {
            "viewName": "frmCardManagement",
            "controllerName": "frmCardManagementController"
        });
        voltmx.mvc.registry.add("frmCreateSpaceStep1", {
            "viewName": "frmCreateSpaceStep1",
            "controllerName": "frmCreateSpaceStep1Controller"
        });
        voltmx.mvc.registry.add("frmCreateSpaceStep2", {
            "viewName": "frmCreateSpaceStep2",
            "controllerName": "frmCreateSpaceStep2Controller"
        });
        voltmx.mvc.registry.add("frmCreateSpaceStep3", {
            "viewName": "frmCreateSpaceStep3",
            "controllerName": "frmCreateSpaceStep3Controller"
        });
        voltmx.mvc.registry.add("frmDashboard", {
            "viewName": "frmDashboard",
            "controllerName": "frmDashboardController"
        });
        voltmx.mvc.registry.add("frmLinkAccount", {
            "viewName": "frmLinkAccount",
            "controllerName": "frmLinkAccountController"
        });
        voltmx.mvc.registry.add("frmLogin", {
            "viewName": "frmLogin",
            "controllerName": "frmLoginController"
        });
        voltmx.mvc.registry.add("frmPlaid", {
            "viewName": "frmPlaid",
            "controllerName": "frmPlaidController"
        });
        voltmx.mvc.registry.add("frmSignUp", {
            "viewName": "frmSignUp",
            "controllerName": "frmSignUpController"
        });
        voltmx.mvc.registry.add("frmSpaceDetails", {
            "viewName": "frmSpaceDetails",
            "controllerName": "frmSpaceDetailsController"
        });
        voltmx.mvc.registry.add("frmSpaceManagement", {
            "viewName": "frmSpaceManagement",
            "controllerName": "frmSpaceManagementController"
        });
        voltmx.mvc.registry.add("frmSuccess", {
            "viewName": "frmSuccess",
            "controllerName": "frmSuccessController"
        });
        voltmx.mvc.registry.add("frmTransactionDetails", {
            "viewName": "frmTransactionDetails",
            "controllerName": "frmTransactionDetailsController"
        });
        voltmx.mvc.registry.add("frmWelcome", {
            "viewName": "frmWelcome",
            "controllerName": "frmWelcomeController"
        });
        setAppBehaviors();
    },
    postAppInitCallBack: function(eventObj) {},
    appmenuseq: function() {
        new voltmx.mvc.Navigation("frmWelcome").navigate();
    }
});