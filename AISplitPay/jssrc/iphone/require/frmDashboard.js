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
            var lblTitle = new voltmx.ui.Label({
                "id": "lblTitle",
                "isVisible": true,
                "left": "25dp",
                "skin": "sknlblwhite",
                "text": "Spaces",
                "textStyle": {},
                "top": "10%",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false,
                "wrapping": constants.WIDGET_TEXT_WORD_WRAP
            });
            var flxSpace1 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "centerX": "50%",
                "clipBounds": false,
                "height": "80dp",
                "id": "flxSpace1",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_HORIZONTAL,
                "left": "0dp",
                "isModalContainer": false,
                "onClick": controller.AS_FlexContainer_fadc16edba4b48c1a6e266bffcf8c2b7,
                "skin": "CopyslFbox0gfddd3a8d70d4f",
                "top": "5%",
                "width": "90%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxSpace1.setDefaultUnit(voltmx.flex.DP);
            var flxName = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "height": "100%",
                "id": "flxName",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_VERTICAL,
                "left": "5%",
                "isModalContainer": false,
                "skin": "slFbox",
                "top": "0dp",
                "width": "70%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxName.setDefaultUnit(voltmx.flex.DP);
            var lblSpaceName = new voltmx.ui.Label({
                "id": "lblSpaceName",
                "isVisible": true,
                "left": "0dp",
                "skin": "Copysknlblwhite0b549827bdaba46",
                "text": "Downtown Apartment",
                "textStyle": {},
                "top": "7dp",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false,
                "wrapping": constants.WIDGET_TEXT_WORD_WRAP
            });
            var lblMembers = new voltmx.ui.Label({
                "id": "lblMembers",
                "isVisible": true,
                "left": "0dp",
                "skin": "CopydefLabel0fb1d2c3b1cc14f",
                "text": "5 members",
                "textStyle": {},
                "top": "7dp",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false,
                "wrapping": constants.WIDGET_TEXT_WORD_WRAP
            });
            flxName.add(lblSpaceName, lblMembers);
            var imgSpaceIcon = new voltmx.ui.Image2({
                "centerY": "50%",
                "height": "70dp",
                "id": "imgSpaceIcon",
                "isVisible": true,
                "skin": "slImage",
                "src": "welcome_icon2.png",
                "top": "0dp",
                "width": "70dp",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            flxSpace1.add(flxName, imgSpaceIcon);
            var CopyflxSpace0g94127aa829042 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "centerX": "50%",
                "clipBounds": false,
                "height": "80dp",
                "id": "CopyflxSpace0g94127aa829042",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_HORIZONTAL,
                "left": "0dp",
                "isModalContainer": false,
                "onClick": controller.AS_FlexContainer_i814f8f6ee22416aa6887880aadf6c57,
                "skin": "CopyslFbox0gfddd3a8d70d4f",
                "top": "3%",
                "width": "90%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxSpace0g94127aa829042.setDefaultUnit(voltmx.flex.DP);
            var CopyflxName0f0e8d09574ed40 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "height": "100%",
                "id": "CopyflxName0f0e8d09574ed40",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_VERTICAL,
                "left": "5%",
                "isModalContainer": false,
                "skin": "slFbox",
                "top": "0dp",
                "width": "70%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxName0f0e8d09574ed40.setDefaultUnit(voltmx.flex.DP);
            var CopylblSpaceName0ab7c1b56efd542 = new voltmx.ui.Label({
                "id": "CopylblSpaceName0ab7c1b56efd542",
                "isVisible": true,
                "left": "0dp",
                "skin": "Copysknlblwhite0b549827bdaba46",
                "text": "Trip to Mexico",
                "textStyle": {},
                "top": "7dp",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false,
                "wrapping": constants.WIDGET_TEXT_WORD_WRAP
            });
            var CopylblMembers0f4027fac242e41 = new voltmx.ui.Label({
                "id": "CopylblMembers0f4027fac242e41",
                "isVisible": true,
                "left": "0dp",
                "skin": "CopydefLabel0fb1d2c3b1cc14f",
                "text": "5 members",
                "textStyle": {},
                "top": "7dp",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false,
                "wrapping": constants.WIDGET_TEXT_WORD_WRAP
            });
            CopyflxName0f0e8d09574ed40.add(CopylblSpaceName0ab7c1b56efd542, CopylblMembers0f4027fac242e41);
            var CopyimgSpaceIcon0a67a9c5a07eb45 = new voltmx.ui.Image2({
                "centerY": "50%",
                "height": "70dp",
                "id": "CopyimgSpaceIcon0a67a9c5a07eb45",
                "isVisible": true,
                "skin": "slImage",
                "src": "welcome_icon3.png",
                "top": "0dp",
                "width": "70dp",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            CopyflxSpace0g94127aa829042.add(CopyflxName0f0e8d09574ed40, CopyimgSpaceIcon0a67a9c5a07eb45);
            var CopyflxSpace0j2d0162ba15c49 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "centerX": "50%",
                "clipBounds": false,
                "height": "80dp",
                "id": "CopyflxSpace0j2d0162ba15c49",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_HORIZONTAL,
                "left": "0dp",
                "isModalContainer": false,
                "onClick": controller.AS_FlexContainer_e1149b3275da4aa38af532e0222f994e,
                "skin": "CopyslFbox0gfddd3a8d70d4f",
                "top": "3%",
                "width": "90%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxSpace0j2d0162ba15c49.setDefaultUnit(voltmx.flex.DP);
            var CopyflxName0c1e0177ff50a43 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "height": "100%",
                "id": "CopyflxName0c1e0177ff50a43",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_VERTICAL,
                "left": "5%",
                "isModalContainer": false,
                "skin": "slFbox",
                "top": "0dp",
                "width": "70%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxName0c1e0177ff50a43.setDefaultUnit(voltmx.flex.DP);
            var CopylblSpaceName0df535b6e3d2841 = new voltmx.ui.Label({
                "id": "CopylblSpaceName0df535b6e3d2841",
                "isVisible": true,
                "left": "0dp",
                "skin": "Copysknlblwhite0b549827bdaba46",
                "text": "Trip to NewYork",
                "textStyle": {},
                "top": "7dp",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false,
                "wrapping": constants.WIDGET_TEXT_WORD_WRAP
            });
            var CopylblMembers0b1e618ae7a0941 = new voltmx.ui.Label({
                "id": "CopylblMembers0b1e618ae7a0941",
                "isVisible": true,
                "left": "0dp",
                "skin": "CopydefLabel0fb1d2c3b1cc14f",
                "text": "5 members",
                "textStyle": {},
                "top": "7dp",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false,
                "wrapping": constants.WIDGET_TEXT_WORD_WRAP
            });
            CopyflxName0c1e0177ff50a43.add(CopylblSpaceName0df535b6e3d2841, CopylblMembers0b1e618ae7a0941);
            var CopyimgSpaceIcon0b6eb507d4d0047 = new voltmx.ui.Image2({
                "centerY": "50%",
                "height": "70dp",
                "id": "CopyimgSpaceIcon0b6eb507d4d0047",
                "isVisible": true,
                "skin": "slImage",
                "src": "welcome_icon4.png",
                "top": "0dp",
                "width": "70dp",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            CopyflxSpace0j2d0162ba15c49.add(CopyflxName0c1e0177ff50a43, CopyimgSpaceIcon0b6eb507d4d0047);
            flxMain.add(lblTitle, flxSpace1, CopyflxSpace0g94127aa829042, CopyflxSpace0j2d0162ba15c49);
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
                "focusSkin": "ButtonRoundFloatShadowSkinFocus",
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
            }, {
                "showProgressIndicator": true
            });
            RoundFloatingButton.add(ButtonRoundFloat);
            var headerContainer03 = new voltmx.ui.FlexContainer({
                "clipBounds": true,
                "height": "44dp",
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
                "centerX": "60%",
                "height": "100%",
                "id": "headerTitleLabel",
                "isVisible": true,
                "skin": "headerTitleSkinMaster",
                "text": "AI SpiltPay",
                "textStyle": {},
                "top": "0dp",
                "width": "150dp",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false,
                "wrapping": constants.WIDGET_TEXT_WORD_WRAP
            });
            var headerTitleLogo = new voltmx.ui.Image2({
                "centerX": "50%",
                "centerY": "50%",
                "height": "29dp",
                "id": "headerTitleLogo",
                "isVisible": false,
                "left": "218dp",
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
                "textStyle": {},
                "top": "0dp",
                "width": voltmx.flex.USE_PREFERRED_SIZE,
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false,
                "wrapping": constants.WIDGET_TEXT_WORD_WRAP
            });
            var hamburgerIconContainer = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "centerY": "50%",
                "clipBounds": true,
                "height": "18dp",
                "id": "hamburgerIconContainer",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "11dp",
                "masterType": constants.MASTER_TYPE_USERWIDGET,
                "isModalContainer": false,
                "skin": "CopyslFbox0f54e6831b2364d",
                "top": "0dp",
                "width": "20dp",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            hamburgerIconContainer.setDefaultUnit(voltmx.flex.DP);
            var FlexContainer0f97e6e10d5ff40 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": true,
                "id": "FlexContainer0f97e6e10d5ff40",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "CopyslFbox0h819ee2043fa41",
                "top": "0dp",
                "width": "20dp",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            FlexContainer0f97e6e10d5ff40.setDefaultUnit(voltmx.flex.DP);
            FlexContainer0f97e6e10d5ff40.add();
            var aspdkaspdokaspdokaspdoakd = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "centerY": "50%",
                "clipBounds": true,
                "height": "2dp",
                "id": "aspdkaspdokaspdokaspdoakd",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "CopyslFbox0h819ee2043fa41",
                "top": "21dp",
                "width": "20dp",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            aspdkaspdokaspdokaspdoakd.setDefaultUnit(voltmx.flex.DP);
            aspdkaspdokaspdokaspdoakd.add();
            var CopyFlexContainer0c1413b4b970f4a = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "bottom": "0dp",
                "clipBounds": true,
                "height": "2dp",
                "id": "CopyFlexContainer0c1413b4b970f4a",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "CopyslFbox0h819ee2043fa41",
                "width": "20dp",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyFlexContainer0c1413b4b970f4a.setDefaultUnit(voltmx.flex.DP);
            CopyFlexContainer0c1413b4b970f4a.add();
            hamburgerIconContainer.add(FlexContainer0f97e6e10d5ff40, aspdkaspdokaspdokaspdoakd, CopyFlexContainer0c1413b4b970f4a);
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
                "paddingInPixel": true
            }, {
                "showProgressIndicator": true
            });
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
                "paddingInPixel": true
            }, {
                "showProgressIndicator": true
            });
            headerContainer03.add(headerTitleLabel, headerTitleLogo, headerIconRight, hamburgerIconContainer, headerButtonLeft, headerButtonRight);
            this.add(flxMain, RoundFloatingButton, headerContainer03);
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
            "configureExtendBottom": false,
            "configureExtendTop": false,
            "configureStatusBarStyle": false,
            "footerOverlap": false,
            "formTransparencyDuringPostShow": "100",
            "headerOverlap": false,
            "inputAccessoryViewType": constants.FORM_INPUTACCESSORYVIEW_CANCEL,
            "needsIndicatorDuringPostShow": false,
            "retainScrollPosition": false,
            "titleBar": false,
            "titleBarSkin": "slTitleBar"
        }]
    }
});