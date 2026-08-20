define("frmCreateSpaceStep2", function() {
    return function(controller) {
        function addWidgetsfrmCreateSpaceStep2() {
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
            var headerContainer25 = new voltmx.ui.FlexContainer({
                "clipBounds": true,
                "height": "44dp",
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
                "centerX": "53%",
                "centerY": "50%",
                "height": "100%",
                "id": "headerTitleLabel",
                "isVisible": true,
                "right": "72dp",
                "skin": "headerTitleSkinMaster",
                "text": "Invite Members (2/3)",
                "textStyle": {},
                "width": "200dp",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false,
                "wrapping": constants.WIDGET_TEXT_WORD_WRAP
            });
            var headerIconRight = new voltmx.ui.Label({
                "height": "100%",
                "id": "headerIconRight",
                "isVisible": false,
                "right": 11,
                "skin": "headerPlusIconSkin",
                "text": "",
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
            var headerIconLeft = new voltmx.ui.Label({
                "height": "100%",
                "id": "headerIconLeft",
                "isVisible": true,
                "left": "4dp",
                "skin": "headerBackIconSkin",
                "text": "",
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
            var headerButtonLeft = new voltmx.ui.Button({
                "focusSkin": "headerIconCartSkin",
                "height": "100%",
                "id": "headerButtonLeft",
                "isVisible": true,
                "left": "0dp",
                "onClick": controller.AS_Button_ie09ad22d8df4e56908cf94f2def9a97,
                "skin": "headerButtonBackSkin",
                "text": "Back",
                "top": "0dp",
                "width": "76dp",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "displayText": true,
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
            headerContainer25.add(headerTitleLabel, headerIconRight, headerIconLeft, headerButtonLeft, headerButtonRight);
            var lblShareText = new voltmx.ui.Label({
                "centerX": "50%",
                "id": "lblShareText",
                "isVisible": true,
                "left": "14dp",
                "skin": "Copysknlblwhite0b549827bdaba46",
                "text": "Share an Invite Link",
                "textStyle": {},
                "top": "2%",
                "width": "80%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "textCopyable": false,
                "wrapping": constants.WIDGET_TEXT_WORD_WRAP
            });
            var flxShareOptions = new voltmx.ui.FlexContainer({
                "centerX": "50%",
                "clipBounds": true,
                "height": "60dp",
                "id": "flxShareOptions",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "0dp",
                "masterType": constants.MASTER_TYPE_USERWIDGET,
                "isModalContainer": false,
                "skin": "slFbox0b0780ea0f7ad42",
                "top": "2%",
                "width": "80%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxShareOptions.setDefaultUnit(voltmx.flex.DP);
            var ContainerButtonBorderTripleLeft = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "bottom": "0dp",
                "clipBounds": true,
                "id": "ContainerButtonBorderTripleLeft",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "0dp",
                "masterType": constants.MASTER_TYPE_USERWIDGET,
                "isModalContainer": false,
                "skin": "slFbox0b0780ea0f7ad42",
                "top": "0dp",
                "width": "33.33%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            ContainerButtonBorderTripleLeft.setDefaultUnit(voltmx.flex.DP);
            var ButtonBorderTripleLeft = new voltmx.ui.Button({
                "bottom": "5dp",
                "id": "ButtonBorderTripleLeft",
                "isVisible": true,
                "left": "10dp",
                "right": "5dp",
                "skin": "CopyButtonSkinNormal0a7838d0d71a546",
                "text": "WhatsApp",
                "top": "5dp",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "displayText": true,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "showProgressIndicator": true
            });
            ContainerButtonBorderTripleLeft.add(ButtonBorderTripleLeft);
            var ContainerButtonBorderTripleMiddle = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "bottom": "0dp",
                "clipBounds": true,
                "id": "ContainerButtonBorderTripleMiddle",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "33.33%",
                "masterType": constants.MASTER_TYPE_USERWIDGET,
                "isModalContainer": false,
                "skin": "slFbox0b0780ea0f7ad42",
                "top": "0dp",
                "width": "33.33%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            ContainerButtonBorderTripleMiddle.setDefaultUnit(voltmx.flex.DP);
            var ButtonBorderTripleMiddle = new voltmx.ui.Button({
                "bottom": "5dp",
                "centerX": "49.96%",
                "id": "ButtonBorderTripleMiddle",
                "isVisible": true,
                "left": "5dp",
                "right": "5dp",
                "skin": "CopyButtonSkinNormal0a7838d0d71a546",
                "text": "Email",
                "top": "5dp",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "displayText": true,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "showProgressIndicator": true
            });
            ContainerButtonBorderTripleMiddle.add(ButtonBorderTripleMiddle);
            var ContainerButtonBorderTripleRight = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "bottom": "0dp",
                "clipBounds": true,
                "id": "ContainerButtonBorderTripleRight",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "masterType": constants.MASTER_TYPE_USERWIDGET,
                "isModalContainer": false,
                "right": "0dp",
                "skin": "slFbox0b0780ea0f7ad42",
                "top": "0dp",
                "width": "33.33%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            ContainerButtonBorderTripleRight.setDefaultUnit(voltmx.flex.DP);
            var ButtonBorderTripleRight = new voltmx.ui.Button({
                "bottom": "5dp",
                "id": "ButtonBorderTripleRight",
                "isVisible": true,
                "left": "5dp",
                "right": "10dp",
                "skin": "sknACMEFacebookLoginButton",
                "text": "Copy Link",
                "top": "5dp",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "displayText": true,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "showProgressIndicator": true
            });
            ContainerButtonBorderTripleRight.add(ButtonBorderTripleRight);
            flxShareOptions.add(ContainerButtonBorderTripleLeft, ContainerButtonBorderTripleMiddle, ContainerButtonBorderTripleRight);
            var tbxSpaceName = new voltmx.ui.TextBox2({
                "autoCapitalize": constants.TEXTBOX_AUTO_CAPITALIZE_NONE,
                "centerX": "50%",
                "height": "40dp",
                "id": "tbxSpaceName",
                "isVisible": true,
                "keyBoardStyle": constants.TEXTBOX_KEY_BOARD_STYLE_DEFAULT,
                "left": "0dp",
                "placeholder": "Search Contacts",
                "secureTextEntry": false,
                "skin": "sknTxtBxGreyBG",
                "textInputMode": constants.TEXTBOX_INPUT_MODE_ANY,
                "top": "3%",
                "width": "80%",
                "zIndex": 1
            }, {
                "containerHeightMode": constants.TEXTBOX_FONT_METRICS_DRIVEN_HEIGHT,
                "contentAlignment": constants.CONTENT_ALIGN_MIDDLE_LEFT,
                "padding": [3, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "autoCorrect": false,
                "keyboardActionLabel": constants.TEXTBOX_KEYBOARD_LABEL_DONE,
                "placeholderSkin": "defTextBoxPlaceholder",
                "showClearButton": true,
                "showCloseButton": true,
                "showProgressIndicator": true,
                "viewType": constants.TEXTBOX_VIEW_TYPE_DEFAULT
            });
            var flxContacts = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "centerX": "50%",
                "clipBounds": false,
                "height": "50%",
                "id": "flxContacts",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "isModalContainer": false,
                "skin": "slFbox",
                "top": "2%",
                "width": "80%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxContacts.setDefaultUnit(voltmx.flex.DP);
            var segContacts = new voltmx.ui.SegmentedUI2({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "data": [{
                    "imgArrow": "checkbox_inactive_1.png",
                    "imgUser": "konymp_user_image_1.png",
                    "lblHeader": "Wayne Stanley",
                    "lblSubHeader": "+1 - 469-956-7873"
                }, {
                    "imgArrow": "checkbox_inactive_1.png",
                    "imgUser": "konymp_user_image_1.png",
                    "lblHeader": "Wayne Stanley",
                    "lblSubHeader": "+1 - 469-956-7873"
                }, {
                    "imgArrow": "checkbox_inactive_1.png",
                    "imgUser": "konymp_user_image_1.png",
                    "lblHeader": "Wayne Stanley",
                    "lblSubHeader": "+1 - 469-956-7873"
                }, {
                    "imgArrow": "checkbox_inactive_1.png",
                    "imgUser": "konymp_user_image_1.png",
                    "lblHeader": "Wayne Stanley",
                    "lblSubHeader": "+1 - 469-956-7873"
                }, {
                    "imgArrow": "checkbox_inactive_1.png",
                    "imgUser": "konymp_user_image_1.png",
                    "lblHeader": "Wayne Stanley",
                    "lblSubHeader": "+1 - 469-956-7873"
                }, {
                    "imgArrow": "checkbox_inactive_1.png",
                    "imgUser": "konymp_user_image_1.png",
                    "lblHeader": "Wayne Stanley",
                    "lblSubHeader": "+1 - 469-956-7873"
                }, {
                    "imgArrow": "checkbox_inactive_1.png",
                    "imgUser": "konymp_user_image_1.png",
                    "lblHeader": "Wayne Stanley",
                    "lblSubHeader": "+1 - 469-956-7873"
                }, {
                    "imgArrow": "checkbox_inactive_1.png",
                    "imgUser": "konymp_user_image_1.png",
                    "lblHeader": "Wayne Stanley",
                    "lblSubHeader": "+1 - 469-956-7873"
                }, {
                    "imgArrow": "checkbox_inactive_1.png",
                    "imgUser": "konymp_user_image_1.png",
                    "lblHeader": "Wayne Stanley",
                    "lblSubHeader": "+1 - 469-956-7873"
                }, {
                    "imgArrow": "checkbox_inactive_1.png",
                    "imgUser": "konymp_user_image_1.png",
                    "lblHeader": "Wayne Stanley",
                    "lblSubHeader": "+1 - 469-956-7873"
                }],
                "groupCells": false,
                "height": "100%",
                "id": "segContacts",
                "isVisible": true,
                "left": "0dp",
                "needPageIndicator": true,
                "pageOffDotImage": "pageoffdot.png",
                "pageOnDotImage": "pageondot.png",
                "retainSelection": false,
                "rowFocusSkin": "seg2Focus",
                "rowSkin": "Copyseg0b7abe084fd7543",
                "rowTemplate": "flxContactsTemplate",
                "scrollingEvents": {},
                "sectionHeaderSkin": "sliPhoneSegmentHeader",
                "selectionBehavior": constants.SEGUI_DEFAULT_BEHAVIOR,
                "separatorColor": "24252700",
                "separatorRequired": true,
                "separatorThickness": 1,
                "showScrollbars": false,
                "top": "0dp",
                "viewType": constants.SEGUI_VIEW_TYPE_TABLEVIEW,
                "widgetDataMap": {
                    "flxContactsTemplate": "flxContactsTemplate",
                    "flxImage": "flxImage",
                    "imgArrow": "imgArrow",
                    "imgUser": "imgUser",
                    "lblHeader": "lblHeader",
                    "lblSubHeader": "lblSubHeader"
                },
                "width": "100%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "bounces": true,
                "editStyle": constants.SEGUI_EDITING_STYLE_NONE,
                "enableDictionary": false,
                "indicator": constants.SEGUI_ROW_SELECT,
                "progressIndicatorColor": constants.PROGRESS_INDICATOR_COLOR_WHITE,
                "showProgressIndicator": true
            });
            flxContacts.add(segContacts);
            var ButtonRound = new voltmx.ui.Button({
                "bottom": "15dp",
                "centerX": "50%",
                "height": "45dp",
                "id": "ButtonRound",
                "isVisible": true,
                "onClick": controller.AS_Button_c8a16b827e46466b8377c58ae65de3fa,
                "skin": "ButtonSkinNormal",
                "text": "Continue",
                "top": "10%",
                "width": "80%",
                "zIndex": 1
            }, {
                "contentAlignment": constants.CONTENT_ALIGN_CENTER,
                "displayText": true,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {
                "showProgressIndicator": true
            });
            flxMain.add(headerContainer25, lblShareText, flxShareOptions, tbxSpaceName, flxContacts, ButtonRound);
            this.add(flxMain);
        };
        return [{
            "addWidgets": addWidgetsfrmCreateSpaceStep2,
            "enabledForIdleTimeout": false,
            "id": "frmCreateSpaceStep2",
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