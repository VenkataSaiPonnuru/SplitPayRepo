define("frmCreateSpaceStep1", function() {
    return function(controller) {
        function addWidgetsfrmCreateSpaceStep1() {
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
                "centerX": "55%",
                "centerY": "50%",
                "height": "100%",
                "id": "headerTitleLabel",
                "isVisible": true,
                "right": "72dp",
                "skin": "headerTitleSkinMaster",
                "text": "Create Space (1/3)",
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
                "onClick": controller.AS_Button_dffb25f56f89411e8422a7e9ba39f476,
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
            var tbxSpaceName = new voltmx.ui.TextBox2({
                "autoCapitalize": constants.TEXTBOX_AUTO_CAPITALIZE_NONE,
                "centerX": "50%",
                "height": "40dp",
                "id": "tbxSpaceName",
                "isVisible": true,
                "keyBoardStyle": constants.TEXTBOX_KEY_BOARD_STYLE_DEFAULT,
                "left": "0dp",
                "placeholder": "Enter Space Name",
                "secureTextEntry": false,
                "skin": "sknTxtBxGreyBG",
                "textInputMode": constants.TEXTBOX_INPUT_MODE_ANY,
                "top": "5%",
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
            var flxIcons = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "centerX": "50%",
                "clipBounds": false,
                "height": "260dp",
                "id": "flxIcons",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_VERTICAL,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "CopyslFbox0a0d05f89881f4c",
                "top": "5%",
                "width": "80%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxIcons.setDefaultUnit(voltmx.flex.DP);
            var flxRow1 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "height": "60dp",
                "id": "flxRow1",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_HORIZONTAL,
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
            flxRow1.setDefaultUnit(voltmx.flex.DP);
            var flxIcon1 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "focusSkin": "sknFlxIconFocus",
                "height": "60dp",
                "id": "flxIcon1",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "1%",
                "isModalContainer": false,
                "skin": "sknflxIconBg",
                "top": "0dp",
                "width": "23%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            flxIcon1.setDefaultUnit(voltmx.flex.DP);
            var img1 = new voltmx.ui.Image2({
                "centerX": "50%",
                "centerY": "50%",
                "height": "60dp",
                "id": "img1",
                "isVisible": false,
                "left": "0dp",
                "skin": "slImage",
                "src": "imagedrag.png",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var AddToCart = new voltmx.ui.Label({
                "centerX": "50%",
                "height": "60dp",
                "id": "AddToCart",
                "isVisible": true,
                "skin": "slFontAwesomeIcon",
                "text": "",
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
            flxIcon1.add(img1, AddToCart);
            var CopyflxIcon0cc40534b561947 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "focusSkin": "sknFlxIconFocus",
                "height": "60dp",
                "id": "CopyflxIcon0cc40534b561947",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "1%",
                "isModalContainer": false,
                "skin": "sknflxIconBg",
                "top": "0dp",
                "width": "23%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxIcon0cc40534b561947.setDefaultUnit(voltmx.flex.DP);
            var Copyimg0cefdcb66a1c141 = new voltmx.ui.Image2({
                "centerX": "50%",
                "centerY": "50%",
                "height": "60dp",
                "id": "Copyimg0cefdcb66a1c141",
                "isVisible": false,
                "left": "0dp",
                "skin": "slImage",
                "src": "imagedrag.png",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var Paw = new voltmx.ui.Label({
                "centerX": "50%",
                "height": "60dp",
                "id": "Paw",
                "isVisible": true,
                "skin": "slFontAwesomeIcon",
                "text": "",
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
            CopyflxIcon0cc40534b561947.add(Copyimg0cefdcb66a1c141, Paw);
            var CopyflxIcon0j7cb5283505d48 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "focusSkin": "sknFlxIconFocus",
                "height": "60dp",
                "id": "CopyflxIcon0j7cb5283505d48",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "1%",
                "isModalContainer": false,
                "skin": "sknflxIconBg",
                "top": "0dp",
                "width": "23%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxIcon0j7cb5283505d48.setDefaultUnit(voltmx.flex.DP);
            var Copyimg0aee1687d682a47 = new voltmx.ui.Image2({
                "centerX": "50%",
                "centerY": "50%",
                "height": "60dp",
                "id": "Copyimg0aee1687d682a47",
                "isVisible": false,
                "left": "0dp",
                "skin": "slImage",
                "src": "imagedrag.png",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var Medkit = new voltmx.ui.Label({
                "centerX": "50%",
                "height": "60dp",
                "id": "Medkit",
                "isVisible": true,
                "skin": "slFontAwesomeIcon",
                "text": "",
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
            CopyflxIcon0j7cb5283505d48.add(Copyimg0aee1687d682a47, Medkit);
            var CopyflxIcon0bc633c1e1a1044 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "focusSkin": "sknFlxIconFocus",
                "height": "60dp",
                "id": "CopyflxIcon0bc633c1e1a1044",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "1%",
                "isModalContainer": false,
                "skin": "sknflxIconBg",
                "top": "0dp",
                "width": "23%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxIcon0bc633c1e1a1044.setDefaultUnit(voltmx.flex.DP);
            var Copyimg0i2309ae1911d4d = new voltmx.ui.Image2({
                "centerX": "50%",
                "centerY": "50%",
                "height": "60dp",
                "id": "Copyimg0i2309ae1911d4d",
                "isVisible": false,
                "left": "0dp",
                "skin": "slImage",
                "src": "imagedrag.png",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var Diamond = new voltmx.ui.Label({
                "centerX": "50%",
                "height": "60dp",
                "id": "Diamond",
                "isVisible": true,
                "skin": "slFontAwesomeIcon",
                "text": "",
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
            CopyflxIcon0bc633c1e1a1044.add(Copyimg0i2309ae1911d4d, Diamond);
            flxRow1.add(flxIcon1, CopyflxIcon0cc40534b561947, CopyflxIcon0j7cb5283505d48, CopyflxIcon0bc633c1e1a1044);
            var CopyflxRow0i963df4ed94c44 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "height": "60dp",
                "id": "CopyflxRow0i963df4ed94c44",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_HORIZONTAL,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "slFbox",
                "top": "1%",
                "width": "100%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxRow0i963df4ed94c44.setDefaultUnit(voltmx.flex.DP);
            var CopyflxIcon0be9b1214725043 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "focusSkin": "sknFlxIconFocus",
                "height": "60dp",
                "id": "CopyflxIcon0be9b1214725043",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "1%",
                "isModalContainer": false,
                "skin": "sknflxIconBg",
                "top": "0dp",
                "width": "23%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxIcon0be9b1214725043.setDefaultUnit(voltmx.flex.DP);
            var Copyimg0i3cec04e017941 = new voltmx.ui.Image2({
                "centerX": "50%",
                "centerY": "50%",
                "height": "60dp",
                "id": "Copyimg0i3cec04e017941",
                "isVisible": false,
                "left": "0dp",
                "skin": "slImage",
                "src": "imagedrag.png",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var CopyAddToCart0d0a48ce0055b4c = new voltmx.ui.Label({
                "centerX": "50%",
                "height": "60dp",
                "id": "CopyAddToCart0d0a48ce0055b4c",
                "isVisible": true,
                "skin": "slFontAwesomeIcon",
                "text": "",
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
            CopyflxIcon0be9b1214725043.add(Copyimg0i3cec04e017941, CopyAddToCart0d0a48ce0055b4c);
            var CopyflxIcon0a439e9b3179549 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "focusSkin": "sknFlxIconFocus",
                "height": "60dp",
                "id": "CopyflxIcon0a439e9b3179549",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "1%",
                "isModalContainer": false,
                "skin": "sknflxIconBg",
                "top": "0dp",
                "width": "23%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxIcon0a439e9b3179549.setDefaultUnit(voltmx.flex.DP);
            var Copyimg0j318651006b14a = new voltmx.ui.Image2({
                "centerX": "50%",
                "centerY": "50%",
                "height": "60dp",
                "id": "Copyimg0j318651006b14a",
                "isVisible": false,
                "left": "0dp",
                "skin": "slImage",
                "src": "imagedrag.png",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var CopyPaw0cdcc8c4bfafe43 = new voltmx.ui.Label({
                "centerX": "50%",
                "height": "60dp",
                "id": "CopyPaw0cdcc8c4bfafe43",
                "isVisible": true,
                "skin": "slFontAwesomeIcon",
                "text": "",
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
            CopyflxIcon0a439e9b3179549.add(Copyimg0j318651006b14a, CopyPaw0cdcc8c4bfafe43);
            var CopyflxIcon0a18930c5ffd442 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "focusSkin": "sknFlxIconFocus",
                "height": "60dp",
                "id": "CopyflxIcon0a18930c5ffd442",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "1%",
                "isModalContainer": false,
                "skin": "sknflxIconBg",
                "top": "0dp",
                "width": "23%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxIcon0a18930c5ffd442.setDefaultUnit(voltmx.flex.DP);
            var Copyimg0b406d9862c9644 = new voltmx.ui.Image2({
                "centerX": "50%",
                "centerY": "50%",
                "height": "60dp",
                "id": "Copyimg0b406d9862c9644",
                "isVisible": false,
                "left": "0dp",
                "skin": "slImage",
                "src": "imagedrag.png",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var CopyMedkit0d98fec228c4846 = new voltmx.ui.Label({
                "centerX": "50%",
                "height": "60dp",
                "id": "CopyMedkit0d98fec228c4846",
                "isVisible": true,
                "skin": "slFontAwesomeIcon",
                "text": "",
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
            CopyflxIcon0a18930c5ffd442.add(Copyimg0b406d9862c9644, CopyMedkit0d98fec228c4846);
            var CopyflxIcon0g01ed6b298cc4e = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "focusSkin": "sknFlxIconFocus",
                "height": "60dp",
                "id": "CopyflxIcon0g01ed6b298cc4e",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "1%",
                "isModalContainer": false,
                "skin": "sknflxIconBg",
                "top": "0dp",
                "width": "23%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxIcon0g01ed6b298cc4e.setDefaultUnit(voltmx.flex.DP);
            var Copyimg0h40c4cc0de504a = new voltmx.ui.Image2({
                "centerX": "50%",
                "centerY": "50%",
                "height": "60dp",
                "id": "Copyimg0h40c4cc0de504a",
                "isVisible": false,
                "left": "0dp",
                "skin": "slImage",
                "src": "imagedrag.png",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var CopyDiamond0cc41dc1b29c64d = new voltmx.ui.Label({
                "centerX": "50%",
                "height": "60dp",
                "id": "CopyDiamond0cc41dc1b29c64d",
                "isVisible": true,
                "skin": "slFontAwesomeIcon",
                "text": "",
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
            CopyflxIcon0g01ed6b298cc4e.add(Copyimg0h40c4cc0de504a, CopyDiamond0cc41dc1b29c64d);
            CopyflxRow0i963df4ed94c44.add(CopyflxIcon0be9b1214725043, CopyflxIcon0a439e9b3179549, CopyflxIcon0a18930c5ffd442, CopyflxIcon0g01ed6b298cc4e);
            var CopyflxRow0g2fef3aeceb048 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "height": "60dp",
                "id": "CopyflxRow0g2fef3aeceb048",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_HORIZONTAL,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "slFbox",
                "top": "1%",
                "width": "100%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxRow0g2fef3aeceb048.setDefaultUnit(voltmx.flex.DP);
            var CopyflxIcon0d9d8aa01744941 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "focusSkin": "sknFlxIconFocus",
                "height": "60dp",
                "id": "CopyflxIcon0d9d8aa01744941",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "1%",
                "isModalContainer": false,
                "skin": "sknflxIconBg",
                "top": "0dp",
                "width": "23%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxIcon0d9d8aa01744941.setDefaultUnit(voltmx.flex.DP);
            var Copyimg0a31885c78ba947 = new voltmx.ui.Image2({
                "centerX": "50%",
                "centerY": "50%",
                "height": "60dp",
                "id": "Copyimg0a31885c78ba947",
                "isVisible": false,
                "left": "0dp",
                "skin": "slImage",
                "src": "imagedrag.png",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var CopyAddToCart0ae8e704e53ef4b = new voltmx.ui.Label({
                "centerX": "50%",
                "height": "60dp",
                "id": "CopyAddToCart0ae8e704e53ef4b",
                "isVisible": true,
                "skin": "slFontAwesomeIcon",
                "text": "",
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
            CopyflxIcon0d9d8aa01744941.add(Copyimg0a31885c78ba947, CopyAddToCart0ae8e704e53ef4b);
            var CopyflxIcon0j1a1ed3f75594d = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "focusSkin": "sknFlxIconFocus",
                "height": "60dp",
                "id": "CopyflxIcon0j1a1ed3f75594d",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "1%",
                "isModalContainer": false,
                "skin": "sknflxIconBg",
                "top": "0dp",
                "width": "23%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxIcon0j1a1ed3f75594d.setDefaultUnit(voltmx.flex.DP);
            var Copyimg0e770baf619694a = new voltmx.ui.Image2({
                "centerX": "50%",
                "centerY": "50%",
                "height": "60dp",
                "id": "Copyimg0e770baf619694a",
                "isVisible": false,
                "left": "0dp",
                "skin": "slImage",
                "src": "imagedrag.png",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var CopyPaw0c31e95ef3a1e4d = new voltmx.ui.Label({
                "centerX": "50%",
                "height": "60dp",
                "id": "CopyPaw0c31e95ef3a1e4d",
                "isVisible": true,
                "skin": "slFontAwesomeIcon",
                "text": "",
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
            CopyflxIcon0j1a1ed3f75594d.add(Copyimg0e770baf619694a, CopyPaw0c31e95ef3a1e4d);
            var CopyflxIcon0gd6cbc4e798d42 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "focusSkin": "sknFlxIconFocus",
                "height": "60dp",
                "id": "CopyflxIcon0gd6cbc4e798d42",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "1%",
                "isModalContainer": false,
                "skin": "sknflxIconBg",
                "top": "0dp",
                "width": "23%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxIcon0gd6cbc4e798d42.setDefaultUnit(voltmx.flex.DP);
            var Copyimg0b776bbffda5e4b = new voltmx.ui.Image2({
                "centerX": "50%",
                "centerY": "50%",
                "height": "60dp",
                "id": "Copyimg0b776bbffda5e4b",
                "isVisible": false,
                "left": "0dp",
                "skin": "slImage",
                "src": "imagedrag.png",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var CopyMedkit0d5bd062a57244f = new voltmx.ui.Label({
                "centerX": "50%",
                "height": "60dp",
                "id": "CopyMedkit0d5bd062a57244f",
                "isVisible": true,
                "skin": "slFontAwesomeIcon",
                "text": "",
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
            CopyflxIcon0gd6cbc4e798d42.add(Copyimg0b776bbffda5e4b, CopyMedkit0d5bd062a57244f);
            var CopyflxIcon0c12e8e324d4542 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "focusSkin": "sknFlxIconFocus",
                "height": "60dp",
                "id": "CopyflxIcon0c12e8e324d4542",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "1%",
                "isModalContainer": false,
                "skin": "sknflxIconBg",
                "top": "0dp",
                "width": "23%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxIcon0c12e8e324d4542.setDefaultUnit(voltmx.flex.DP);
            var Copyimg0dc873e2d2e0948 = new voltmx.ui.Image2({
                "centerX": "50%",
                "centerY": "50%",
                "height": "60dp",
                "id": "Copyimg0dc873e2d2e0948",
                "isVisible": false,
                "left": "0dp",
                "skin": "slImage",
                "src": "imagedrag.png",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var CopyDiamond0bcdbb221cefd49 = new voltmx.ui.Label({
                "centerX": "50%",
                "height": "60dp",
                "id": "CopyDiamond0bcdbb221cefd49",
                "isVisible": true,
                "skin": "slFontAwesomeIcon",
                "text": "",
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
            CopyflxIcon0c12e8e324d4542.add(Copyimg0dc873e2d2e0948, CopyDiamond0bcdbb221cefd49);
            CopyflxRow0g2fef3aeceb048.add(CopyflxIcon0d9d8aa01744941, CopyflxIcon0j1a1ed3f75594d, CopyflxIcon0gd6cbc4e798d42, CopyflxIcon0c12e8e324d4542);
            var CopyflxRow0i7c2139c5b4046 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "height": "60dp",
                "id": "CopyflxRow0i7c2139c5b4046",
                "isVisible": true,
                "layoutType": voltmx.flex.FLOW_HORIZONTAL,
                "left": "0dp",
                "isModalContainer": false,
                "skin": "slFbox",
                "top": "1%",
                "width": "100%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxRow0i7c2139c5b4046.setDefaultUnit(voltmx.flex.DP);
            var CopyflxIcon0jd9af7c8143f41 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "focusSkin": "sknFlxIconFocus",
                "height": "60dp",
                "id": "CopyflxIcon0jd9af7c8143f41",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "1%",
                "isModalContainer": false,
                "skin": "sknflxIconBg",
                "top": "0dp",
                "width": "23%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxIcon0jd9af7c8143f41.setDefaultUnit(voltmx.flex.DP);
            var Copyimg0d438d79290f846 = new voltmx.ui.Image2({
                "centerX": "50%",
                "centerY": "50%",
                "height": "60dp",
                "id": "Copyimg0d438d79290f846",
                "isVisible": false,
                "left": "0dp",
                "skin": "slImage",
                "src": "imagedrag.png",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var CopyAddToCart0c5f4a8c828f844 = new voltmx.ui.Label({
                "centerX": "50%",
                "height": "60dp",
                "id": "CopyAddToCart0c5f4a8c828f844",
                "isVisible": true,
                "skin": "slFontAwesomeIcon",
                "text": "",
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
            CopyflxIcon0jd9af7c8143f41.add(Copyimg0d438d79290f846, CopyAddToCart0c5f4a8c828f844);
            var CopyflxIcon0febbafcb99fb42 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "focusSkin": "sknFlxIconFocus",
                "height": "60dp",
                "id": "CopyflxIcon0febbafcb99fb42",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "1%",
                "isModalContainer": false,
                "skin": "sknflxIconBg",
                "top": "0dp",
                "width": "23%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxIcon0febbafcb99fb42.setDefaultUnit(voltmx.flex.DP);
            var Copyimg0a6bb4fa6de4148 = new voltmx.ui.Image2({
                "centerX": "50%",
                "centerY": "50%",
                "height": "60dp",
                "id": "Copyimg0a6bb4fa6de4148",
                "isVisible": false,
                "left": "0dp",
                "skin": "slImage",
                "src": "imagedrag.png",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var CopyPaw0b1b7cb8f130045 = new voltmx.ui.Label({
                "centerX": "50%",
                "height": "60dp",
                "id": "CopyPaw0b1b7cb8f130045",
                "isVisible": true,
                "skin": "slFontAwesomeIcon",
                "text": "",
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
            CopyflxIcon0febbafcb99fb42.add(Copyimg0a6bb4fa6de4148, CopyPaw0b1b7cb8f130045);
            var CopyflxIcon0a8bf8aac899345 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "focusSkin": "sknFlxIconFocus",
                "height": "60dp",
                "id": "CopyflxIcon0a8bf8aac899345",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "1%",
                "isModalContainer": false,
                "skin": "sknflxIconBg",
                "top": "0dp",
                "width": "23%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxIcon0a8bf8aac899345.setDefaultUnit(voltmx.flex.DP);
            var Copyimg0d2d7f45cc5ae44 = new voltmx.ui.Image2({
                "centerX": "50%",
                "centerY": "50%",
                "height": "60dp",
                "id": "Copyimg0d2d7f45cc5ae44",
                "isVisible": false,
                "left": "0dp",
                "skin": "slImage",
                "src": "imagedrag.png",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var CopyMedkit0g4e323264a534b = new voltmx.ui.Label({
                "centerX": "50%",
                "height": "60dp",
                "id": "CopyMedkit0g4e323264a534b",
                "isVisible": true,
                "skin": "slFontAwesomeIcon",
                "text": "",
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
            CopyflxIcon0a8bf8aac899345.add(Copyimg0d2d7f45cc5ae44, CopyMedkit0g4e323264a534b);
            var CopyflxIcon0i5df7af0dd7f49 = new voltmx.ui.FlexContainer({
                "autogrowMode": voltmx.flex.AUTOGROW_NONE,
                "clipBounds": false,
                "focusSkin": "sknFlxIconFocus",
                "height": "60dp",
                "id": "CopyflxIcon0i5df7af0dd7f49",
                "isVisible": true,
                "layoutType": voltmx.flex.FREE_FORM,
                "left": "1%",
                "isModalContainer": false,
                "skin": "sknflxIconBg",
                "top": "0dp",
                "width": "23%",
                "zIndex": 1,
                "appName": "AISplitPay"
            }, {
                "paddingInPixel": false
            }, {});
            CopyflxIcon0i5df7af0dd7f49.setDefaultUnit(voltmx.flex.DP);
            var Copyimg0i3d024ae5d2548 = new voltmx.ui.Image2({
                "centerX": "50%",
                "centerY": "50%",
                "height": "60dp",
                "id": "Copyimg0i3d024ae5d2548",
                "isVisible": false,
                "left": "0dp",
                "skin": "slImage",
                "src": "imagedrag.png",
                "top": "0dp",
                "width": "100%",
                "zIndex": 1
            }, {
                "imageScaleMode": constants.IMAGE_SCALE_MODE_MAINTAIN_ASPECT_RATIO,
                "padding": [0, 0, 0, 0],
                "paddingInPixel": false
            }, {});
            var CopyDiamond0d25c728b21f646 = new voltmx.ui.Label({
                "centerX": "50%",
                "height": "60dp",
                "id": "CopyDiamond0d25c728b21f646",
                "isVisible": true,
                "skin": "slFontAwesomeIcon",
                "text": "",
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
            CopyflxIcon0i5df7af0dd7f49.add(Copyimg0i3d024ae5d2548, CopyDiamond0d25c728b21f646);
            CopyflxRow0i7c2139c5b4046.add(CopyflxIcon0jd9af7c8143f41, CopyflxIcon0febbafcb99fb42, CopyflxIcon0a8bf8aac899345, CopyflxIcon0i5df7af0dd7f49);
            flxIcons.add(flxRow1, CopyflxRow0i963df4ed94c44, CopyflxRow0g2fef3aeceb048, CopyflxRow0i7c2139c5b4046);
            var ButtonRound = new voltmx.ui.Button({
                "bottom": "15dp",
                "centerX": "50%",
                "height": "45dp",
                "id": "ButtonRound",
                "isVisible": true,
                "onClick": controller.AS_Button_b9b4e121c0a1411da164f4e11e2517ea,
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
            flxMain.add(headerContainer25, tbxSpaceName, flxIcons, ButtonRound);
            this.add(flxMain);
        };
        return [{
            "addWidgets": addWidgetsfrmCreateSpaceStep1,
            "enabledForIdleTimeout": false,
            "id": "frmCreateSpaceStep1",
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