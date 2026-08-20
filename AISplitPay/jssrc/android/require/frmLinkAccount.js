define("frmLinkAccount", function() {
    return function(controller) {
        function addWidgetsfrmLinkAccount() {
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
            var flxHeader = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_HEIGHT,
                "centerX": "50%",
                "clipBounds": false,
                "id": "flxHeader",
                "isVisible": false,
                "layoutType": voltmx.flex.FLOW_HORIZONTAL,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "slFbox",
                "top": "5%",
                "width": "100%",
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxHeader.setDefaultUnit(voltmx.flex.DP);
            var lblTitle = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "lblTitle",
                "isVisible": true,
                "left": "0",
                "skin": "CopysknWelcome",
                "text": "AI SplitPay",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 10
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var RemoveItem = new voltmx.ui.Label({
                "id": "RemoveItem",
                "isVisible": false,
                "left": "0dp",
                "skin": "slFontAwesomeIcon0i27696d50e7d4d",
                "text": "",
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
            flxHeader.add(lblTitle, RemoveItem);
            var headerContainer25 = new voltmx.ui.FlexContainer({
                "clipBounds": true,
                "height": "56dp",
                "id": "headerContainer25",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "0dp",
                "masterType": constants.MASTER_TYPE_USERWIDGET,
                "isModalContainer": false,
                "skin": "headerContainerSknMaster",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            headerContainer25.setDefaultUnit(voltmx.flex.DP);
            var headerTitleLabel = new voltmx.ui.Label({
                "centerX": "50%",
                "centerY": "49.80%",
                "height": "100%",
                "id": "headerTitleLabel",
                "isVisible": true,
                "skin": "headerTitleSkinMaster",
                "text": "Sign Up (2/2)",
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
            var headerIconLeft = new voltmx.ui.Label({
                "height": "100%",
                "id": "headerIconLeft",
                "isVisible": true,
                "left": "4dp",
                "skin": "headerBackIconSkin",
                "text": "",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "0dp",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var headerButtonLeft = new voltmx.ui.Button({
                "focusSkin": "headerIconCartSkin",
                "height": "100%",
                "id": "headerButtonLeft",
                "isVisible": true,
                "left": "0dp",
                "onClick": controller.AS_Button_ce45b4b53bd549a985f7a9ea47c5f665,
                "skin": "headerButtonBackSkin",
                "text": "Back",
                "top": "0dp",
                "width": "76dp",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "displayText": false,
                "padding": [27, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            headerContainer25.add(headerTitleLabel, headerIconLeft, headerButtonLeft);
            var lblLinkAccountTitle = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "lblLinkAccountTitle",
                "isVisible": true,
                "skin": "CopysknWelcome",
                "text": "Link Your Bank Account",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "6%",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 10
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var lblAlreadyHaveAcc = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "lblAlreadyHaveAcc",
                "isVisible": true,
                "skin": "sknLblWhiteLink",
                "text": "Al SplitPay uses Plaid to securely connect to your bank. This allows us to automatically settle your of expenses. We never store your bank cradentials.",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "4%",
                "width": "75%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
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
                "src": "plaidplay.png",
                "top": "5%",
                "width": "200dp",
                "zIndex": 11
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var btnLinkWithPlaid = new voltmx.ui.Button({
                "centerX": "50%",
                "focusSkin": "CopyCopykonympsknprimaryActionFocus",
                "height": "50dp",
                "id": "btnLinkWithPlaid",
                "isVisible": true,
                "left": 0,
                "onClick": controller.AS_Button_f18ab3b7a7af4f529331a62cb5caae3d,
                "skin": "ButtonSkinNormal",
                "text": "Securely Link Account",
                "top": "8.00%",
                "width": "89%",
                "zIndex": 3
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "displayText": true,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            flxMain.add(flxHeader, headerContainer25, lblLinkAccountTitle, lblAlreadyHaveAcc, imgUserImage, btnLinkWithPlaid);
            this.add(flxMain);
        };
        return [{
            "addWidgets": addWidgetsfrmLinkAccount,
            "enabledForIdleTimeout": false,
            "id": "frmLinkAccount",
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