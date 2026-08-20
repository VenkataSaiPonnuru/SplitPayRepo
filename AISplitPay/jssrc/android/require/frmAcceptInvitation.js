define("frmAcceptInvitation", function() {
    return function(controller) {
        function addWidgetsfrmAcceptInvitation() {
            this.setDefaultUnit(voltmx.flex.DP);
            var flxMain = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "height": "100%",
                "id": "flxMain",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_VERTICAL,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "slFbox",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxMain.setDefaultUnit(voltmx.flex.DP);
            var lblTitle = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "lblTitle",
                "isVisible": true,
                "skin": "CopysknWelcome",
                "text": "AI SplitPay",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "5%",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 10
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var imgUserImage = new voltmx.ui.Image2({
                "centerX": "50%",
                "height": "100dp",
                "id": "imgUserImage",
                "isVisible": true,
                "skin": "Copykonympbl5",
                "src": "konymp_user_image_1.png",
                "top": "6%",
                "width": "100dp",
                "zIndex": 11
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var lblInvitationTitle = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "lblInvitationTitle",
                "isVisible": true,
                "left": "0",
                "skin": "sknLblLink",
                "text": "Venkat invited you to join",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "1%",
                "width": "90%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var lblSpaceName = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "lblSpaceName",
                "isVisible": true,
                "skin": "CopysknWelcome",
                "text": "Dorian Apartment",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "2%",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 10
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var btnAcceptAndCreate = new voltmx.ui.Button({
                "centerX": "49.60%",
                "height": "50dp",
                "id": "btnAcceptAndCreate",
                "isVisible": true,
                "left": 0,
                "onClick": controller.AS_Button_ef5c05c19b0f4c438c9d7919a31f1449,
                "skin": "ButtonSkinNormal",
                "text": "Accept & Create Account",
                "top": "8.00%",
                "width": "89%",
                "zIndex": 3
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "displayText": true,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var flxAlreadyHaveAccount = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_HEIGHT,
                "centerX": "50%",
                "clipBounds": false,
                "id": "flxAlreadyHaveAccount",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_HORIZONTAL,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "slFbox",
                "top": "5%",
                "width": "50%",
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxAlreadyHaveAccount.setDefaultUnit(voltmx.flex.DP);
            var lblAlreadyHaveAcc = new voltmx.ui.Label({
                "id": "lblAlreadyHaveAcc",
                "isVisible": true,
                "left": "0dp",
                "skin": "sknLblWhiteLink",
                "text": "Already have your account?",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var flxLogin = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_HEIGHT,
                "clipBounds": false,
                "id": "flxLogin",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_HORIZONTAL,
                "left": "5dp",
                "isModalContainer": false,
                "onClick": controller.AS_FlexContainer_a9637b460c6747599941543b3638a91d,
                "skin": "slFbox",
                "top": "0dp",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxLogin.setDefaultUnit(voltmx.flex.DP);
            var Login = new voltmx.ui.Label({
                "id": "Login",
                "isVisible": true,
                "left": "0dp",
                "skin": "sknLblLink",
                "text": "Login",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "0",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            flxLogin.add(Login);
            flxAlreadyHaveAccount.add(lblAlreadyHaveAcc, flxLogin);
            flxMain.add(lblTitle, imgUserImage, lblInvitationTitle, lblSpaceName, btnAcceptAndCreate, flxAlreadyHaveAccount);
            this.add(flxMain);
        };
        return [{
            "addWidgets": addWidgetsfrmAcceptInvitation,
            "enabledForIdleTimeout": false,
            "id": "frmAcceptInvitation",
            "layoutType": voltmx.flex.FREE_FORM,
            "needAppMenu": false,
            "skin": "sknfrmBlackbg",
            "appName": "AISplitPay"
        }, {
            "displayOrientation": constants.FORM_DISPLAY_ORIENTATION_PORTRAIT,
            "layoutType": voltmx.flex.FREE_FORM,
            "paddingInPixel": false
        }, {
            "footerOverlap": false,
            "headerOverlap": false,
            "menuPosition": constants.FORM_MENU_POSITION_AFTER_APPMENU,
            "retainScrollPosition": false,
            "titleBar": true,
            "titleBarSkin": "slTitleBar",
            "windowSoftInputMode": constants.FORM_ADJUST_RESIZE
        }]
    }
});