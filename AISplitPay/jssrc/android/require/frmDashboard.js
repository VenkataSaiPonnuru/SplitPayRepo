define("frmDashboard", function() {
    return function(controller) {
        function addWidgetsfrmDashboard() {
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
            var headerContainer03 = new voltmx.ui.FlexContainer({
                "clipBounds": true,
                "height": "56dp",
                "id": "headerContainer03",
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
            headerContainer03.setDefaultUnit(voltmx.flex.DP);
            var headerTitleLabel = new voltmx.ui.Label({
                "centerX": "59%",
                "height": "100%",
                "id": "headerTitleLabel",
                "isVisible": true,
                "skin": "headerTitleSkinMaster",
                "text": "AI SpiltPay",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "0dp",
                "width": "150dp",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var headerTitleLogo = new voltmx.ui.Image2({
                "centerY": "50%",
                "height": "29dp",
                "id": "headerTitleLogo",
                "isVisible": false,
                "left": "75dp",
                "skin": "slImage0g327149b9b2c49",
                "src": "voltmx_logowhitehoriz.png",
                "top": "0dp",
                "width": "300dp",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var headerIconRight = new voltmx.ui.Label({
                "centerY": "49%",
                "id": "headerIconRight",
                "isVisible": false,
                "right": 12,
                "skin": "headerCartIconSkin",
                "text": "",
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
                "skin": "headerButtonClearSkin",
                "top": "0dp",
                "width": "41dp",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "displayText": false,
                "padding": [27, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var headerButtonRight = new voltmx.ui.Button({
                "focusSkin": "headerIconCartSkin",
                "height": "100%",
                "id": "headerButtonRight",
                "isVisible": false,
                "right": "0dp",
                "skin": "headerButtonClearSkin",
                "text": "Settings",
                "top": "0dp",
                "width": "40dp",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "displayText": false,
                "padding": [15, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var hamBurgerIcon = new voltmx.ui.Label({
                "centerY": "50%",
                "id": "hamBurgerIcon",
                "isVisible": true,
                "left": "10dp",
                "skin": "slFontAwesomeIcon0acb163fa21e541",
                "text": "",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "10dp",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            headerContainer03.add(headerTitleLabel, headerTitleLogo, headerIconRight, headerButtonLeft, headerButtonRight, hamBurgerIcon);
            var lblWelcomeMessage = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "lblWelcomeMessage",
                "isVisible": true,
                "skin": "Copysknlblwhite0b549827bdaba46",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "3%",
                "width": "89%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var lblTitle = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "lblTitle",
                "isVisible": true,
                "skin": "Copysknlblwhite0b549827bdaba46",
                "text": "Spaces",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "3%",
                "width": "89%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            var segSpaces = new voltmx.ui.SegmentedUI2({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "centerX": "50%",
                "data": [{
                    "imgSettings": "",
                    "lblMembers": "",
                    "lblSpaceName": "",
                    "spaceId": ""
                }],
                "groupCells": false,
                "height": "70%",
                "id": "segSpaces",
                "isVisible": false,
                "needPageIndicator": true,
                "pageOffDotImage": "pageoffdot.png",
                "pageOnDotImage": "pageondot.png",
                "retainSelection": false,
                "rowSkin": "segTransSkin",
                "rowTemplate": "flxSpace",
                "scrollingEvents": {},
                "sectionHeaderSkin": "sliPhoneSegmentHeader",
                "selectionBehavior": constants.SEGUI_DEFAULT_BEHAVIOR,
                "separatorColor": "aaaaaa64",
                "separatorRequired": true,
                "separatorThickness": 10,
                "showScrollbars": false,
                "top": "2%",
                "viewType": constants.SEGUI_VIEW_TYPE_TABLEVIEW,
                "widgetDataMap": {
                    "flxName": "flxName",
                    "flxSettings": "flxSettings",
                    "flxSpace": "flxSpace",
                    "imgSettings": "imgSettings",
                    "lblMembers": "lblMembers",
                    "lblSpaceName": "lblSpaceName"
                },
                "width": "89%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var flxNoSpaces = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "centerX": "50%",
                "clipBounds": false,
                "height": "60%",
                "id": "flxNoSpaces",
                "isVisible": false,
                "layoutType": voltmx.flex.FLOW_VERTICAL,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "slFbox",
                "top": "5%",
                "width": "89%",
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxNoSpaces.setDefaultUnit(voltmx.flex.DP);
            var imgUserImage = new voltmx.ui.Image2({
                "centerX": "50%",
                "height": "100dp",
                "id": "imgUserImage",
                "isVisible": true,
                "skin": "Copykonympbl5",
                "src": "emptyspace.png",
                "top": "5%",
                "width": "200dp",
                "zIndex": 11
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var lblLinkAccountTitle = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "lblLinkAccountTitle",
                "isVisible": true,
                "skin": "CopysknWelcome",
                "text": "No Spaces Yet",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "10%",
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
                "text": "Tap the + icon to create your first Space and start sharing",
                "textStyle": {
                    "letterSpacing": 0,
                    "strikeThrough": false
                },
                "top": "4%",
                "width": "60%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false
            });
            flxNoSpaces.add(imgUserImage, lblLinkAccountTitle, lblAlreadyHaveAcc);
            flxMain.add(headerContainer03, lblWelcomeMessage, lblTitle, segSpaces, flxNoSpaces);
            var RoundFloatingButton = new voltmx.ui.FlexContainer({
                "clipBounds": true,
                "height": "65dp",
                "id": "RoundFloatingButton",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "75%",
                "masterType": constants.MASTER_TYPE_USERWIDGET,
                "isModalContainer": false,
                "skin": "CopyslFbox0a543e017bf0943",
                "top": "85%",
                "width": "65dp",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            RoundFloatingButton.setDefaultUnit(voltmx.flex.DP);
            var ButtonRoundFloat = new voltmx.ui.Button({
                "centerX": "50%",
                "centerY": "50%",
                "height": "60dp",
                "id": "ButtonRoundFloat",
                "isVisible": true,
                "onClick": controller.AS_Button_f79300b45a384f3a8d70a40073594888,
                "skin": "ButtonRoundFloatSkinNormal1",
                "text": "+",
                "width": "60dp",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "displayText": true,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            RoundFloatingButton.add(ButtonRoundFloat);
            var flxChatBot = new voltmx.ui.FlexContainer({
                "clipBounds": true,
                "height": "65dp",
                "id": "flxChatBot",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "50%",
                "masterType": constants.MASTER_TYPE_USERWIDGET,
                "isModalContainer": false,
                "skin": "CopyslFbox0a543e017bf0943",
                "top": "85%",
                "width": "65dp",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxChatBot.setDefaultUnit(voltmx.flex.DP);
            var CopyButtonRoundFloat0cd19ba4036ea4b = new voltmx.ui.Button({
                "centerX": "50%",
                "centerY": "50%",
                "height": "80dp",
                "id": "CopyButtonRoundFloat0cd19ba4036ea4b",
                "isVisible": true,
                "onClick": controller.AS_Button_b0628eac562c447b97bca1d8a858ceb9,
                "skin": "sknBtnBgImage",
                "width": "80dp",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "displayText": true,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            flxChatBot.add(CopyButtonRoundFloat0cd19ba4036ea4b);
            this.add(flxMain, RoundFloatingButton, flxChatBot);
        };
        return [{
            "addWidgets": addWidgetsfrmDashboard,
            "enabledForIdleTimeout": false,
            "id": "frmDashboard",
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